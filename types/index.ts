export interface EventItem {
  id: string;
  title: string;
  provider: string;
  category: string[];
  cadence: string;
  url: string;
  description?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  url: string;
  description?: string;
}

export interface LearningTopic {
  id: string;
  title: string;
  summary: string;
  resources: { label: string; url: string }[];
}

export interface NewsItem {
  title: string;
  link: string;
  pubDate: string | null;
  source: string;
}

export interface VideoItem {
  title: string;
  link: string;
  publishedAt: string | null;
  channel: string;
}

export interface JobItem {
  title: string;
  company: string;
  url: string;
  location: string;
  remote: boolean;
  tags: string[];
  createdAt: number | null;
}
