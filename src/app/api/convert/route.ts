import { NextRequest, NextResponse } from 'next/server';

import { exec } from 'child_process';
import { existsSync } from 'fs';
import { mkdir, unlink, writeFile } from 'fs/promises';
import path from 'path';
import { promisify } from 'util';

const execAsync = promisify(exec);

// Supported input formats by pandoc
// prettier-ignore
const SUPPORTED_INPUT_FORMATS = [
    'biblatex', 'bibtex', 'bits', 'commonmark', 'commonmark_x', 'creole', 'csljson',
    'csv', 'djot', 'docbook', 'docx', 'dokuwiki', 'endnotexml', 'epub', 'fb2', 'gfm',
    'haddock', 'html', 'ipynb', 'jats', 'jira', 'json', 'latex', 'man', 'markdown',
    'markdown_mmd', 'markdown_phpextra', 'markdown_strict', 'mediawiki', 'muse', 'native',
    'odt', 'opml', 'org', 'ris', 'rtf', 'rst', 't2t', 'textile', 'tikiwiki', 'tsv',
    'twiki', 'typst', 'vimwiki'
];

// Supported output formats by pandoc
// prettier-ignore
const SUPPORTED_OUTPUT_FORMATS = [
    'ansi', 'asciidoc', 'asciidoc_legacy', 'asciidoctor', 'beamer', 'biblatex', 'bibtex',
    'chunkedhtml', 'commonmark', 'commonmark_x', 'context', 'csljson', 'djot', 'docbook',
    'docbook4', 'docbook5', 'docx', 'dokuwiki', 'dzslides', 'epub', 'epub2', 'epub3',
    'fb2', 'gfm', 'haddock', 'html', 'html4', 'html5', 'icml', 'ipynb', 'jats', 'jats_archiving',
    'jats_articleauthoring', 'jats_publishing', 'jira', 'json', 'latex', 'man', 'markdown',
    'markdown_mmd', 'markdown_phpextra', 'markdown_strict', 'mediawiki', 'ms', 'muse',
    'native', 'odt', 'opml', 'opendocument', 'org', 'pdf', 'plain', 'pptx', 'rst',
    'rtf', 'revealjs', 's5', 'slideous', 'slidy', 'tei', 'texinfo', 'textile', 'typst', 'xwiki', 'zimwiki'
];

/**
 * Detect input format from file extension
 */
function detectInputFormat(filename: string): string | null {
    const ext = path.extname(filename).toLowerCase().slice(1);

    const formatMap: Record<string, string> = {
        md: 'markdown',
        markdown: 'markdown',
        tex: 'latex',
        html: 'html',
        htm: 'html',
        docx: 'docx',
        odt: 'odt',
        epub: 'epub',
        org: 'org',
        rst: 'rst',
        txt: 'plain',
        rtf: 'rtf',
        json: 'json',
        csv: 'csv',
        tsv: 'tsv',
        bib: 'bibtex',
        ipynb: 'ipynb',
        typst: 'typst'
    };

    return formatMap[ext] || null;
}

/**
 * Get content type for output format
 */
function getContentType(format: string): string {
    const contentTypeMap: Record<string, string> = {
        pdf: 'application/pdf',
        docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        odt: 'application/vnd.oasis.opendocument.text',
        epub: 'application/epub+zip',
        html: 'text/html',
        latex: 'application/x-latex',
        json: 'application/json',
        plain: 'text/plain',
        rtf: 'application/rtf',
        pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    };

    return contentTypeMap[format] || 'application/octet-stream';
}

/**
 * Get file extension for output format
 */
function getFileExtension(format: string): string {
    const extensionMap: Record<string, string> = {
        markdown: 'md',
        latex: 'tex',
        plain: 'txt',
        asciidoc: 'adoc',
        asciidoctor: 'adoc',
        commonmark: 'md',
        html5: 'html'
    };

    return extensionMap[format] || format;
}

/**
 * Convert endpoint - handles file upload and pandoc conversion
 * @param {NextRequest} request - The request object
 * @returns {Response} Converted file or error
 */
