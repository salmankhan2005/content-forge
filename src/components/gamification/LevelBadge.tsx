"use client";

import { motion } from "framer-motion";
import { Level } from "@/types";

interface LevelBadgeProps {
    level: Level;
    showTitle?: boolean;
    size?: "sm" | "md" | "lg";
    animate?: boolean;
}

export function LevelBadge({ level, showTitle = true, size = "md", animate = false }: LevelBadgeProps) {
    const sizes = {
        sm: { badge: "w-10 h-10", text: "text-lg", title: "text-xs" },
        md: { badge: "w-14 h-14", text: "text-2xl", title: "text-sm" },
        lg: { badge: "w-20 h-20", text: "text-3xl", title: "text-base" },
    };

    const isGradient = level.badgeColor.includes("gradient");

    return (
        <div className="flex flex-col items-center gap-2">
            <motion.div
                animate={animate ? { scale: [1, 1.1, 1] } : undefined}
                transition={animate ? { duration: 0.5, repeat: 2 } : undefined}
                className={`${sizes[size].badge} rounded-2xl flex items-center justify-center font-bold relative overflow-hidden`}
                style={{
                    background: isGradient ? level.badgeColor : level.badgeColor,
                    boxShadow: `0 4px 20px ${level.badgeColor}40`,
                }}
            >
                {/* Shine effect for higher levels */}
                {level.number >= 5 && (
                    <div
                        className="absolute inset-0 opacity-30"
                        style={{
                            background: "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.5) 50%, transparent 60%)",
                            backgroundSize: "200% 200%",
                            animation: "shimmer 3s infinite",
                        }}
                    />
                )}
                <span className={`${sizes[size].text} relative z-10`}>
                    {level.number}
                </span>
            </motion.div>

            {showTitle && (
                <div className="text-center">
                    <div
                        className={`font-semibold ${sizes[size].title}`}
                        style={{
                            fontFamily: "var(--font-display)",
                            color: "var(--text-primary)",
                        }}
                    >
                        {level.title}
                    </div>
                </div>
            )}
        </div>
    );
}
