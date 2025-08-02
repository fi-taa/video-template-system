export interface Template {
  id: string;
  name: string;
  duration: number;
  thumbnail: string;
  category: string;
  description?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
  structure?: {
    segments: {
      start: number;
      end: number;
      type: string;
      description: string;
    }[];
  };
}

export interface VideoSegment {
  id: string;
  templateId: string;
  startTime: number;
  duration: number;
  template: Template;
  customizations?: {
    text?: string;
    colors?: {
      primary?: string;
      secondary?: string;
    };
    audio?: {
      volume: number;
      fadeIn?: number;
      fadeOut?: number;
    };
    // Basic content
    title?: string;
    subtitle?: string;
    description?: string;
    ctaText?: string;
    
    // Product/App details
    productName?: string;
    appName?: string;
    featureText?: string;
    useCaseText?: string;
    brandName?: string;
    tagline?: string;
    accentColor?: string;
    keyFeature1?: string;
    keyFeature2?: string;
    keyFeature3?: string;
    demoScene?: string;
    
    // Media
    logoUrl?: string;
    imageUrl?: string;
    videoUrl?: string;
    socialHandle?: string;
    
    // Additional text fields
    text1?: string;
    text2?: string;
    text3?: string;
    text4?: string;
  };
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  segments: VideoSegment[];
  totalDuration: number;
  createdAt: Date;
  updatedAt: Date;
  settings?: {
    resolution: '720p' | '1080p' | '4K';
    frameRate: 24 | 30 | 60;
    aspectRatio: '16:9' | '9:16' | '1:1';
  };
}

export interface ExportSettings {
  format: 'mp4' | 'mov' | 'avi';
  quality: 'low' | 'medium' | 'high' | 'ultra';
  resolution: '720p' | '1080p' | '4K';
  frameRate: 24 | 30 | 60;
  includeAudio: boolean;
  audioBitrate?: number;
}
