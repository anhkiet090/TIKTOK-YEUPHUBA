export interface StatItem {
  id: string;
  label: string;
  value: string;
  source: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface BrandProfile {
  brandName: string;
  tiktokHandle: string;
  tiktokUrl: string;
  tagline: string;
  shortBio: string;
  story: string;
  creativeDirection: string;
  personality: string;
  heroImageUrl: string;
  avatarImageUrl: string;
  contactEmail: string;
  socialLinks: SocialLink[];
  stats: StatItem[];
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tiktokUrl: string;
  tiktokVideoId: string;
  thumbnailUrl: string;
  publishedAt: string;
  views: number | null;
  featured: boolean;
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  description: string;
  source: string;
}

export interface SiteData {
  profile: BrandProfile;
  categories: string[];
  achievements: AchievementItem[];
  featuredVideos: VideoItem[];
  totalVideos: number;
  aiConfigured: boolean;
}

export interface PaginatedVideos {
  items: VideoItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}
