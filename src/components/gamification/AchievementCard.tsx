"use client";

import { motion } from "framer-motion";
import { Achievement } from "@/types";

interface AchievementCardProps {
    achievement: Achievement;
    unlocked: boolean;
}

export function AchievementCard({ achievement, unlocked }: AchievementCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${unlocked ? "hover:scale-105" : ""
                }`}
            style={{
                background: unlocked ? "var(--bg-tertiary)" : "transparent",
                border: `1px solid ${unlocked ? "var(--border-medium)" : "var(--border-subtle)"}`,
                opacity: unlocked ? 1 : 0.5,
            }}
        >
            <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${unlocked ? "" : "grayscale"
                    }`}
                style={{
                    background: unlocked ? "var(--bg-elevated)" : "var(--bg-secondary)",
                }}
            >
                {unlocked ? achievement.emoji : "🔒"}
            </div>

            <div className="flex-1 min-w-0">
                <div
                    className="font-medium text-sm truncate"
                    style={{
                        color: unlocked ? "var(--text-primary)" : "var(--text-tertiary)",
                    }}
                >
                    {unlocked ? achievement.title : "???"}
                </div>
                {unlocked && (
                    <div
                        className="text-xs truncate"
                        style={{ color: "var(--text-secondary)" }}
                    >
                        {achievement.description}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
