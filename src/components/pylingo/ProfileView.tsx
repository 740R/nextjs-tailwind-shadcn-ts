"use client";

import { motion } from "framer-motion";
import { Flame, Gem, Trophy, Heart, Target, Award, RotateCcw, Calendar } from "lucide-react";
import { useGameStore, ACHIEVEMENTS } from "@/store/gameStore";
import { getAllLessons, units } from "@/lib/pylingo/curriculum";
import { Mascot } from "./Mascot";

interface ProfileViewProps {
  onStartLesson: (lessonId: string) => void;
}

export function ProfileView({ onStartLesson }: ProfileViewProps) {
  const {
    xp,
    gems,
    hearts,
    maxHearts,
    streak,
    completedLessonIds,
    unlockedAchievementIds,
    dailyGoalXp,
    setDailyGoal,
    resetProgress,
  } = useGameStore();

  const allLessons = getAllLessons();
  const completionPct = Math.round(
    (completedLessonIds.length / allLessons.length) * 100
  );

  // today's XP — for demo, we approximate by counting today's completed lessons
  // (in a real app we'd track timestamps). For simplicity, show total vs goal.
  const todayXp = xp % dailyGoalXp === 0 && xp > 0 ? dailyGoalXp : xp % dailyGoalXp;
  const goalProgress = Math.min(100, (todayXp / dailyGoalXp) * 100);

  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-6">
      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex items-center gap-4 rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 p-5 text-white shadow-lg"
      >
        <Mascot mood="happy" size={90} />
        <div className="flex-1">
          <h2 className="text-2xl font-extrabold">Python Learner</h2>
          <p className="text-sm font-semibold text-emerald-50">
            {completedLessonIds.length === 0
              ? "Ready to start your journey?"
              : `${completedLessonIds.length} of ${allLessons.length} lessons complete`}
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/30">
            <div
              className="h-full rounded-full bg-white"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </motion.div>

      {/* Daily goal */}
      <Section title="Daily Goal" icon={<Target className="h-5 w-5 text-amber-500" />}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-bold text-slate-600">
            Today: {todayXp} / {dailyGoalXp} XP
          </span>
          <span className="text-xs font-bold uppercase text-slate-400">
            {goalProgress >= 100 ? "Goal met!" : `${Math.round(goalProgress)}%`}
          </span>
        </div>
        <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full rounded-full bg-amber-500"
            initial={{ width: 0 }}
            animate={{ width: `${goalProgress}%` }}
            transition={{ duration: 0.6 }}
          />
        </div>
        <div className="flex gap-2">
          {[10, 20, 30, 50].map((g) => (
            <button
              key={g}
              onClick={() => setDailyGoal(g)}
              className={`flex-1 rounded-xl border-2 px-2 py-2 text-sm font-bold transition ${
                dailyGoalXp === g
                  ? "border-amber-400 bg-amber-50 text-amber-700"
                  : "border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              {g} XP
            </button>
          ))}
        </div>
      </Section>

      {/* Stats grid */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={<Flame className="h-6 w-6 text-orange-500" fill="currentColor" />} value={streak} label="Day streak" tone="orange" />
        <StatCard icon={<Trophy className="h-6 w-6 text-amber-500" fill="currentColor" />} value={xp} label="Total XP" tone="amber" />
        <StatCard icon={<Gem className="h-6 w-6 text-cyan-500" fill="currentColor" />} value={gems} label="Gems" tone="cyan" />
        <StatCard icon={<Heart className="h-6 w-6 text-red-500" fill="currentColor" />} value={`${hearts}/${maxHearts}`} label="Hearts" tone="red" />
      </div>

      {/* Course progress by unit */}
      <Section title="Course Progress" icon={<Calendar className="h-5 w-5 text-emerald-500" />}>
        <div className="space-y-3">
          {units.map((u) => {
            const total = u.lessons.length;
            const done = u.lessons.filter((l) => completedLessonIds.includes(l.id)).length;
            const pct = Math.round((done / total) * 100);
            return (
              <div key={u.id} className="rounded-2xl border border-slate-200 p-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-slate-700">
                    {u.subtitle}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {done}/{total}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: u.hex }}
                  />
                </div>
                {done < total && (
                  <button
                    onClick={() =>
                      onStartLesson(
                        u.lessons.find((l) => !completedLessonIds.includes(l.id))?.id ?? u.lessons[0].id
                      )
                    }
                    className="mt-2 text-xs font-bold uppercase tracking-wide text-emerald-600 hover:text-emerald-700"
                  >
                    Continue →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* Achievements */}
      <Section title="Achievements" icon={<Award className="h-5 w-5 text-purple-500" />}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = unlockedAchievementIds.includes(a.id);
            return (
              <div
                key={a.id}
                className={`rounded-2xl border-2 p-3 text-center transition ${
                  unlocked
                    ? "border-amber-300 bg-amber-50"
                    : "border-slate-200 bg-slate-50 opacity-60"
                }`}
              >
                <div className={`text-3xl ${unlocked ? "" : "grayscale"}`}>{a.icon}</div>
                <div className="mt-1 text-xs font-extrabold text-slate-700">{a.title}</div>
                <div className="mt-0.5 text-[10px] font-semibold text-slate-500">
                  {a.description}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Danger zone */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={() => {
            if (confirm("Reset all progress? This cannot be undone.")) {
              resetProgress();
            }
          }}
          className="flex items-center gap-2 rounded-xl border-2 border-red-200 px-4 py-2 text-sm font-bold uppercase tracking-wide text-red-500 transition hover:bg-red-50"
        >
          <RotateCcw className="h-4 w-4" />
          Reset progress
        </button>
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100"
    >
      <div className="mb-4 flex items-center gap-2">
        {icon}
        <h3 className="text-lg font-extrabold text-slate-800">{title}</h3>
      </div>
      {children}
    </motion.section>
  );
}

function StatCard({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: string;
  tone: "orange" | "amber" | "cyan" | "red";
}) {
  const bg = {
    orange: "bg-orange-50",
    amber: "bg-amber-50",
    cyan: "bg-cyan-50",
    red: "bg-red-50",
  };
  return (
    <div className={`rounded-2xl ${bg[tone]} p-3 text-center`}>
      <div className="mb-1 flex justify-center">{icon}</div>
      <div className="text-xl font-extrabold text-slate-800 tabular-nums">{value}</div>
      <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
        {label}
      </div>
    </div>
  );
}
