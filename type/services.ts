export interface ServiceItem {
    id: number;
    title: string;
    description: string;
    tags: string[];
    details: string;
    features: string[];
}

export interface ProjectItem {
    id: number;
    client: string;
    type: string;
    year: string;
}

export interface TestimonialItem {
    id: number;
    text: string;
    author: string;
    role: string;
}

export interface BlogPost {
    id: number;
    title: string;
    category: string;
    date: string;
    image: string;
    excerpt: string;
    size: 'large' | 'small';
}

export interface PodcastEpisode {
    id: number;
    title: string;
    duration: string;
    guest: string;
    topic: string;
    image: string;
}

export type ViewState = 'home' | 'blog' | 'podcast' | 'contact';
