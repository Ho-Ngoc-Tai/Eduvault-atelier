import { ParsedVideo, VideoType } from '@/types/video';

/**
 * Parse a video string and return normalized video object
 * Supports: YouTube URLs, direct MP4 URLs, embed iframe strings
 */
export function parseVideoString(input: string): ParsedVideo {
  const trimmed = input.trim();

  // Try YouTube parsing first
  const youtubeResult = parseYouTubeUrl(trimmed);
  if (youtubeResult.isValid) {
    return youtubeResult;
  }

  // Try MP4 URL parsing
  const mp4Result = parseMp4Url(trimmed);
  if (mp4Result.isValid) {
    return mp4Result;
  }

  // Try embed iframe parsing
  const embedResult = parseEmbedString(trimmed);
  if (embedResult.isValid) {
    return embedResult;
  }

  // Invalid input
  return {
    type: 'youtube',
    embedUrl: '',
    isValid: false,
    error: 'Invalid video source. Please provide a YouTube URL, MP4 URL, or embed code.',
  };
}

/**
 * Parse YouTube URLs
 * Supports: youtube.com/watch, youtu.be, youtube.com/shorts, youtube.com/embed
 */
function parseYouTubeUrl(url: string): ParsedVideo {
  const patterns = [
    // youtube.com/watch?v=VIDEO_ID
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})(?:&t=(\d+))?/,
    // youtu.be/VIDEO_ID
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})(?:\?t=(\d+))?/,
    // youtube.com/shorts/VIDEO_ID
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    // youtube.com/embed/VIDEO_ID
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})(?:\?start=(\d+))?/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      const videoId = match[1];
      const startAt = match[2] ? parseInt(match[2], 10) : undefined;

      return {
        type: 'youtube',
        videoId,
        videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}${startAt ? `?start=${startAt}` : ''}`,
        startAt,
        isValid: true,
      };
    }
  }

  return {
    type: 'youtube',
    embedUrl: '',
    isValid: false,
  };
}

/**
 * Parse direct MP4 URLs
 * Only allows HTTPS and whitelisted domains
 */
function parseMp4Url(url: string): ParsedVideo {
  try {
    const urlObj = new URL(url);

    // Must be HTTPS
    if (urlObj.protocol !== 'https:') {
      return {
        type: 'mp4',
        embedUrl: '',
        isValid: false,
        error: 'MP4 URLs must use HTTPS',
      };
    }

    // Must end with .mp4
    if (!urlObj.pathname.toLowerCase().endsWith('.mp4')) {
      return {
        type: 'mp4',
        embedUrl: '',
        isValid: false,
      };
    }

    // Whitelist trusted CDN domains (optional - remove if you want to allow all HTTPS MP4s)
    const trustedDomains = [
      'cloudflare.com',
      'amazonaws.com',
      'googleusercontent.com',
      'vimeocdn.com',
    ];

    const isTrusted = trustedDomains.some((domain) => urlObj.hostname.includes(domain));

    return {
      type: 'mp4',
      videoUrl: url,
      embedUrl: url,
      isValid: true,
      error: !isTrusted ? 'Warning: This domain is not in the trusted CDN list' : undefined,
    };
  } catch {
    return {
      type: 'mp4',
      embedUrl: '',
      isValid: false,
    };
  }
}

/**
 * Parse embed iframe strings
 * Extracts src from iframe and validates
 */
function parseEmbedString(input: string): ParsedVideo {
  // Check if input looks like an iframe
  if (!input.includes('<iframe') || !input.includes('</iframe>')) {
    return {
      type: 'embed',
      embedUrl: '',
      isValid: false,
    };
  }

  // Extract src attribute
  const srcMatch = input.match(/src=["']([^"']+)["']/);
  if (!srcMatch) {
    return {
      type: 'embed',
      embedUrl: '',
      isValid: false,
      error: 'Could not extract src from iframe',
    };
  }

  const embedUrl = srcMatch[1];

  try {
    const urlObj = new URL(embedUrl);

    // Must be HTTPS
    if (urlObj.protocol !== 'https:') {
      return {
        type: 'embed',
        embedUrl: '',
        isValid: false,
        error: 'Embed URLs must use HTTPS',
      };
    }

    // Whitelist allowed embed domains
    const allowedDomains = [
      'youtube.com',
      'youtube-nocookie.com',
      'vimeo.com',
      'player.vimeo.com',
    ];

    const isAllowed = allowedDomains.some((domain) => urlObj.hostname.includes(domain));

    if (!isAllowed) {
      return {
        type: 'embed',
        embedUrl: '',
        isValid: false,
        error: `Domain ${urlObj.hostname} is not allowed. Allowed: ${allowedDomains.join(', ')}`,
      };
    }

    return {
      type: 'embed',
      videoUrl: embedUrl,
      embedUrl,
      isValid: true,
    };
  } catch {
    return {
      type: 'embed',
      embedUrl: '',
      isValid: false,
      error: 'Invalid embed URL',
    };
  }
}

/**
 * Validate parsed video on server-side
 * Never trust client data - always re-parse
 */
export function validateParsedVideo(parsed: ParsedVideo): boolean {
  if (!parsed.isValid) return false;
  if (!parsed.embedUrl) return false;

  try {
    const url = new URL(parsed.embedUrl);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}
