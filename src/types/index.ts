// ===== Message Types =====
export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    contentType?: ContentType;
    timestamp: Date;
}

export type ContentType =
    | "blog_post"
    | "social_post"
    | "video_script"
    | "marketing_copy"
    | "hook_cta"
    | "free_form";

export interface ContentTypeOption {
    id: ContentType;
    label: string;
    emoji: string;
    description: string;
}

// ===== Gamification Types =====
export interface Level {
    number: number;
    title: string;
    xpRequired: number;
    badgeColor: string;
    glowClass: string;
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
    emoji: string;
    unlockedAt?: Date;
}

export interface GameProgress {
    xp: number;
    level: number;
    totalMessages: number;
    todayMessages: number;
    streak: number;
    lastActiveDate: string;
    achievements: string[];
    contentTypesUsed: ContentType[];
}

// ===== Theme Types =====
export type Theme = "dark" | "light";

// ===== API Types =====
export interface ChatRequest {
    message: string;
    contentType?: ContentType;
}

export interface ChatResponse {
    success: boolean;
    data?: {
        output: string;
        timestamp: string;
    };
    error?: string;
}
