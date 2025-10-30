import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const metric = await request.json();
    
    // Log metrics (you can send to your analytics service)
    console.log('Web Vital:', metric);

    // Here you could send to:
    // - Google Analytics
    // - Vercel Analytics
    // - Custom analytics service
    // - Database for tracking

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to log metric' }, { status: 500 });
  }
}