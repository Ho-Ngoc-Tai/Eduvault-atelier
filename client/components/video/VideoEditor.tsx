'use client';

import { useState } from 'react';
import { parseVideoString } from '@/lib/videoParser';
import { ParsedVideo } from '@/types/video';
import VideoPlayer from './VideoPlayer';
import RichTextEditor from '../editor/RichTextEditor';

interface VideoEditorProps {
  onSubmit?: (data: { title: string; videoString: string; content: string }) => void;
  isLoading?: boolean;
}

export default function VideoEditor({ onSubmit, isLoading = false }: VideoEditorProps) {
  const [videoString, setVideoString] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [parsedVideo, setParsedVideo] = useState<ParsedVideo | null>(null);

  const handleVideoStringChange = (value: string) => {
    setVideoString(value);
    if (value.trim()) {
      const parsed = parseVideoString(value);
      setParsedVideo(parsed);
    } else {
      setParsedVideo(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parsedVideo?.isValid) {
      alert('Please provide a valid video source');
      return;
    }
    if (!title.trim()) {
      alert('Please provide a title');
      return;
    }
    onSubmit?.({ title, videoString, content });
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Create Video Post</h1>
        <p className="text-gray-600">Share your video content with rich formatting</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Video String Input */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <label className="block text-sm font-bold mb-3 text-gray-700">
            📹 Video Source
          </label>
          <textarea
            value={videoString}
            onChange={(e) => handleVideoStringChange(e.target.value)}
            placeholder="Paste YouTube URL, MP4 URL, or embed code here..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            rows={3}
          />
          <p className="text-xs text-gray-500 mt-2">
            ✓ Supports: YouTube (watch, shorts, embed), Direct MP4 URLs, Embed iframes
          </p>
        </div>

        {/* Video Preview */}
        {parsedVideo && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <label className="block text-sm font-bold mb-3 text-gray-700">
              👁️ Preview
            </label>
            <VideoPlayer parsedVideo={parsedVideo} />
            {parsedVideo.isValid && (
              <div className="mt-3 flex items-center gap-2 text-sm text-green-600">
                <span className="material-symbols-outlined text-lg">check_circle</span>
                Valid {parsedVideo.type} video detected
              </div>
            )}
          </div>
        )}

        {/* Title Input */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <label className="block text-sm font-bold mb-3 text-gray-700">
            📝 Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter an engaging title for your video..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg font-medium"
            required
          />
        </div>

        {/* Rich Text Editor */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <label className="block text-sm font-bold mb-3 text-gray-700">
            ✍️ Description
          </label>
          <RichTextEditor
            content={content}
            onChange={setContent}
            placeholder="Write a detailed description for your video..."
          />
          <p className="text-xs text-gray-500 mt-2">
            Use the toolbar above to format your text with headings, lists, bold, italic, and more.
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isLoading || !parsedVideo?.isValid}
            className="flex-1 bg-primary text-white font-bold py-4 px-6 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                Publishing...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">publish</span>
                Publish Video
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={() => {
              setVideoString('');
              setTitle('');
              setContent('');
              setParsedVideo(null);
            }}
            className="px-6 py-4 border-2 border-gray-300 rounded-lg font-bold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}