export async function POST(request: NextRequest) {
    let inputFilePath: string | null = null;
    let outputFilePath: string | null = null;

    try {
        // Parse the multipart form data
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        // Get conversion options
        const outputFormat = (formData.get('to') as string) || 'html5';
        const inputFormat = (formData.get('from') as string) || detectInputFormat(file.name);

        // Validate formats
        if (inputFormat && !SUPPORTED_INPUT_FORMATS.includes(inputFormat)) {
            return NextResponse.json({ error: `Unsupported input format: ${inputFormat}` }, { status: 400 });
        }

        if (!SUPPORTED_OUTPUT_FORMATS.includes(outputFormat)) {
            return NextResponse.json({ error: `Unsupported output format: ${outputFormat}` }, { status: 400 });
        }

        // Create temp directory if it doesn't exist
        const tempDir = '/tmp/pandoc-conversions';
        if (!existsSync(tempDir)) {
            await mkdir(tempDir, { recursive: true });
        }

        // Save uploaded file to temp location
        const timestamp = Date.now();
        const inputExt = path.extname(file.name) || '.tmp';
        inputFilePath = path.join(tempDir, `input-${timestamp}${inputExt}`);

        const bytes = await file.arrayBuffer();
        await writeFile(inputFilePath, Buffer.from(bytes));

        // Prepare output file path
        const outputExt = getFileExtension(outputFormat);
        outputFilePath = path.join(tempDir, `output-${timestamp}.${outputExt}`);

        // Build pandoc command
        const pandocArgs: string[] = [];

        if (inputFormat) {
            pandocArgs.push(`--from=${inputFormat}`);
        }

        pandocArgs.push(`--to=${outputFormat}`);
        pandocArgs.push(`--output="${outputFilePath}"`);
        pandocArgs.push(`"${inputFilePath}"`);

        // Add additional options from form data
        const standalone = formData.get('standalone');
        console.log(standalone);
        if (standalone === 'true') {
            pandocArgs.push('--standalone');
        }

        const toc = formData.get('toc');
        if (toc === 'true') {
            pandocArgs.push('--toc');
        }

        // Strip styles - remove formatting and keep only content
        const stripStyles = formData.get('stripStyles') || formData.get('strip-styles');
        if (stripStyles === 'true') {
            // Remove all styling, use plain output
            // pandocArgs.push('--syntax-highlighting=none'); // Disable syntax highlighting (replaces deprecated --no-highlight)
            // For HTML output, don't include CSS
            if (outputFormat.includes('html5')) {
                pandocArgs.push('--metadata', 'pagetitle=Document'); // Minimal metadata
            }
        } else {
            // Always embed images as base64 data URIs in the output
            // This makes the output self-contained with embedded images
            // For HTML and similar formats, embed all resources (images, CSS, JS) as data URIs
            // Use --self-contained for compatibility with older Pandoc versions (< 2.19)
            // Newer versions (>= 2.19) use --embed-resources --standalone
            pandocArgs.push('--embed-resources');
        }

        // For PDF output, specify the PDF engine (available in pandoc/latex image)
        if (outputFormat === 'pdf') {
            // Use xelatex which is available in pandoc/latex Docker image
            // xelatex has better Unicode support than pdflatex
            pandocArgs.push('--pdf-engine=xelatex');
        }

        pandocArgs.push('--katex');

        // Use KaTeX for math rendering in HTML output (fast and modern)
        // if (outputFormat.includes('html')) {
        //     pandocArgs.push('--katex');
        // }
        console.log('Pandoc arguments:', pandocArgs.join(' '));

        // Execute pandoc
        const command = `pandoc ${pandocArgs.join(' ')}`;

        try {
            await execAsync(command, { maxBuffer: 50 * 1024 * 1024 }); // 50MB buffer
        } catch (execError: any) {
            console.error('Pandoc execution error:', execError);

            return NextResponse.json(
                {
                    error: 'Conversion failed',
                    details: execError.stderr || execError.message
                },
                { status: 422 }
            );
        }

        // Read the converted file
        const fs = await import('fs/promises');
        const convertedContent = await fs.readFile(outputFilePath);

        // Clean up temp files
        await unlink(inputFilePath);
        await unlink(outputFilePath);

        // Return the converted file
        return new NextResponse(new Uint8Array(convertedContent), {
            status: 200,
            headers: {
                'Content-Type': getContentType(outputFormat),
                'Content-Disposition': `attachment; filename="converted.${outputExt}"`
            }
        });
    } catch (error: any) {
        console.error('Conversion error:', error);

        // Clean up temp files in case of error
        try {
            if (inputFilePath && existsSync(inputFilePath)) {
                await unlink(inputFilePath);
            }
            if (outputFilePath && existsSync(outputFilePath)) {
                await unlink(outputFilePath);
            }
        } catch (cleanupError) {
            console.error('Cleanup error:', cleanupError);
        }

        return NextResponse.json(
            {
                error: 'Internal server error',
                details: error.message
            },
            { status: 500 }
        );
    }
}
