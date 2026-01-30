import { Level, Achievement, ContentTypeOption } from "@/types";

// ===== Content Types =====
export const CONTENT_TYPES: ContentTypeOption[] = [
    {
        id: "blog_post",
        label: "Blog Post",
        emoji: "📝",
        description: "Long-form articles and blog content",
    },
    {
        id: "social_post",
        label: "Social Post",
        emoji: "📱",
        description: "Twitter, LinkedIn, Instagram captions",
    },
    {
        id: "video_script",
        label: "Video Script",
        emoji: "🎬",
        description: "YouTube, TikTok, Reels scripts",
    },
    {
        id: "marketing_copy",
        label: "Marketing",
        emoji: "📢",
        description: "Ads, landing pages, email copy",
    },
    {
        id: "hook_cta",
        label: "Hook & CTA",
        emoji: "🎯",
        description: "Attention-grabbing hooks and CTAs",
    },
    {
        id: "free_form",
        label: "Free Form",
        emoji: "✨",
        description: "Any type of content",
    },
];

// ===== Levels =====
export const LEVELS: Level[] = [
    {
        number: 1,
        title: "Content Rookie",
        xpRequired: 0,
        badgeColor: "#71717a",
        glowClass: "",
    },
    {
        number: 2,
        title: "Content Creator",
        xpRequired: 50,
        badgeColor: "#3b82f6",
        glowClass: "shadow-blue-500/30",
    },
    {
        number: 3,
        title: "Content Crafter",
        xpRequired: 150,
        badgeColor: "#10b981",
        glowClass: "shadow-emerald-500/30",
    },
    {
        number: 4,
        title: "Content Pro",
        xpRequired: 300,
        badgeColor: "#8b5cf6",
        glowClass: "shadow-violet-500/30",
    },
    {
        number: 5,
        title: "Content Master",
        xpRequired: 500,
        badgeColor: "#f59e0b",
        glowClass: "shadow-amber-500/30",
    },
    {
        number: 6,
        title: "Content Legend",
        xpRequired: 800,
        badgeColor: "linear-gradient(135deg, #06b6d4, #8b5cf6, #ec4899)",
        glowClass: "shadow-purple-500/40",
    },
];

// ===== Achievements =====
export const ACHIEVEMENTS: Achievement[] = [
    {
        id: "first_forge",
        title: "First Forge",
        description: "Created your first piece of content",
        emoji: "🌟",
    },
    {
        id: "hot_streak",
        title: "Hot Streak",
        description: "Used ContentForge 3 days in a row",
        emoji: "🔥",
    },
    {
        id: "century_club",
        title: "Century Club",
        description: "Sent 100 messages",
        emoji: "💯",
    },
    {
        id: "speed_demon",
        title: "Speed Demon",
        description: "Sent 10 messages in one session",
        emoji: "⚡",
    },
    {
        id: "creative_explorer",
        title: "Creative Explorer",
        description: "Used all content types",
        emoji: "🎨",
    },
];

// ===== XP Values =====
export const XP_VALUES = {
    sendMessage: 10,
    generateContent: 15,
    firstMessageOfDay: 25,
    sessionBonus: 20,
    sessionBonusThreshold: 5,
};

// ===== Storage Keys =====
export const STORAGE_KEYS = {
    theme: "contentforge-theme",
    messages: "contentforge-messages",
    gameProgress: "contentforge-progress",
};

// ===== Initial Game Progress =====
export const INITIAL_PROGRESS = {
    xp: 0,
    level: 1,
    totalMessages: 0,
    todayMessages: 0,
    streak: 0,
    lastActiveDate: "",
    achievements: [],
    contentTypesUsed: [],
};
