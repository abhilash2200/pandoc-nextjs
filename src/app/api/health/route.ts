import { NextResponse } from 'next/server';

/**
 * Health check endpoint
 * @returns {Response} Health status
 */
export async function GET() {
    return NextResponse.json(
        {
            status: 'ok',
            service: 'pandoc-api',
            timestamp: new Date().toISOString()
        },
        { status: 200 }
    );
}
