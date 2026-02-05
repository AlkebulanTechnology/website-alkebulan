/*import Lenis from 'lenis';*/

export type Category = {
    id: string;
    label: string;
    created_at: Date;
};
export type User = {
    id: string;
    email: string;
};
export type News = {
    id: string;
    title: string;
    content: string;
    image_url: string;
    status: 'PUBLISHED' | 'DELETED';
    category: Category;
    users: User;
    user_id: string;
    created_at: Date;
};
export interface YouTubeThumbnail {
    url: string;
    width: number;
    height: number;
}

export interface YouTubeThumbnails {
    default: YouTubeThumbnail;
    medium: YouTubeThumbnail;
    high: YouTubeThumbnail;
    standard?: YouTubeThumbnail; // Optionnel car absent sur certaines vieilles vidéos
    maxres?: YouTubeThumbnail; // Optionnel car dépend de la qualité source
}

export interface YouTubeResourceId {
    kind: string;
    videoId: string;
}

export interface YouTubeSnippet {
    publishedAt: string; // Tu peux utiliser Date si tu le transformes à la réception
    channelId: string;
    title: string;
    description: string;
    thumbnails: YouTubeThumbnails;
    channelTitle: string;
    playlistId: string;
    position: number;
    resourceId: YouTubeResourceId;
    videoOwnerChannelId: string;
    videoOwnerChannelTitle: string;
}

export interface YouTubePlaylistItem {
    kind: 'youtube#playlistItem';
    etag: string;
    id: string;
    snippet: YouTubeSnippet;
}
export type RichTextEditorHandle = {
    getContent: () => string;
};
// Initialize a new Lenis instance for smooth scrolling
/*const lenis = new Lenis();

// Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
lenis.on('scroll', ScrollTrigger.update);

// Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
// This ensures Lenis's smooth scroll animation updates on each GSAP tick
gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // Convert time from seconds to milliseconds
});

// Disable lag smoothing in GSAP to prevent any delay in scroll animations
gsap.ticker.lagSmoothing(0);*/
