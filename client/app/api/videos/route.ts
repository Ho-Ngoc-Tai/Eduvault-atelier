import { NextRequest, NextResponse } from 'next/server';
import { parseVideoString, validateParsedVideo } from '@/lib/videoParser';
import { CreateVideoRequest, VideoPost } from '@/types/video';

/**
 * POST /api/videos
 * Create a new video post
 */
export async function POST(request: NextRequest) {
  try {
    const body: CreateVideoRequest = await request.json();

    // Validate required fields
    if (!body.videoString || !body.title || !body.authorId) {
      return NextResponse.json(
        { error: 'Missing required fields: videoString, title, authorId' },
        { status: 400 }
      );
    }

    // CRITICAL: Re-parse video string on server-side (never trust client)
    const parsedVideo = parseVideoString(body.videoString);

    if (!validateParsedVideo(parsedVideo)) {
      return NextResponse.json(
        { error: 'Invalid video source', details: parsedVideo.error },
        { status: 400 }
      );
    }

    // Sanitize content (basic HTML sanitization)
    const sanitizedContent = sanitizeHtml(body.content);

    // Create video post object
    const videoPost: VideoPost = {
      title: body.title.trim(),
      videoString: body.videoString.trim(),
      parsedVideo,
      content: sanitizedContent,
      authorId: body.authorId,
      createdAt: new Date(),
      updatedAt: new Date(),
      isPublished: true,
    };

    // TODO: Save to database
    // For now, we'll mock the save and return the object with a fake ID
    const savedVideo: VideoPost = {
      ...videoPost,
      _id: `video_${Date.now()}`, // Mock ID
    };

    return NextResponse.json(savedVideo, { status: 201 });
  } catch (error) {
    console.error('Error creating video:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/videos
 * Get all videos (paginated)
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    // TODO: Fetch from database with pagination
    // For now, return mock data
    const mockVideos: VideoPost[] = [
      {
        _id: 'video_1',
        title: 'Sample Video 1',
        videoString: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        parsedVideo: {
          type: 'youtube',
          videoId: 'dQw4w9WgXcQ',
          videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
          isValid: true,
        },
        content: 'This is a sample video description',
        authorId: 'user_1',
        createdAt: new Date(),
        updatedAt: new Date(),
        isPublished: true,
      },
    ];

    return NextResponse.json({
      videos: mockVideos,
      page,
      limit,
      total: mockVideos.length,
    });
  } catch (error) {
    console.error('Error fetching videos:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Basic HTML sanitization
 * In production, use a library like DOMPurify or sanitize-html
 */
function sanitizeHtml(html: string): string {
  if (!html) return '';
  
  // Remove script tags and event handlers
  let sanitized = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  sanitized = sanitized.replace(/on\w+="[^"]*"/gi, '');
  sanitized = sanitized.replace(/on\w+='[^']*'/gi, '');
  
  return sanitized.trim();
}
