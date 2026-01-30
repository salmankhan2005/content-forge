"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ContentType } from "@/types";
import { useChat } from "@/hooks/useChat";
import { XP_VALUES } from "@/lib/constants";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";
import { ContentTypeSelector } from "./ContentTypeSelector";
import { TypingIndicator } from "./TypingIndicator";

interface ChatInterfaceProps {
    onMessageSent?: (contentType?: ContentType) => void;
}

export function ChatInterface({ onMessageSent }: ChatInterfaceProps) {
    const [selectedType, setSelectedType] = useState<ContentType | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const { messages, isLoading, sendMessage, mounted } = useChat({
        onMessageSent: (contentType) => {
            onMessageSent?.(contentType);
        },
    });

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    const handleSend = (message: string, contentType?: ContentType) => {
        sendMessage(message, contentType);
    };

    if (!mounted) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div
                    className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
                    style={{ borderColor: "var(--accent-primary)", borderTopColor: "transparent" }}
                />
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Content Type Selector */}
            <div
                className="flex-shrink-0 border-b"
                style={{ borderColor: "var(--border-subtle)" }}
            >
                <ContentTypeSelector
                    selected={selectedType}
                    onSelect={setSelectedType}
                />
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center h-full text-center px-4"
                    >
                        <div
                            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-6 gradient-accent"
                            style={{ boxShadow: "0 8px 32px rgba(99, 102, 241, 0.3)" }}
                        >
                            🔨
                        </div>
                        <h2
                            className="text-2xl font-bold mb-3"
                            style={{ fontFamily: "var(--font-display)" }}
                        >
                            Welcome to ContentForge!
                        </h2>
                        <p
                            className="max-w-md mb-6 leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            Your AI-powered content creation studio. Select a content type above
                            or just describe what you need — I&apos;ll forge it for you.
                        </p>
                        <div
                            className="flex flex-wrap justify-center gap-3 text-sm"
                            style={{ color: "var(--text-tertiary)" }}
                        >
                            <span>📝 Blog posts</span>
                            <span>•</span>
                            <span>📱 Social content</span>
                            <span>•</span>
                            <span>🎬 Video scripts</span>
                            <span>•</span>
                            <span>and more...</span>
                        </div>
                    </motion.div>
                ) : (
                    <>
                        {messages.map((message) => (
                            <MessageBubble key={message.id} message={message} />
                        ))}
                    </>
                )}

                {/* Typing Indicator */}
                <AnimatePresence>
                    {isLoading && <TypingIndicator />}
                </AnimatePresence>

                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div
                className="flex-shrink-0 p-4 border-t"
                style={{ borderColor: "var(--border-subtle)" }}
            >
                <ChatInput
                    onSend={handleSend}
                    isLoading={isLoading}
                    selectedType={selectedType}
                />
            </div>
        </div>
    );
}
