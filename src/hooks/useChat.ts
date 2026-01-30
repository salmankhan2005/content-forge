"use client";

import { useState, useEffect, useCallback } from "react";
import { Message, ContentType, ChatResponse } from "@/types";
import { storage, generateId } from "@/lib/storage";
import { STORAGE_KEYS, XP_VALUES } from "@/lib/constants";

interface UseChatOptions {
    onMessageSent?: (contentType?: ContentType) => void;
}

export function useChat(options: UseChatOptions = {}) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    // Load saved messages
    useEffect(() => {
        setMounted(true);
        const saved = storage.get<Message[]>(STORAGE_KEYS.messages, []);
        // Parse dates back to Date objects
        const parsed = saved.map((m) => ({
            ...m,
            timestamp: new Date(m.timestamp),
        }));
        setMessages(parsed);
    }, []);

    // Save messages when they change
    useEffect(() => {
        if (mounted && messages.length > 0) {
            storage.set(STORAGE_KEYS.messages, messages);
        }
    }, [messages, mounted]);

    // Send message to API
    const sendMessage = useCallback(
        async (content: string, contentType?: ContentType) => {
            if (!content.trim() || isLoading) return;

            setError(null);

            // Add user message
            const userMessage: Message = {
                id: generateId(),
                role: "user",
                content: content.trim(),
                contentType,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, userMessage]);
            setIsLoading(true);

            try {
                const response = await fetch("/api/chat", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        message: content.trim(),
                        contentType,
                    }),
                });

                const data: ChatResponse = await response.json();

                if (!data.success) {
                    throw new Error(data.error || "Failed to generate content");
                }

                // Add assistant message
                const assistantMessage: Message = {
                    id: generateId(),
                    role: "assistant",
                    content: data.data?.output || "I apologize, but I couldn't generate content. Please try again.",
                    contentType,
                    timestamp: new Date(),
                };

                setMessages((prev) => [...prev, assistantMessage]);

                // Notify parent about successful message
                options.onMessageSent?.(contentType);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
                setError(errorMessage);

                // Add error message as assistant response
                const errorResponse: Message = {
                    id: generateId(),
                    role: "assistant",
                    content: `⚠️ ${errorMessage}\n\nPlease try again or check if the n8n workflow is active.`,
                    timestamp: new Date(),
                };
                setMessages((prev) => [...prev, errorResponse]);
            } finally {
                setIsLoading(false);
            }
        },
        [isLoading, options]
    );

    // Clear chat history
    const clearMessages = useCallback(() => {
        setMessages([]);
        storage.remove(STORAGE_KEYS.messages);
    }, []);

    return {
        messages,
        isLoading,
        error,
        sendMessage,
        clearMessages,
        mounted,
    };
}
