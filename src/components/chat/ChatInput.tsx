"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { ContentType } from "@/types";

interface ChatInputProps {
    onSend: (message: string, contentType?: ContentType) => void;
    isLoading: boolean;
    selectedType?: ContentType | null;
}

export function ChatInput({ onSend, isLoading, selectedType }: ChatInputProps) {
    const [message, setMessage] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
        }
    }, [message]);

    const handleSend = () => {
        if (message.trim() && !isLoading) {
            onSend(message.trim(), selectedType || undefined);
            setMessage("");
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div
            className="flex items-end gap-3 p-4 rounded-2xl"
            style={{
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-subtle)",
            }}
        >
            <div className="flex-1 relative">
                <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Describe the content you want to create..."
                    disabled={isLoading}
                    rows={1}
                    className="w-full resize-none outline-none bg-transparent text-base placeholder:text-[var(--text-tertiary)]"
                    style={{
                        color: "var(--text-primary)",
                        minHeight: "24px",
                        maxHeight: "150px",
                    }}
                />
            </div>

            <motion.button
                onClick={handleSend}
                disabled={!message.trim() || isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200"
                style={{
                    background: message.trim() && !isLoading
                        ? "var(--accent-primary)"
                        : "var(--bg-tertiary)",
                    color: message.trim() && !isLoading
                        ? "#ffffff"
                        : "var(--text-tertiary)",
                    cursor: message.trim() && !isLoading ? "pointer" : "not-allowed",
                    boxShadow: message.trim() && !isLoading
                        ? "0 4px 20px rgba(99, 102, 241, 0.4)"
                        : "none",
                }}
            >
                {isLoading ? (
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-t-transparent rounded-full"
                        style={{ borderColor: "var(--text-tertiary)", borderTopColor: "transparent" }}
                    />
                ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 2L11 13" />
                        <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                    </svg>
                )}
            </motion.button>
        </div>
    );
}
