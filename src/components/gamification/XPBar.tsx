"use client";

import { motion } from "framer-motion";

interface XPBarProps {
    current: number;
    max: number;
    percentage: number;
    showValues?: boolean;
}

export function XPBar({ current, max, percentage, showValues = true }: XPBarProps) {
    const isAlmostLevel = percentage >= 80;

    return (
        <div className="w-full">
            {showValues && (
                <div
                    className="flex justify-between text-xs mb-2"
                    style={{ color: "var(--text-secondary)" }}
                >
                    <span>{current} XP</span>
                    <span>{max} XP</span>
                </div>
            )}

            <div
                className="h-3 rounded-full overflow-hidden relative"
                style={{ background: "var(--bg-tertiary)" }}
            >
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`h-full rounded-full relative ${isAlmostLevel ? "animate-pulse-glow" : ""}`}
                    style={{
                        background: "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
                    }}
                >
                    {/* Shine effect */}
                    <div
                        className="absolute inset-0 opacity-50"
                        style={{
                            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                            backgroundSize: "200% 100%",
                            animation: "shimmer 2s infinite",
                        }}
                    />
                </motion.div>

                {/* Glow at the end when almost leveling */}
                {isAlmostLevel && (
                    <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="absolute right-0 top-0 h-full w-8"
                        style={{
                            background: "linear-gradient(90deg, transparent, var(--accent-secondary))",
                            filter: "blur(4px)",
                        }}
                    />
                )}
            </div>
        </div>
    );
}
