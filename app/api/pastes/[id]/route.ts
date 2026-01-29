import { NextResponse } from 'next/server';
import { getPaste, savePaste } from '@/lib/storage';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Next.js 14+: params is a Promise
    const { id } = await params;
    
    // Get paste from storage
    const paste = getPaste(id);
    
    if (!paste) {
      return NextResponse.json(
        { error: 'Paste not found' },
        { status: 404 }
      );
    }
    
    const now = Date.now();
    
    // Check if expired by time
    if (paste.expiresAt && now > paste.expiresAt) {
      return NextResponse.json(
        { error: 'Paste expired' },
        { status: 404 }
      );
    }
    
    // Check if expired by views
    if (paste.remainingViews !== null) {
      if (paste.viewCount >= paste.remainingViews) {
        return NextResponse.json(
          { error: 'Paste view limit reached' },
          { status: 404 }
        );
      }
      // Increase view count
      paste.viewCount += 1;
      savePaste(id, paste);
    }
    
    // Return the paste
    return NextResponse.json({
      id: paste.id,
      content: paste.content,
      createdAt: paste.createdAt,
      expiresAt: paste.expiresAt,
      remainingViews: paste.remainingViews,
      viewCount: paste.viewCount
    });
    
  } catch (error) {
    console.error('GET API error:', error);
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}