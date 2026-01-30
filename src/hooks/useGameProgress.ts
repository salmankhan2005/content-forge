"use client";

import { useState, useEffect, useCallback } from "react";
import { GameProgress, ContentType } from "@/types";
import { storage, getTodayString, isYesterday } from "@/lib/storage";
import {
    STORAGE_KEYS,
    INITIAL_PROGRESS,
    LEVELS,
    XP_VALUES,
    CONTENT_TYPES,
} from "@/lib/constants";

export function useGameProgress() {
    const [progress, setProgress] = useState<GameProgress>(INITIAL_PROGRESS);
    const [showLevelUp, setShowLevelUp] = useState(false);
    const [newLevel, setNewLevel] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);

    // Load saved progress
    useEffect(() => {
        setMounted(true);
        const saved = storage.get<GameProgress>(STORAGE_KEYS.gameProgress, INITIAL_PROGRESS);

        // Check and update streak
        const today = getTodayString();
        if (saved.lastActiveDate !== today) {
            if (isYesterday(saved.lastActiveDate)) {
                saved.streak += 1;
            } else if (saved.lastActiveDate !== "") {
                saved.streak = 1;
            }
            saved.todayMessages = 0;
            saved.lastActiveDate = today;
        }

        setProgress(saved);
    }, []);

    // Save progress when it changes
    useEffect(() => {
        if (mounted) {
            storage.set(STORAGE_KEYS.gameProgress, progress);
        }
    }, [progress, mounted]);

    // Get current level info
    const getCurrentLevel = useCallback(() => {
        for (let i = LEVELS.length - 1; i >= 0; i--) {
            if (progress.xp >= LEVELS[i].xpRequired) {
                return LEVELS[i];
            }
        }
        return LEVELS[0];
    }, [progress.xp]);

    // Get next level info
    const getNextLevel = useCallback(() => {
        const currentLevel = getCurrentLevel();
        const nextIndex = LEVELS.findIndex((l) => l.number === currentLevel.number + 1);
        return nextIndex !== -1 ? LEVELS[nextIndex] : null;
    }, [getCurrentLevel]);

    // Get XP progress percentage
    const getXPProgress = useCallback(() => {
        const current = getCurrentLevel();
        const next = getNextLevel();
        if (!next) return 100;

        const xpIntoLevel = progress.xp - current.xpRequired;
        const xpNeeded = next.xpRequired - current.xpRequired;
        return Math.min((xpIntoLevel / xpNeeded) * 100, 100);
    }, [progress.xp, getCurrentLevel, getNextLevel]);

    // Add XP and check for level up
    const addXP = useCallback((amount: number, contentType?: ContentType) => {
        setProgress((prev) => {
            const oldLevel = getCurrentLevelFromXP(prev.xp);
            let newXP = prev.xp + amount;

            // Update content types used
            let newContentTypes = [...prev.contentTypesUsed];
            if (contentType && !newContentTypes.includes(contentType)) {
                newContentTypes.push(contentType);
            }

            // Check achievements
            let newAchievements = [...prev.achievements];

            // First Forge
            if (prev.totalMessages === 0 && !newAchievements.includes("first_forge")) {
                newAchievements.push("first_forge");
            }

            // Hot Streak (3 days)
            if (prev.streak >= 3 && !newAchievements.includes("hot_streak")) {
                newAchievements.push("hot_streak");
            }

            // Century Club (100 messages)
            if (prev.totalMessages + 1 >= 100 && !newAchievements.includes("century_club")) {
                newAchievements.push("century_club");
            }

            // Speed Demon (10 in session)
            if (prev.todayMessages + 1 >= 10 && !newAchievements.includes("speed_demon")) {
                newAchievements.push("speed_demon");
            }

            // Creative Explorer (all content types)
            if (newContentTypes.length >= CONTENT_TYPES.length && !newAchievements.includes("creative_explorer")) {
                newAchievements.push("creative_explorer");
            }

            // Session bonus
            if ((prev.todayMessages + 1) % XP_VALUES.sessionBonusThreshold === 0) {
                newXP += XP_VALUES.sessionBonus;
            }

            const newLevelNum = getCurrentLevelFromXP(newXP);

            // Check for level up
            if (newLevelNum > oldLevel) {
                setShowLevelUp(true);
                setNewLevel(newLevelNum);
                setTimeout(() => {
                    setShowLevelUp(false);
                    setNewLevel(null);
                }, 3000);
            }

            return {
                ...prev,
                xp: newXP,
                level: newLevelNum,
                totalMessages: prev.totalMessages + 1,
                todayMessages: prev.todayMessages + 1,
                contentTypesUsed: newContentTypes,
                achievements: newAchievements,
            };
        });
    }, []);

    return {
        progress,
        currentLevel: getCurrentLevel(),
        nextLevel: getNextLevel(),
        xpProgress: getXPProgress(),
        addXP,
        showLevelUp,
        newLevel,
        mounted,
    };
}

// Helper to get level from XP
function getCurrentLevelFromXP(xp: number): number {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (xp >= LEVELS[i].xpRequired) {
            return LEVELS[i].number;
        }
    }
    return 1;
}
