"use client";

import { motion } from "framer-motion";

interface StreakCounterProps {
    streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
    if (streak < 1) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 p-3 rounded-xl"
            style={{
                background: "linear-gradient(135deg, rgba(249, 115, 22, 0.15), rgba(234, 88, 12, 0.1))",
                border: "1px solid rgba(249, 115, 22, 0.3)",
            }}
        >
            <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                className="text-2xl"
            >
                🔥
            </motion.span>
            <div>
                <div
                    className="font-bold text-sm"
                    style={{ color: "#f97316" }}
                >
                    {streak} Day Streak!
                </div>
                <div
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                >
                    Keep forging!
                </div>
            </div>
        </motion.div>
    );
}
