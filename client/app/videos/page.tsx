'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import VideoEditor from '@/components/video/VideoEditor';

export default function VideosPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: { title: string; videoString: string; content: string }) => {
    setIsLoading(true);

    try {
      const response = await fetch('/api/videos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          authorId: 'demo_user', // TODO: Get from auth context
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create video');
      }

      const video = await response.json();
      
      // Redirect to video detail page
      router.push(`/videos/${video._id}`);
    } catch (error) {
      console.error('Error creating video:', error);
      alert(error instanceof Error ? error.message : 'Failed to create video');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-light py-12">
      <VideoEditor onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
