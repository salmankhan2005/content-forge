import { STORAGE_KEYS } from "./constants";

// Type-safe localStorage wrapper
export const storage = {
    get<T>(key: string, defaultValue: T): T {
        if (typeof window === "undefined") return defaultValue;
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch {
            return defaultValue;
        }
    },

    set<T>(key: string, value: T): void {
        if (typeof window === "undefined") return;
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Failed to save to localStorage:", error);
        }
    },

    remove(key: string): void {
        if (typeof window === "undefined") return;
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error("Failed to remove from localStorage:", error);
        }
    },
};

// Generate unique IDs
export function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// Format date for display
export function formatTime(date: Date): string {
    return new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    }).format(date);
}

// Get today's date string (for streak tracking)
export function getTodayString(): string {
    return new Date().toISOString().split("T")[0];
}

// Check if date is yesterday
export function isYesterday(dateString: string): boolean {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return dateString === yesterday.toISOString().split("T")[0];
}
