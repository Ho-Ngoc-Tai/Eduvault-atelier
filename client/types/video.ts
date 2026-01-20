// Video type definitions
export type VideoType = 'youtube' | 'mp4' | 'embed';

export interface ParsedVideo {
  type: VideoType;
  videoId?: string;
  videoUrl?: string;
  embedUrl: string;
  startAt?: number;
  isValid: boolean;
  error?: string;
}

export interface VideoPost {
  _id?: string;
  title: string;
  videoString: string;
  parsedVideo: ParsedVideo;
  content: string;
  authorId: string;
  createdAt?: Date;
  updatedAt?: Date;
  isPublished: boolean;
}

export interface CreateVideoRequest {
  videoString: string;
  title: string;
  content: string;
  authorId: string;
}
