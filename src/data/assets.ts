export interface Asset {
  id: string;
  title: string;
  slug: string;
  preview: string;
  type: "wallpaper" | "video" | "sticker";
  premium: boolean;
  resolution: string;
  tags: string[];
  creator: string;
  kofiUrl?: string;
  downloads: number;
  duration?: string;
}

export const mockAssets: Asset[] = [
  {
    id: "1",
    title: "Cyberpunk Cityscape",
    slug: "cyberpunk-cityscape",
    preview: "https://images.unsplash.com/photo-1534081333815-ae5019106622?auto=format&fit=crop&w=1200&q=80",
    type: "wallpaper",
    premium: false,
    resolution: "4K",
    tags: ["anime", "city", "night"],
    creator: "DarkWingStudio",
    downloads: 1240,
  },
  {
    id: "2",
    title: "Neon Genesis Loop",
    slug: "neon-genesis-loop",
    preview: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80",
    type: "video",
    premium: true,
    resolution: "4K",
    tags: ["mecha", "loop", "neon"],
    creator: "DarkWingStudio",
    kofiUrl: "https://ko-fi.com/darkwingstudio",
    downloads: 856,
    duration: "0:15",
  },
  {
    id: "3",
    title: "Chibi Mascot Sticker",
    slug: "chibi-mascot-sticker",
    preview: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    type: "sticker",
    premium: false,
    resolution: "HD",
    tags: ["cute", "mascot", "transparent"],
    creator: "DarkWingStudio",
    downloads: 3210,
  }
];
