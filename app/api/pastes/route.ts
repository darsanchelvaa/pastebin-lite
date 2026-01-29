import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { savePaste } from '@/lib/storage';  // ← THIS LINE MUST BE HERE

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    if (!body.content) {
      return NextResponse.json(
        { error: 'Please provide content' },
        { status: 400 }
      );
    }
    
    const id = randomUUID();
    const now = Date.now();
    
    const paste = {
      id: id,
      content: body.content,
      createdAt: now,
      expiresAt: body.ttl_seconds ? now + (body.ttl_seconds * 1000) : null,
      remainingViews: body.max_views || null,
      viewCount: 0
    };
    
    // MUST CALL savePaste (not pastes.set)
    savePaste(id, paste);
    
    return NextResponse.json({
      success: true,
      id: id,
      url: `http://localhost:3000/p/${id}`,
      message: 'Paste created successfully!'
    });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}