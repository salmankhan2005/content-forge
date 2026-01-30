"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Message } from "@/types";
import { formatTime } from "@/lib/storage";
import { CONTENT_TYPES } from "@/lib/constants";

interface MessageBubbleProps {
    message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
    const [copied, setCopied] = useState(false);
    const isUser = message.role === "user";

    const contentType = message.contentType
        ? CONTENT_TYPES.find((t) => t.id === message.contentType)
        : null;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(message.content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
        >
            <div
                className={`relative max-w-[80%] ${isUser ? "" : "group"}`}
            >
                {/* Content type badge */}
                {!isUser && contentType && (
                    <div
                        className="flex items-center gap-1.5 text-xs mb-2"
                        style={{ color: "var(--text-tertiary)" }}
                    >
                        <span>{contentType.emoji}</span>
                        <span>{contentType.label}</span>
                    </div>
                )}

                {/* Message bubble */}
                <div
                    className="rounded-2xl px-4 py-3 relative"
                    style={{
                        background: isUser ? "var(--accent-primary)" : "var(--bg-secondary)",
                        color: isUser ? "#ffffff" : "var(--text-primary)",
                        border: isUser ? "none" : "1px solid var(--border-subtle)",
                        borderBottomRightRadius: isUser ? "6px" : undefined,
                        borderBottomLeftRadius: !isUser ? "6px" : undefined,
                    }}
                >
                    {isUser ? (
                        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    ) : (
                        <div className="prose prose-invert prose-sm max-w-none">
                            <ReactMarkdown
                                components={{
                                    p: ({ children }) => <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>,
                                    h1: ({ children }) => <h1 className="text-lg font-bold mb-2 mt-4 first:mt-0">{children}</h1>,
                                    h2: ({ children }) => <h2 className="text-base font-bold mb-2 mt-3 first:mt-0">{children}</h2>,
                                    h3: ({ children }) => <h3 className="text-sm font-bold mb-2 mt-2 first:mt-0">{children}</h3>,
                                    ul: ({ children }) => <ul className="list-disc pl-4 mb-3 space-y-1">{children}</ul>,
                                    ol: ({ children }) => <ol className="list-decimal pl-4 mb-3 space-y-1">{children}</ol>,
                                    li: ({ children }) => <li className="text-[15px]">{children}</li>,
                                    code: ({ children }) => (
                                        <code
                                            className="px-1.5 py-0.5 rounded text-sm"
                                            style={{ background: "var(--bg-tertiary)" }}
                                        >
                                            {children}
                                        </code>
                                    ),
                                    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                                    blockquote: ({ children }) => (
                                        <blockquote
                                            className="border-l-2 pl-3 italic my-3"
                                            style={{ borderColor: "var(--accent-primary)", color: "var(--text-secondary)" }}
                                        >
                                            {children}
                                        </blockquote>
                                    ),
                                }}
                            >
                                {message.content}
                            </ReactMarkdown>
                        </div>
                    )}

                    {/* Copy button for assistant messages */}
                    {!isUser && (
                        <button
                            onClick={handleCopy}
                            className="absolute -right-2 -top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 rounded-lg"
                            style={{ background: "var(--bg-tertiary)" }}
                            title="Copy to clipboard"
                        >
                            {copied ? (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" strokeWidth="2">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                            ) : (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                                </svg>
                            )}
                        </button>
                    )}
                </div>

                {/* Timestamp */}
                <div
                    className={`text-xs mt-1.5 ${isUser ? "text-right" : "text-left"}`}
                    style={{ color: "var(--text-tertiary)" }}
                >
                    {formatTime(new Date(message.timestamp))}
                </div>
            </div>
        </motion.div>
    );
}
