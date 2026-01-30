"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { GameProgress, Level, ContentType } from "@/types";
import { ACHIEVEMENTS, LEVELS, XP_VALUES } from "@/lib/constants";
import { LevelBadge } from "./LevelBadge";
import { XPBar } from "./XPBar";
import { AchievementCard } from "./AchievementCard";
import { StreakCounter } from "./StreakCounter";

interface ProgressSidebarProps {
    progress: GameProgress;
    currentLevel: Level;
    nextLevel: Level | null;
    xpProgress: number;
    showLevelUp: boolean;
    newLevel: number | null;
}

export function ProgressSidebar({
    progress,
    currentLevel,
    nextLevel,
    xpProgress,
    showLevelUp,
    newLevel,
}: ProgressSidebarProps) {
    // Trigger confetti on level up
    useEffect(() => {
        if (showLevelUp && newLevel) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { x: 0.85, y: 0.3 },
                colors: ["#6366f1", "#8b5cf6", "#f59e0b", "#10b981"],
            });
        }
    }, [showLevelUp, newLevel]);

    const levelUpInfo = newLevel ? LEVELS.find((l) => l.number === newLevel) : null;

    return (
        <div
            className="h-full flex flex-col p-5 overflow-y-auto"
            style={{
                background: "var(--bg-secondary)",
                borderLeft: "1px solid var(--border-subtle)",
            }}
        >
            {/* Level Up Animation Overlay */}
            <AnimatePresence>
                {showLevelUp && levelUpInfo && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 flex items-center justify-center z-50"
                        style={{ background: "rgba(0,0,0,0.8)" }}
                    >
                        <motion.div
                            initial={{ y: 50 }}
                            animate={{ y: 0 }}
                            className="text-center"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 0.5, repeat: 3 }}
                                className="text-6xl mb-4"
                            >
                                🎉
                            </motion.div>
                            <h2
                                className="text-2xl font-bold mb-2 text-gradient-accent"
                                style={{ fontFamily: "var(--font-display)" }}
                            >
                                Level Up!
                            </h2>
                            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                                You are now a
                            </p>
                            <p
                                className="text-xl font-bold mt-1"
                                style={{ color: levelUpInfo.badgeColor }}
                            >
                                {levelUpInfo.title}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Level Badge */}
            <div className="flex flex-col items-center mb-6">
                <LevelBadge level={currentLevel} size="lg" animate={showLevelUp} />
            </div>

            {/* XP Progress */}
            <div className="mb-6">
                <div
                    className="text-xs font-medium mb-2"
                    style={{ color: "var(--text-tertiary)" }}
                >
                    {nextLevel ? `${nextLevel.xpRequired - progress.xp} XP to ${nextLevel.title}` : "Max Level!"}
                </div>
                <XPBar
                    current={progress.xp}
                    max={nextLevel?.xpRequired || progress.xp}
                    percentage={xpProgress}
                />
            </div>

            {/* Today's Stats */}
            <div
                className="p-4 rounded-xl mb-6"
                style={{ background: "var(--bg-tertiary)" }}
            >
                <h3
                    className="text-sm font-semibold mb-3"
                    style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
                >
                    Today&apos;s Progress
                </h3>
                <div className="grid grid-cols-2 gap-3">
                    <div className="text-center">
                        <div
                            className="text-2xl font-bold"
                            style={{ color: "var(--accent-primary)" }}
                        >
                            {progress.todayMessages}
                        </div>
                        <div
                            className="text-xs"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            Messages
                        </div>
                    </div>
                    <div className="text-center">
                        <div
                            className="text-2xl font-bold"
                            style={{ color: "var(--accent-success)" }}
                        >
                            +{progress.todayMessages * XP_VALUES.sendMessage}
                        </div>
                        <div
                            className="text-xs"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            XP Earned
                        </div>
                    </div>
                </div>
            </div>

            {/* Streak */}
            {progress.streak > 0 && (
                <div className="mb-6">
                    <StreakCounter streak={progress.streak} />
                </div>
            )}

            {/* Achievements */}
            <div className="flex-1">
                <h3
                    className="text-sm font-semibold mb-3"
                    style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
                >
                    Achievements
                </h3>
                <div className="space-y-2">
                    {ACHIEVEMENTS.map((achievement) => (
                        <AchievementCard
                            key={achievement.id}
                            achievement={achievement}
                            unlocked={progress.achievements.includes(achievement.id)}
                        />
                    ))}
                </div>
            </div>

            {/* Footer Stats */}
            <div
                className="mt-6 pt-4 border-t text-center"
                style={{ borderColor: "var(--border-subtle)" }}
            >
                <div
                    className="text-xs"
                    style={{ color: "var(--text-tertiary)" }}
                >
                    Total Content Created: {progress.totalMessages}
                </div>
            </div>
        </div>
    );
}
