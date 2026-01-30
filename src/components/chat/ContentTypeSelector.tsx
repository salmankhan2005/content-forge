"use client";

import { motion } from "framer-motion";
import { ContentType } from "@/types";
import { CONTENT_TYPES } from "@/lib/constants";

interface ContentTypeSelectorProps {
    selected: ContentType | null;
    onSelect: (type: ContentType) => void;
}

export function ContentTypeSelector({ selected, onSelect }: ContentTypeSelectorProps) {
    return (
        <div className="flex flex-wrap gap-2 p-3">
            {CONTENT_TYPES.map((type, index) => (
                <motion.button
                    key={type.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelect(type.id)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
                    style={{
                        background: selected === type.id
                            ? "var(--accent-primary)"
                            : "var(--bg-tertiary)",
                        color: selected === type.id
                            ? "#ffffff"
                            : "var(--text-secondary)",
                        border: `1px solid ${selected === type.id ? "var(--accent-primary)" : "var(--border-subtle)"}`,
                        boxShadow: selected === type.id
                            ? "0 4px 20px rgba(99, 102, 241, 0.3)"
                            : "none",
                    }}
                    title={type.description}
                >
                    <span>{type.emoji}</span>
                    <span className="hidden sm:inline">{type.label}</span>
                </motion.button>
            ))}
        </div>
    );
}
