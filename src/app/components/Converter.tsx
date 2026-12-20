'use client';

import { useRef, useState } from 'react';

// Supported formats based on Pandoc documentation
const INPUT_FORMATS = [
    { value: 'auto', label: 'Auto-detect' },
    { value: 'markdown', label: 'Markdown' },
    { value: 'gfm', label: 'GitHub Flavored Markdown' },
    { value: 'markdown_strict', label: 'Markdown (strict)' },
    { value: 'html', label: 'HTML' },
    { value: 'latex', label: 'LaTeX' },
    { value: 'rst', label: 'reStructuredText' },
    { value: 'docx', label: 'Word (docx)' },
    { value: 'odt', label: 'OpenDocument' },
    { value: 'epub', label: 'EPUB' },
    { value: 'org', label: 'Org Mode' },
    { value: 'textile', label: 'Textile' },
    { value: 'mediawiki', label: 'MediaWiki' },
    { value: 'json', label: 'Pandoc JSON' }
];

const OUTPUT_FORMATS = [
    { value: 'pdf', label: 'PDF' },
    { value: 'html', label: 'HTML' },
    { value: 'docx', label: 'Word (docx)' },
    { value: 'odt', label: 'OpenDocument' },
    { value: 'epub', label: 'EPUB' },
    { value: 'latex', label: 'LaTeX' },
    { value: 'markdown', label: 'Markdown' },
    { value: 'gfm', label: 'GitHub Flavored Markdown' },
    { value: 'rst', label: 'reStructuredText' },
    { value: 'plain', label: 'Plain Text' },
    { value: 'rtf', label: 'Rich Text Format' },
    { value: 'org', label: 'Org Mode' },
    { value: 'textile', label: 'Textile' },
    { value: 'mediawiki', label: 'MediaWiki' },
    { value: 'pptx', label: 'PowerPoint' },
    { value: 'json', label: 'Pandoc JSON' }
];

