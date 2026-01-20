import { NextRequest, NextResponse } from 'next/server';
import { VideoPost } from '@/types/video';

interface RouteParams {
  params: {
    id: string;
  };
}

/**
 * GET /api/videos/[id]
 * Get a single video by ID
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;

    // TODO: Fetch from database
    // For now, return mock data
    const mockVideo: VideoPost = {
      _id: id,
      title: 'Sample Video',
      videoString: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      parsedVideo: {
        type: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        isValid: true,
      },
      content: 'This is a sample video description with rich text content.',
      authorId: 'user_1',
      createdAt: new Date(),
      updatedAt: new Date(),
      isPublished: true,
    };

    return NextResponse.json(mockVideo);
  } catch (error) {
    console.error('Error fetching video:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/videos/[id]
 * Delete a video by ID
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;

    // TODO: Delete from database
    // For now, just return success
    return NextResponse.json({ message: 'Video deleted successfully', id });
  } catch (error) {
    console.error('Error deleting video:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
