"use client";

import { useGameStore } from "@/store/gameStore";
import { Flame, Heart, Gem, Trophy, User } from "lucide-react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

interface HeaderProps {
  view: "learn" | "profile";
  onViewChange: (v: "learn" | "profile") => void;
}

export function Header({ view, onViewChange }: HeaderProps) {
  const { xp, gems, hearts, streak, maxHearts } = useGameStore();
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-3 py-3 sm:px-5">
        {/* Logo / tabs */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onViewChange("learn")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-extrabold uppercase tracking-wide transition ${
              view === "learn"
                ? "bg-emerald-50 text-emerald-600"
                : "text-slate-400 hover:text-slate-600"
            }`}
            aria-label="Learn"
          >
            <span className="text-lg">🐍</span>
            {!isMobile && <span>PyLingo</span>}
          </button>
          <button
            onClick={() => onViewChange("profile")}
            className={`flex items-center gap-1 rounded-xl px-3 py-1.5 text-sm font-extrabold uppercase tracking-wide transition ${
              view === "profile"
                ? "bg-emerald-50 text-emerald-600"
                : "text-slate-400 hover:text-slate-600"
            }`}
            aria-label="Profile"
          >
            <User className="h-4 w-4" />
            {!isMobile && <span>Profile</span>}
          </button>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Stat
            icon={<Flame className="h-5 w-5 text-orange-500" fill="currentColor" />}
            value={streak}
            label="streak"
            tone="orange"
          />
          <Stat
            icon={<Gem className="h-5 w-5 text-cyan-500" fill="currentColor" />}
            value={gems}
            label="gems"
            tone="cyan"
          />
          <Stat
            icon={<Heart className="h-5 w-5 text-red-500" fill="currentColor" />}
            value={`${hearts}/${maxHearts}`}
            label="hearts"
            tone="red"
          />
          <Stat
            icon={<Trophy className="h-5 w-5 text-amber-500" fill="currentColor" />}
            value={xp}
            label="XP"
            tone="amber"
          />
        </div>
      </div>
    </header>
  );
}

function Stat({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: string;
  tone: "orange" | "cyan" | "red" | "amber";
}) {
  return (
    <motion.div
      className="flex items-center gap-1"
      whileTap={{ scale: 0.92 }}
      title={label}
    >
      {icon}
      <span className="text-sm font-extrabold text-slate-700 tabular-nums">{value}</span>
    </motion.div>
  );
}
