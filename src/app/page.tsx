"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ContentType } from "@/types";
import { useGameProgress } from "@/hooks/useGameProgress";
import { XP_VALUES } from "@/lib/constants";
import { Header } from "@/components/layout/Header";
import { ChatInterface } from "@/components/chat/ChatInterface";
import { ProgressSidebar } from "@/components/gamification/ProgressSidebar";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const {
    progress,
    currentLevel,
    nextLevel,
    xpProgress,
    addXP,
    showLevelUp,
    newLevel,
    mounted,
  } = useGameProgress();

  const handleMessageSent = (contentType?: ContentType) => {
    addXP(XP_VALUES.sendMessage + XP_VALUES.generateContent, contentType);
  };

  if (!mounted) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-primary)" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 gradient-accent"
            style={{ boxShadow: "0 8px 32px rgba(99, 102, 241, 0.3)" }}
          >
            🔨
          </div>
          <div
            className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto"
            style={{ borderColor: "var(--accent-primary)", borderTopColor: "transparent" }}
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--bg-primary)" }}
    >
      <Header />

      <main className="flex-1 flex pt-16 overflow-hidden">
        {/* Chat Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 flex flex-col min-w-0"
        >
          <ChatInterface onMessageSent={handleMessageSent} />
        </motion.div>

        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-4 right-4 lg:hidden z-50 w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: "var(--accent-primary)",
            boxShadow: "0 4px 20px rgba(99, 102, 241, 0.4)",
          }}
        >
          <span className="text-xl">{sidebarOpen ? "✕" : "🏆"}</span>
        </button>

        {/* Gamification Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-80 flex-shrink-0 relative hidden lg:block"
            >
              <ProgressSidebar
                progress={progress}
                currentLevel={currentLevel}
                nextLevel={nextLevel}
                xpProgress={xpProgress}
                showLevelUp={showLevelUp}
                newLevel={newLevel}
              />
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Mobile Sidebar Drawer */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 z-40 lg:hidden"
                style={{ background: "rgba(0,0,0,0.5)" }}
              />

              {/* Drawer */}
              <motion.aside
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 bottom-0 w-80 z-50 lg:hidden pt-16"
              >
                <ProgressSidebar
                  progress={progress}
                  currentLevel={currentLevel}
                  nextLevel={nextLevel}
                  xpProgress={xpProgress}
                  showLevelUp={showLevelUp}
                  newLevel={newLevel}
                />
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
