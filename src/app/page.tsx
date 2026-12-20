import Converter from './components/Converter';

/**
 * Homepage with document converter interface
 */
const Page = () => {
    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950'>
            {/* Header */}
            <header className='sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/80'>
                <div className='mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-3'>
                            <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700'>
                                <svg
                                    className='h-6 w-6 text-white'
                                    fill='none'
                                    stroke='currentColor'
                                    viewBox='0 0 24 24'>
                                    <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        strokeWidth={2}
                                        d='M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4'
                                    />
                                </svg>
                            </div>
                            <h1 className='bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-2xl font-bold text-transparent dark:from-white dark:to-gray-300'>
                                Pandoc Converter
                            </h1>
                        </div>
                        <a
                            href='/api/health'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'>
                            <span className='mr-2 h-2 w-2 animate-pulse rounded-full bg-green-500' />
                            API Status
                        </a>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className='mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8'>
                {/* Hero Section */}
                <div className='mb-12 text-center'>
                    <h2 className='mb-4 text-4xl font-bold text-gray-900 md:text-5xl dark:text-white'>
                        Universal Document Converter
                    </h2>
                    <p className='mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-400'>
                        Convert between various document formats instantly. Powered by{' '}
                        <a
                            href='https://pandoc.org'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='font-medium text-blue-600 hover:underline dark:text-blue-400'>
                            Pandoc
                        </a>
                    </p>
                </div>

                {/* Converter Component */}
                <div className='mb-16'>
                    <Converter />
                </div>

                {/* Features Grid */}
                <div className='mb-16 grid grid-cols-1 gap-8 md:grid-cols-3'>
                    <div className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800'>
                        <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900'>
                            <svg
                                className='h-6 w-6 text-blue-600 dark:text-blue-400'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'>
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth={2}
                                    d='M13 10V3L4 14h7v7l9-11h-7z'
                                />
                            </svg>
                        </div>
                        <h3 className='mb-2 text-lg font-semibold text-gray-900 dark:text-white'>Lightning Fast</h3>
                        <p className='text-gray-600 dark:text-gray-400'>
                            Convert documents in seconds with our optimized processing pipeline
                        </p>
                    </div>

                    <div className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800'>
                        <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900'>
                            <svg
                                className='h-6 w-6 text-green-600 dark:text-green-400'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'>
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth={2}
                                    d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                                />
                            </svg>
                        </div>
                        <h3 className='mb-2 text-lg font-semibold text-gray-900 dark:text-white'>Secure & Private</h3>
                        <p className='text-gray-600 dark:text-gray-400'>
                            Your documents are processed in memory and never stored on our servers
                        </p>
                    </div>

                    <div className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800'>
                        <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900'>
                            <svg
                                className='h-6 w-6 text-purple-600 dark:text-purple-400'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'>
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth={2}
                                    d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                                />
                            </svg>
                        </div>
                        <h3 className='mb-2 text-lg font-semibold text-gray-900 dark:text-white'>Multiple Formats</h3>
                        <p className='text-gray-600 dark:text-gray-400'>
                            Support for Markdown, HTML, PDF, Word, LaTeX, and many more formats
                        </p>
                    </div>
                </div>

                {/* API Documentation */}
                <div className='rounded-xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800'>
                    <h3 className='mb-6 text-2xl font-bold text-gray-900 dark:text-white'>API Documentation</h3>

                    <div className='space-y-6'>
                        <div>
                            <div className='mb-2 flex items-center space-x-3'>
                                <span className='rounded bg-green-100 px-3 py-1 font-mono text-sm text-green-700 dark:bg-green-900 dark:text-green-300'>
                                    GET
                                </span>
                                <code className='font-mono text-gray-900 dark:text-gray-100'>/api/health</code>
                            </div>
                            <p className='ml-16 text-gray-600 dark:text-gray-400'>Check API health status</p>
                        </div>

                        <div>
                            <div className='mb-2 flex items-center space-x-3'>
                                <span className='rounded bg-blue-100 px-3 py-1 font-mono text-sm text-blue-700 dark:bg-blue-900 dark:text-blue-300'>
                                    POST
                                </span>
                                <code className='font-mono text-gray-900 dark:text-gray-100'>/api/convert</code>
                            </div>
                            <p className='mb-3 ml-16 text-gray-600 dark:text-gray-400'>
                                Convert documents between formats
                            </p>

                            <div className='ml-16 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900'>
                                <p className='mb-2 text-sm font-medium text-gray-700 dark:text-gray-300'>Parameters:</p>
                                <ul className='mb-4 space-y-1 text-sm text-gray-700 dark:text-gray-300'>
                                    <li>
                                        <code className='text-xs'>file</code> - The file to convert (required)
                                    </li>
                                    <li>
                                        <code className='text-xs'>to</code> - Output format (required)
                                    </li>
                                    <li>
                                        <code className='text-xs'>from</code> - Input format (optional, auto-detected)
                                    </li>
                                    <li>
                                        <code className='text-xs'>standalone</code> - Standalone document (optional,
                                        default: false)
                                    </li>
                                    <li>
                                        <code className='text-xs'>toc</code> - Include table of contents (optional,
                                        default: false)
                                    </li>
                                    <li>
                                        <code className='text-xs'>stripStyles</code> - Remove all styles, keep content
                                        only (optional, default: false)
                                    </li>
                                </ul>
                                <p className='mb-3 text-sm text-gray-700 dark:text-gray-300'>
                                    <strong>Note:</strong> Images are automatically embedded as base64 data URIs unless
                                    stripStyles is enabled.
                                </p>
                                <p className='mb-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
                                    Example with curl:
                                </p>
                                <pre className='overflow-x-auto text-sm text-gray-800 dark:text-gray-200'>
                                    {`curl -X POST http://localhost:3000/api/convert \\
  -F "file=@document.md" \\
  -F "to=html" \\
  -F "standalone=true" \\
  -o output.html`}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className='mt-20 border-t border-gray-200 dark:border-gray-800'>
                <div className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
                    <p className='text-center text-gray-600 dark:text-gray-400'>
                        Powered by{' '}
                        <a
                            href='https://pandoc.org'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='font-medium text-blue-600 hover:underline dark:text-blue-400'>
                            Pandoc
                        </a>{' '}
                        - The universal document converter
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Page;
