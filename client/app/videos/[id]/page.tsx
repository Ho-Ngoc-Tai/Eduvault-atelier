'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import VideoPlayer from '@/components/video/VideoPlayer';
import { VideoPost } from '@/types/video';
import Link from 'next/link';

export default function VideoDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [video, setVideo] = useState<VideoPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchVideo = async () => {
      try {
        const response = await fetch(`/api/videos/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch video');
        }
        const data = await response.json();
        setVideo(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load video');
      } finally {
        setIsLoading(false);
      }
    };

    fetchVideo();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-light flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading video...</p>
        </div>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="min-h-screen bg-background-light flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-medium">{error || 'Video not found'}</p>
          <Link href="/videos" className="mt-4 inline-block text-primary hover:underline">
            ← Back to editor
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light py-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back button */}
        <Link href="/videos" className="inline-flex items-center text-primary hover:underline mb-6">
          <span className="material-symbols-outlined text-xl mr-1">arrow_back</span>
          Back to editor
        </Link>

        {/* Video Player */}
        <div className="mb-8">
          <VideoPlayer parsedVideo={video.parsedVideo} />
        </div>

        {/* Video Info */}
        <div className="bg-white rounded-lg p-8 shadow-lg">
          <h1 className="text-3xl font-bold mb-4">{video.title}</h1>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
            <span>Author: {video.authorId}</span>
            <span>•</span>
            <span>{new Date(video.createdAt!).toLocaleDateString()}</span>
            <span>•</span>
            <span className="capitalize">{video.parsedVideo.type} video</span>
          </div>

          {video.content && (
            <div className="prose max-w-none">
              <div dangerouslySetInnerHTML={{ __html: video.content }} />
            </div>
          )}

          {/* Video Source Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-bold text-gray-700 mb-2">Video Source</h3>
            <code className="text-xs bg-gray-100 p-2 rounded block overflow-x-auto">
              {video.videoString}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
