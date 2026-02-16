
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  color: string;
  gridSpan: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
