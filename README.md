# Pandoc API Service

A Next.js-based API service for document conversion using [Pandoc](https://pandoc.org/).

## Features

- **Health Check Endpoint**: Monitor service status
- **Document Conversion**: Convert documents between various formats
- **Auto-detection**: Automatically detect input format from file extension
- **All Pandoc Formats**: Support for all Pandoc input and output formats
- **No Storage**: Converted files returned directly in response

## API Endpoints

### GET /api/health

Health check endpoint that returns the service status.

**Response:**
```json
{
  "status": "ok",
  "service": "pandoc-api",
  "timestamp": "2025-10-17T08:39:54.859Z"
}
```

### POST /api/convert

Convert documents using Pandoc.

**Request Parameters (multipart/form-data):**

- `file` (required) - The file to convert
- `to` (required) - Output format (e.g., pdf, html, docx, markdown, plain, etc.)
- `from` (optional) - Input format (auto-detected from file extension if not specified)
- `standalone` (optional) - Set to "true" for standalone document output
- `toc` (optional) - Set to "true" to include table of contents

**Response:**
The converted file is returned as a binary response with appropriate Content-Type header.

**Example with curl:**
```bash
# Convert Markdown to HTML
curl -X POST http://localhost:3000/api/convert \
  -F "file=@document.md" \
  -F "to=html" \
  -F "standalone=true" \
  -o output.html

# Convert Markdown to PDF
curl -X POST http://localhost:3000/api/convert \
  -F "file=@document.md" \
  -F "to=pdf" \
  -o output.pdf

# Convert with table of contents
curl -X POST http://localhost:3000/api/convert \
  -F "file=@document.md" \
  -F "to=html" \
  -F "standalone=true" \
  -F "toc=true" \
  -o output.html
```

**Error Responses:**

- `400 Bad Request` - Invalid input (missing file, unsupported format)
- `422 Unprocessable Entity` - Conversion failed
- `500 Internal Server Error` - Server error

## Supported Formats

### Input Formats
biblatex, bibtex, bits, commonmark, commonmark_x, creole, csljson, csv, djot, docbook, docx, dokuwiki, endnotexml, epub, fb2, gfm, haddock, html, ipynb, jats, jira, json, latex, man, markdown, markdown_mmd, markdown_phpextra, markdown_strict, mediawiki, muse, native, odt, opml, org, ris, rtf, rst, t2t, textile, tikiwiki, tsv, twiki, typst, vimwiki

### Output Formats
ansi, asciidoc, asciidoc_legacy, asciidoctor, beamer, biblatex, bibtex, chunkedhtml, commonmark, commonmark_x, context, csljson, djot, docbook, docbook4, docbook5, docx, dokuwiki, dzslides, epub, epub2, epub3, fb2, gfm, haddock, html, html4, html5, icml, ipynb, jats, jats_archiving, jats_articleauthoring, jats_publishing, jira, json, latex, man, markdown, markdown_mmd, markdown_phpextra, markdown_strict, mediawiki, ms, muse, native, odt, opml, opendocument, org, pdf, plain, pptx, rst, rtf, revealjs, s5, slideous, slidy, tei, texinfo, textile, typst, xwiki, zimwiki

## Development

### Prerequisites
- Node.js 18+ or Bun
- Pandoc installed locally (for development)

### Install Dependencies
```bash
npm install
# or
bun install
```

### Run Development Server
```bash
npm run dev
# or
bun run dev
```

The server will start on http://localhost:3000

### Build
```bash
npm run build
# or
bun run build
```

### Lint
```bash
npm run lint
```

## Docker

### Build Docker Image
```bash
docker build -t pandoc-api .
```

### Run Docker Container
```bash
docker run -p 3000:3000 pandoc-api
```

The service will be available at http://localhost:3000

## License

MIT
