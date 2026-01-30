"use client";

import { useState, useEffect, useCallback } from "react";
import { Theme } from "@/types";
import { storage } from "@/lib/storage";
import { STORAGE_KEYS } from "@/lib/constants";

export function useTheme() {
    const [theme, setTheme] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = storage.get<Theme>(STORAGE_KEYS.theme, "dark");
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
    }, []);

    const toggleTheme = useCallback(() => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        storage.set(STORAGE_KEYS.theme, newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
    }, [theme]);

    return { theme, toggleTheme, mounted };
}
