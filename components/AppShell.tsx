"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Coins, Flame, Gamepad2, Home, ShoppingBag, Snowflake, Sparkles, Trophy, User, X } from "lucide-react";
import { useGame } from "@/lib/store";
import { levelFromXp, rankFor } from "@/lib/game";
import { shopItem } from "@/lib/shop";
import { Avatar, ProgressBar } from "./ui";
import { Icon } from "./Icon";
import { fireConfetti } from "@/lib/confetti";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const theme = useGame((s) => s.profile.theme);
  const checkStreakOnLoad = useGame((s) => s.checkStreakOnLoad);

  useEffect(() => {
    const done = () => {
      setHydrated(true);
      checkStreakOnLoad();
    };
    if (useGame.persist.hasHydrated()) done();
    else return useGame.persist.onFinishHydration(done);
  }, [checkStreakOnLoad]);

  useEffect(() => {
    const t = shopItem(theme);
    if (t?.gradient) {
      document.documentElement.style.setProperty("--brand-from", t.gradient[0]);
      document.documentElement.style.setProperty("--brand-to", t.gradient[1]);
    }
  }, [theme]);

  if (!hydrated) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}>
          <Gamepad2 className="text-cyan-300" size={36} />
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <HUD />
      <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-4 sm:px-6 md:pb-12">{children}</main>
      <BottomNav />
      <Toasts />
      <LevelUpModal />
    </>
  );
}

function HUD() {
  const { xp, coins, streak, profile, inventory } = useGame();
  const { level, into, needed, pct } = levelFromXp(xp);
  const pathname = usePathname();
  const nav = [
    { href: "/", label: "Worlds", icon: Home },
    { href: "/profile?tab=leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/profile?tab=shop", label: "Shop", icon: ShoppingBag },
    { href: "/profile", label: "Profile", icon: User },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Home">
          <div className="brand-bg grid h-9 w-9 place-items-center rounded-xl">
            <Gamepad2 size={20} className="text-slate-950" />
          </div>
          <span className="hidden font-display text-lg font-bold tracking-tight sm:block">
            ICSE <span className="brand-text">Arcade</span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 md:flex">
          {nav.map((n) => {
            const active = n.href === "/" ? pathname === "/" || pathname.startsWith("/subject") : false;
            return (
              <Link key={n.label} href={n.href} className={`rounded-lg px-3 py-1.5 text-sm transition hover:bg-white/10 ${active ? "bg-white/10 text-white" : "text-slate-400"}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1 rounded-full border border-orange-400/30 bg-orange-500/10 px-2.5 py-1" title={`Best streak: ${streak.best} days · Freezes: ${inventory["streak-freeze"] ?? 0}`}>
            <motion.span animate={streak.count > 0 ? { scale: [1, 1.15, 1] } : {}} transition={{ repeat: Infinity, duration: 1.8 }}>
              <Flame size={16} className={streak.count > 0 ? "fill-orange-400 text-orange-400" : "text-slate-500"} />
            </motion.span>
            <span className="text-sm font-bold tabular-nums text-orange-200">{streak.count}</span>
            {(inventory["streak-freeze"] ?? 0) > 0 && <Snowflake size={12} className="text-sky-300" />}
          </div>
          <div className="flex items-center gap-1 rounded-full border border-yellow-400/30 bg-yellow-500/10 px-2.5 py-1" title="Scholar Coins">
            <Coins size={16} className="text-yellow-300" />
            <motion.span key={coins} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-sm font-bold tabular-nums text-yellow-100">
              {coins}
            </motion.span>
          </div>
          <Link href="/profile" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 hover:bg-white/10">
            <Avatar id={profile.avatar} size={30} />
            <div className="w-24 sm:w-36">
              <div className="flex items-baseline justify-between text-[11px] leading-tight">
                <span className="font-bold text-white">Lv {level}</span>
                <span className="truncate pl-1 text-slate-400">{rankFor(level)}</span>
              </div>
              <ProgressBar value={pct} height={5} className="mt-1" />
              <div className="mt-0.5 hidden text-[10px] tabular-nums text-slate-500 sm:block">
                {into} / {needed} XP
              </div>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}

function BottomNav() {
  const pathname = usePathname();
  const items = [
    { href: "/", label: "Worlds", icon: Home, match: (p: string) => p === "/" || p.startsWith("/subject") },
    { href: "/profile?tab=leaderboard", label: "Ranks", icon: Trophy, match: () => false },
    { href: "/profile?tab=shop", label: "Shop", icon: ShoppingBag, match: () => false },
    { href: "/profile", label: "Profile", icon: User, match: (p: string) => p.startsWith("/profile") },
  ];
  if (pathname.startsWith("/play") || pathname.startsWith("/practice")) return null;
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4">
        {items.map(({ href, label, icon: I, match }) => (
          <Link key={label} href={href} className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] ${match(pathname) ? "text-white" : "text-slate-400"}`}>
            <I size={20} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

function Toasts() {
  const toasts = useGame((s) => s.toasts);
  const dismiss = useGame((s) => s.dismissToast);
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => dismiss(toasts[0].id), 3200);
    return () => clearTimeout(t);
  }, [toasts, dismiss]);

  const style = {
    xp: "border-cyan-400/40 text-cyan-100",
    coin: "border-yellow-400/40 text-yellow-100",
    badge: "border-fuchsia-400/50 text-fuchsia-100",
    info: "border-white/20 text-slate-100",
    freeze: "border-sky-400/50 text-sky-100",
  } as const;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-50 flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.slice(0, 3).map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`glass-strong pointer-events-auto flex w-full max-w-sm items-center gap-3 border px-4 py-2.5 shadow-xl ${style[t.kind]}`}
          >
            {t.kind === "xp" && <Sparkles size={18} />}
            {t.kind === "coin" && <Coins size={18} />}
            {t.kind === "badge" && <Award size={18} />}
            {(t.kind === "info" || t.kind === "freeze") && <Icon name={t.icon ?? "Sparkles"} size={18} />}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">{t.text}</div>
              {t.sub && <div className="truncate text-xs text-slate-400">{t.sub}</div>}
            </div>
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-slate-500 hover:text-white">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function LevelUpModal() {
  const levelUp = useGame((s) => s.levelUp);
  const dismiss = useGame((s) => s.dismissLevelUp);
  useEffect(() => {
    if (levelUp) fireConfetti("big");
  }, [levelUp]);
  return (
    <AnimatePresence>
      {levelUp && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/80 p-6 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={dismiss}>
          <motion.div
            initial={{ scale: 0.6, rotate: -6 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 14 }}
            className="glass-strong w-full max-w-sm p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Level up!</div>
            <motion.div className="brand-text my-3 font-display text-7xl font-bold" animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              {levelUp}
            </motion.div>
            <div className="text-lg font-semibold text-white">{rankFor(levelUp)}</div>
            <p className="mt-2 text-sm text-slate-400">Your revision power grows. Keep the streak alive!</p>
            <button className="btn-primary mt-6 w-full" onClick={dismiss}>
              Let&apos;s go
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
