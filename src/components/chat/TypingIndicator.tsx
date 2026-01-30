"use client";

import { motion } from "framer-motion";

export function TypingIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 p-4 rounded-2xl max-w-xs"
            style={{
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-subtle)",
            }}
        >
            <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: "var(--accent-primary)" }}
                        animate={{
                            y: [0, -6, 0],
                            opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: i * 0.15,
                        }}
                    />
                ))}
            </div>
            <span
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
            >
                Forging content...
            </span>
        </motion.div>
    );
}
