"use client";

import { motion } from "framer-motion";
import { Icon } from "./Icon";
import { shopItem } from "@/lib/shop";
import { RARITY_STYLE, type BadgeDef } from "@/lib/badges";
import { Lock } from "lucide-react";

export function ProgressBar({ value, color, className = "", height = 8 }: { value: number; color?: string; className?: string; height?: number }) {
  return (
    <div className={`w-full overflow-hidden rounded-full bg-white/10 ${className}`} style={{ height }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: color ?? "linear-gradient(90deg, var(--brand-from), var(--brand-to))" }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }}
        transition={{ type: "spring", stiffness: 80, damping: 18 }}
      />
    </div>
  );
}

export function ProgressRing({ value, size = 56, stroke = 6, color, children }: { value: number; size?: number; stroke?: number; color: string; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - Math.max(0, Math.min(1, value))) }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export function Avatar({ id, size = 40 }: { id: string; size?: number }) {
  const item = shopItem(id) ?? shopItem("avatar-owl");
  return (
    <div
      className="grid shrink-0 place-items-center rounded-full border-2"
      style={{ width: size, height: size, borderColor: item.accent, background: `radial-gradient(circle at 30% 30%, ${item.accent}55, #0f172a 70%)` }}
    >
      <Icon name={item.icon} size={size * 0.5} color={item.accent} />
    </div>
  );
}

/** Custom SVG hexagon medal. */
export function BadgeMedal({ badge, earned, size = 72 }: { badge: BadgeDef; earned: boolean; size?: number }) {
  const r = RARITY_STYLE[badge.rarity];
  const gid = `g-${badge.id}`;
  const from = badge.color ?? r.from;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} className={earned ? "drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]" : "opacity-40 grayscale"}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={r.to} />
          </linearGradient>
        </defs>
        <polygon points="50,3 93,27 93,73 50,97 7,73 7,27" fill={`url(#${gid})`} />
        <polygon points="50,12 85,32 85,68 50,88 15,68 15,32" fill="#0f172a" opacity="0.85" />
        <polygon points="50,12 85,32 85,68 50,88 15,68 15,32" fill="none" stroke={`url(#${gid})`} strokeWidth="1.5" opacity="0.7" />
        {badge.rarity === "legendary" && <circle cx="50" cy="8" r="3" fill="#fff" />}
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        {earned ? <Icon name={badge.icon} size={size * 0.34} color={from} /> : <Lock size={size * 0.26} className="text-slate-500" />}
      </div>
    </div>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-2">
      <h2 className="font-display text-lg font-semibold tracking-tight text-white">{children}</h2>
      {action}
    </div>
  );
}
