'use client';

import { ParsedVideo } from '@/types/video';

interface VideoPlayerProps {
  parsedVideo: ParsedVideo;
  className?: string;
}

export default function VideoPlayer({ parsedVideo, className = '' }: VideoPlayerProps) {
  if (!parsedVideo.isValid) {
    return (
      <div className={`bg-gray-100 rounded-lg p-8 text-center ${className}`}>
        <p className="text-red-600 font-medium">Invalid video source</p>
        {parsedVideo.error && (
          <p className="text-sm text-gray-600 mt-2">{parsedVideo.error}</p>
        )}
      </div>
    );
  }

  // Render YouTube iframe
  if (parsedVideo.type === 'youtube') {
    return (
      <div className={`relative w-full ${className}`} style={{ paddingBottom: '56.25%' }}>
        <iframe
          src={parsedVideo.embedUrl}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full rounded-lg"
        />
      </div>
    );
  }

  // Render MP4 video
  if (parsedVideo.type === 'mp4') {
    return (
      <div className={`relative w-full ${className}`}>
        <video
          src={parsedVideo.videoUrl}
          controls
          className="w-full rounded-lg"
          preload="metadata"
        >
          Your browser does not support the video tag.
        </video>
        {parsedVideo.error && (
          <p className="text-xs text-yellow-600 mt-2">{parsedVideo.error}</p>
        )}
      </div>
    );
  }

  // Render generic embed
  if (parsedVideo.type === 'embed') {
    return (
      <div className={`relative w-full ${className}`} style={{ paddingBottom: '56.25%' }}>
        <iframe
          src={parsedVideo.embedUrl}
          title="Embedded video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full rounded-lg"
        />
      </div>
    );
  }

  return null;
}
