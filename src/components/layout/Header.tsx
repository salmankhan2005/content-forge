"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

interface HeaderProps {
    title?: string;
}

export function Header({ title = "ContentForge" }: HeaderProps) {
    const { theme, toggleTheme, mounted } = useTheme();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3"
                    >
                        <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg gradient-accent shadow-lg"
                            style={{ boxShadow: "0 4px 20px rgba(99, 102, 241, 0.3)" }}
                        >
                            🔨
                        </div>
                        <span
                            className="text-xl font-bold tracking-tight"
                            style={{ fontFamily: "var(--font-display)" }}
                        >
                            {title}
                        </span>
                    </motion.div>

                    {/* Theme Toggle */}
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={toggleTheme}
                        className="p-2.5 rounded-xl transition-all duration-200 hover:scale-105"
                        style={{
                            background: "var(--bg-tertiary)",
                            border: "1px solid var(--border-subtle)",
                        }}
                        aria-label="Toggle theme"
                    >
                        {mounted && (
                            <motion.span
                                key={theme}
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                transition={{ duration: 0.2 }}
                                className="text-lg block"
                            >
                                {theme === "dark" ? "☀️" : "🌙"}
                            </motion.span>
                        )}
                    </motion.button>
                </div>
            </div>
        </header>
    );
}
