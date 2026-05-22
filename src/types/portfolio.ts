export interface Project {
  id: string;
  title: string;
  category: 'ai-art' | 'branding' | 'posters' | 'social' | 'thumbnails' | 'mockups';
  categoryLabel: string;
  description: string;
  longDescription?: string;
  tools: string[];
  imageUrl: string;
  beforeImageUrl?: string; // used for before/after comparisons
  client: string;
  year: string;
  prompt?: string; // prompt engineering showcase
  workflow?: string[]; // workflow steps for creative execution
  behanceUrl?: string;
  dribbbleUrl?: string;
  images?: string[]; // array of extra project images
  aiTools?: string[]; // specific AI tools used
  colors?: string[]; // hex codes of colors used
  typography?: string[]; // fonts used
  published?: boolean; // toggle draft/published status
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'design' | 'ai-tools' | 'motion-ui';
}

export interface TimelineItem {
  year: string;
  role: string;
  company: string;
  description: string;
}

export interface ServiceItem {
  iconName: 'PenTool' | 'Layers' | 'Sparkles' | 'Tv' | 'Image' | 'Monitor' | 'Compass';
  title: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatarUrl: string;
}