export default function Converter() {
    const [file, setFile] = useState<File | null>(null);
    const [inputFormat, setInputFormat] = useState('auto');
    const [outputFormat, setOutputFormat] = useState('pdf');
    const [standalone, setStandalone] = useState(true);
    const [toc, setToc] = useState(false);
    const [stripStyles, setStripStyles] = useState(false);
    const [converting, setConverting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
            setError(null);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setError(null);
        }
    };

    const handleConvert = async () => {
        if (!file) {
            setError('Please select a file to convert');

            return;
        }

        setConverting(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('to', outputFormat);
            if (inputFormat !== 'auto') {
                formData.append('from', inputFormat);
            }
            formData.append('standalone', standalone.toString());
            formData.append('toc', toc.toString());
            formData.append('stripStyles', stripStyles.toString());

            const response = await fetch('/api/convert', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Conversion failed');
            }

            // Download the converted file
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;

            // Get filename from Content-Disposition header or use default
            const contentDisposition = response.headers.get('Content-Disposition');
            let filename = `converted.${outputFormat}`;
            if (contentDisposition) {
                const matches = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(contentDisposition);
                if (matches && matches[1]) {
                    filename = matches[1].replace(/['"]/g, '');
                }
            }

            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred during conversion');
        } finally {
            setConverting(false);
        }
    };

    return (
        <div className='mx-auto w-full max-w-4xl'>
            {/* File Upload Area */}
            <div
                className={`relative rounded-xl border-2 border-dashed p-12 text-center transition-all ${
                    dragActive
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                        : 'border-gray-300 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-600'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}>
                <input ref={fileInputRef} type='file' onChange={handleFileChange} className='hidden' id='file-upload' />

                {file ? (
                    <div className='space-y-4'>
                        <div className='inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900'>
                            <svg
                                className='h-8 w-8 text-green-600 dark:text-green-400'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                            </svg>
                        </div>
                        <div>
                            <p className='text-lg font-medium text-gray-900 dark:text-gray-100'>{file.name}</p>
                            <p className='text-sm text-gray-500 dark:text-gray-400'>
                                {(file.size / 1024).toFixed(2)} KB
                            </p>
                        </div>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className='text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300'>
                            Choose a different file
                        </button>
                    </div>
                ) : (
                    <div className='space-y-4'>
                        <div className='inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800'>
                            <svg
                                className='h-8 w-8 text-gray-400'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'>
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth={2}
                                    d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12'
                                />
                            </svg>
                        </div>
                        <div>
                            <label
                                htmlFor='file-upload'
                                className='cursor-pointer font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300'>
                                Click to upload
                            </label>
                            <span className='text-gray-600 dark:text-gray-400'> or drag and drop</span>
                        </div>
                        <p className='text-sm text-gray-500 dark:text-gray-400'>
                            Supports Markdown, HTML, LaTeX, Word, and more
                        </p>
                    </div>
                )}
            </div>

            {/* Conversion Options */}
            <div className='mt-8 grid grid-cols-1 gap-6 md:grid-cols-2'>
                {/* Input Format */}
                <div>
                    <label className='mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300'>
                        Input Format
                    </label>
                    <select
                        value={inputFormat}
                        onChange={(e) => setInputFormat(e.target.value)}
                        className='w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100'>
                        {INPUT_FORMATS.map((format) => (
                            <option key={format.value} value={format.value}>
                                {format.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Output Format */}
                <div>
                    <label className='mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300'>
                        Output Format
                    </label>
                    <select
                        value={outputFormat}
                        onChange={(e) => setOutputFormat(e.target.value)}
                        className='w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100'>
                        {OUTPUT_FORMATS.map((format) => (
                            <option key={format.value} value={format.value}>
                                {format.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Additional Options */}
            <div className='mt-6 flex flex-wrap gap-6'>
                <label className='flex cursor-pointer items-center space-x-3'>
                    <input
                        type='checkbox'
                        checked={standalone}
                        onChange={(e) => setStandalone(e.target.checked)}
                        className='h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500'
                    />
                    <span className='text-sm font-medium text-gray-700 dark:text-gray-300'>Standalone document</span>
                </label>

                <label className='flex cursor-pointer items-center space-x-3'>
                    <input
                        type='checkbox'
                        checked={toc}
                        onChange={(e) => setToc(e.target.checked)}
                        className='h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500'
                    />
                    <span className='text-sm font-medium text-gray-700 dark:text-gray-300'>
                        Include table of contents
                    </span>
                </label>

                <label className='flex cursor-pointer items-center space-x-3'>
                    <input
                        type='checkbox'
                        checked={stripStyles}
                        onChange={(e) => setStripStyles(e.target.checked)}
                        className='h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500'
                    />
                    <span className='text-sm font-medium text-gray-700 dark:text-gray-300'>
                        Strip styles (content only)
                    </span>
                </label>
            </div>

            {/* Error Message */}
            {error && (
                <div className='mt-6 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20'>
                    <div className='flex items-start'>
                        <svg
                            className='mt-0.5 h-5 w-5 text-red-600 dark:text-red-400'
                            fill='currentColor'
                            viewBox='0 0 20 20'>
                            <path
                                fillRule='evenodd'
                                d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z'
                                clipRule='evenodd'
                            />
                        </svg>
                        <p className='ml-3 text-sm text-red-700 dark:text-red-300'>{error}</p>
                    </div>
                </div>
            )}

            {/* Convert Button */}
            <button
                onClick={handleConvert}
                disabled={!file || converting}
                className='mt-8 w-full transform rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl disabled:transform-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-lg'>
                {converting ? (
                    <span className='flex items-center justify-center'>
                        <svg className='mr-3 -ml-1 h-5 w-5 animate-spin text-white' fill='none' viewBox='0 0 24 24'>
                            <circle
                                className='opacity-25'
                                cx='12'
                                cy='12'
                                r='10'
                                stroke='currentColor'
                                strokeWidth='4'
                            />
                            <path
                                className='opacity-75'
                                fill='currentColor'
                                d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                            />
                        </svg>
                        Converting...
                    </span>
                ) : (
                    'Convert Document'
                )}
            </button>
        </div>
    );
}
