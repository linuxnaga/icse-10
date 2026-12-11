"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BarChart3, Check, Coins, Crown, Flame, Pencil, ShoppingBag, Trophy, Zap } from "lucide-react";
import { useGame } from "@/lib/store";
import { levelFromXp, nextRank, rankFor } from "@/lib/game";
import { ALL_BADGES, RARITY_STYLE, type BadgeDef } from "@/lib/badges";
import { SHOP_ITEMS, shopItem, type ShopItem } from "@/lib/shop";
import { SUBJECTS, chapterKey } from "@/lib/data/subjects";
import { weeklyLeaderboard } from "@/lib/leaderboard";
import { Avatar, BadgeMedal, ProgressBar, SectionTitle } from "@/components/ui";
import { Icon } from "@/components/Icon";

const TABS = [
  { id: "badges", label: "Badge Vault", short: "Badges", icon: Award },
  { id: "stats", label: "Accuracy", short: "Stats", icon: BarChart3 },
  { id: "shop", label: "Streak Shop", short: "Shop", icon: ShoppingBag },
  { id: "leaderboard", label: "Leaderboard", short: "Ranks", icon: Trophy },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function ProfilePage() {
  return (
    <Suspense>
      <Profile />
    </Suspense>
  );
}

function Profile() {
  const params = useSearchParams();
  const router = useRouter();
  const tab = (TABS.find((t) => t.id === params.get("tab"))?.id ?? "badges") as TabId;
  const s = useGame();
  const { level, into, needed, pct } = levelFromXp(s.xp);
  const nr = nextRank(level);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(s.profile.name);

  return (
    <div className="space-y-6">
      {/* Player card */}
      <section className="glass relative overflow-hidden p-5 sm:p-6">
        <div className="brand-bg absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-20 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-5">
          <Avatar id={s.profile.avatar} size={84} />
          <div className="min-w-0 flex-1">
            {editing ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  s.setName(name);
                  setEditing(false);
                }}
                className="flex gap-2"
              >
                <input autoFocus value={name} maxLength={20} onChange={(e) => setName(e.target.value)} className="w-full max-w-[220px] rounded-lg border border-white/20 bg-slate-900 px-3 py-1.5 text-lg font-semibold text-white outline-none focus:border-cyan-400" aria-label="Display name" />
                <button className="btn-primary px-3 py-1.5">Save</button>
              </form>
            ) : (
              <button onClick={() => { setName(s.profile.name); setEditing(true); }} className="group flex items-center gap-2 font-display text-2xl font-bold text-white">
                {s.profile.name} <Pencil size={14} className="text-slate-500 group-hover:text-white" />
              </button>
            )}
            <div className="mt-0.5 text-sm">
              <span className="brand-text font-semibold">{rankFor(level)}</span>
              <span className="text-slate-400"> · Level {level}</span>
            </div>
            <div className="mt-2 max-w-sm">
              <ProgressBar value={pct} />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span className="tabular-nums">{into}/{needed} XP to Lv {level + 1}</span>
                {nr && <span>Next rank: {nr.title} (Lv {nr.minLevel})</span>}
              </div>
            </div>
          </div>
          <div className="grid w-full grid-cols-4 gap-2 lg:w-auto">
            {[
              { icon: Zap, label: "XP", v: s.xp, c: "#22D3EE" },
              { icon: Coins, label: "Coins", v: s.coins, c: "#FDE047" },
              { icon: Flame, label: "Best streak", v: s.streak.best, c: "#FB923C" },
              { icon: Award, label: "Badges", v: Object.keys(s.badges).length, c: "#F472B6" },
            ].map(({ icon: I, label, v, c }) => (
              <div key={label} className="rounded-xl bg-white/5 px-3 py-2 text-center">
                <I size={16} color={c} className="mx-auto" />
                <div className="font-display text-lg font-semibold tabular-nums">{v}</div>
                <div className="text-[10px] text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div role="tablist" className="glass flex gap-1 overflow-x-auto p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => router.replace(`/profile?tab=${t.id}`, { scroll: false })}
            className={`relative flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-xs sm:px-3 sm:text-sm font-medium transition ${tab === t.id ? "text-white" : "text-slate-400 hover:text-white"}`}
          >
            {tab === t.id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-xl bg-white/10" />}
            <t.icon size={15} className="relative" />
            <span className="relative hidden sm:inline">{t.label}</span>
            <span className="relative sm:hidden">{t.short}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
          {tab === "badges" && <BadgeVault />}
          {tab === "stats" && <Stats />}
          {tab === "shop" && <Shop />}
          {tab === "leaderboard" && <Leaderboard />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────── Badge Vault ───────────────────────── */
function BadgeGrid({ items, earned, sel, onSelect }: { items: BadgeDef[]; earned: Record<string, number>; sel: BadgeDef | null; onSelect: (b: BadgeDef) => void }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6">
      {items.map((b) => (
        <button key={b.id} onClick={() => onSelect(b)} className={`glass flex flex-col items-center p-3 text-center transition hover:border-white/25 ${sel?.id === b.id ? "border-white/30" : ""}`}>
          <BadgeMedal badge={b} earned={!!earned[b.id]} size={56} />
          <div className={`mt-1.5 text-xs font-semibold ${earned[b.id] ? "text-white" : "text-slate-500"}`}>{b.name}</div>
        </button>
      ))}
    </div>
  );
}

function BadgeVault() {
  const earned = useGame((s) => s.badges);
  const [sel, setSel] = useState<BadgeDef | null>(null);
  const milestones = ALL_BADGES.filter((b) => b.kind === "milestone");
  const mastery = ALL_BADGES.filter((b) => b.kind === "mastery");
  const count = (items: BadgeDef[]) => items.filter((b) => earned[b.id]).length;
  return (
    <div className="space-y-6">
      {sel && (
        <div className="glass sticky top-16 z-10 flex items-center gap-4 p-4">
          <BadgeMedal badge={sel} earned={!!earned[sel.id]} size={64} />
          <div>
            <div className="font-semibold text-white">{sel.name}</div>
            <div className="text-sm text-slate-400">{sel.desc}</div>
            <div className="mt-1 text-xs" style={{ color: RARITY_STYLE[sel.rarity].from }}>
              {RARITY_STYLE[sel.rarity].label}
              {earned[sel.id] && <span className="text-slate-400"> · earned {new Date(earned[sel.id]).toLocaleDateString("en-IN")}</span>}
            </div>
          </div>
        </div>
      )}
      <section>
        <SectionTitle>
          Milestones <span className="text-sm font-normal text-slate-500">{count(milestones)}/{milestones.length}</span>
        </SectionTitle>
        <BadgeGrid items={milestones} earned={earned} sel={sel} onSelect={setSel} />
      </section>
      <section>
        <SectionTitle>
          Subject mastery (legendary) <span className="text-sm font-normal text-slate-500">{count(mastery)}/{mastery.length}</span>
        </SectionTitle>
        <BadgeGrid items={mastery} earned={earned} sel={sel} onSelect={setSel} />
      </section>
      <section className="space-y-2">
        <SectionTitle>Boss badges (rare) — by subject</SectionTitle>
        {SUBJECTS.map((sub) => {
          const items = ALL_BADGES.filter((b) => b.kind === "chapter" && b.subjectId === sub.id);
          const got = count(items);
          return (
            <details key={sub.id} className="glass group p-3" open={got > 0}>
              <summary className="flex cursor-pointer list-none items-center gap-3">
                <Icon name={sub.icon} size={18} color={sub.color} />
                <span className="flex-1 text-sm font-semibold text-white">{sub.name}</span>
                <span className="text-xs tabular-nums text-slate-400">{got}/{items.length}</span>
                <ProgressBar value={got / items.length} color={sub.color} className="max-w-[80px]" height={6} />
              </summary>
              <div className="mt-3">
                <BadgeGrid items={items} earned={earned} sel={sel} onSelect={setSel} />
              </div>
            </details>
          );
        })}
      </section>
    </div>
  );
}

/* ───────────────────────── Stats ───────────────────────── */
function Stats() {
  const { stats, progress, resetAll } = useGame();
  const [confirm, setConfirm] = useState(false);
  const playable = SUBJECTS.filter((s) => s.chapters.length);
  return (
    <div className="space-y-6">
      <section className="glass p-5">
        <SectionTitle>Subject-wise accuracy</SectionTitle>
        <div className="space-y-4">
          {playable.map((sub) => {
            const st = stats[sub.id];
            const acc = st?.attempted ? st.correct / st.attempted : 0;
            return (
              <div key={sub.id}>
                <div className="mb-1.5 flex items-center gap-2 text-sm">
                  <Icon name={sub.icon} size={16} color={sub.color} />
                  <span className="font-medium text-white">{sub.name}</span>
                  <span className="ml-auto tabular-nums text-slate-400">
                    {st?.attempted ? `${Math.round(acc * 100)}% · ${st.correct}/${st.attempted} correct` : "No attempts yet"}
                  </span>
                </div>
                <ProgressBar value={acc} color={sub.color} height={10} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-2">
        <SectionTitle>Chapter scoreboard</SectionTitle>
        {playable.map((sub) => {
          const bossesWon = sub.chapters.filter((ch) => progress[chapterKey(sub.id, ch.id)]?.boss).length;
          const touched = sub.chapters.some((ch) => progress[chapterKey(sub.id, ch.id)]);
          return (
            <details key={sub.id} className="glass overflow-x-auto p-3" open={touched}>
              <summary className="flex cursor-pointer list-none items-center gap-3">
                <Icon name={sub.icon} size={18} color={sub.color} />
                <span className="flex-1 text-sm font-semibold text-white">{sub.name}</span>
                <span className="text-xs tabular-nums text-slate-400">{bossesWon}/{sub.chapters.length} bosses</span>
              </summary>
              <table className="mt-3 w-full min-w-[440px] text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-500">
                    <th className="pb-2 font-medium">Chapter</th>
                    <th className="pb-2 text-center font-medium">Nodes</th>
                    <th className="pb-2 text-center font-medium">Best quiz</th>
                    <th className="pb-2 text-center font-medium">Best boss</th>
                  </tr>
                </thead>
                <tbody>
                  {sub.chapters.map((ch) => {
                    const p = progress[chapterKey(sub.id, ch.id)];
                    const nodes = [p?.concept, p?.flashcards, p?.quiz, p?.boss];
                    return (
                      <tr key={ch.id} className="border-t border-white/5">
                        <td className="py-2 pr-2">{ch.title}</td>
                        <td className="py-2">
                          <div className="flex justify-center gap-1">
                            {nodes.map((n, i) => (
                              <span key={i} className="h-2.5 w-2.5 rounded-sm" style={{ background: n ? sub.color : "rgba(255,255,255,0.1)" }} />
                            ))}
                          </div>
                        </td>
                        <td className="py-2 text-center tabular-nums text-slate-300">{p?.bestQuiz != null ? `${p.bestQuiz}/${ch.quiz.length}` : "—"}</td>
                        <td className={`py-2 text-center tabular-nums ${p?.boss ? "text-emerald-300" : "text-slate-300"}`}>{p?.bestBoss != null ? `${p.bestBoss}/10` : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </details>
          );
        })}
      </section>

      <section className="glass flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="text-sm text-slate-400">Progress is saved on this device. Reset to start fresh.</div>
        {confirm ? (
          <div className="flex gap-2">
            <button className="btn-ghost" onClick={() => setConfirm(false)}>Cancel</button>
            <button className="btn bg-red-500 text-white" onClick={() => { resetAll(); setConfirm(false); }}>Yes, wipe everything</button>
          </div>
        ) : (
          <button className="btn-ghost text-red-300" onClick={() => setConfirm(true)}>Reset progress</button>
        )}
      </section>
    </div>
  );
}

/* ───────────────────────── Shop ───────────────────────── */
function Shop() {
  const { coins, inventory, owned, profile, buy, equip, pushToast } = useGame();
  const [flash, setFlash] = useState<string | null>(null);

  const onBuy = (item: ShopItem) => {
    const r = buy(item.id);
    if (!r.ok) pushToast({ kind: "info", text: "Can't buy that yet", sub: r.reason, icon: "Coins" });
    else {
      setFlash(item.id);
      setTimeout(() => setFlash(null), 700);
      if (item.kind !== "consumable") equip(item.id);
    }
  };

  const section = (kind: ShopItem["kind"], title: string, hint: string) => (
    <section>
      <SectionTitle>
        {title} <span className="text-sm font-normal text-slate-500">{hint}</span>
      </SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SHOP_ITEMS.filter((i) => i.kind === kind).map((item) => {
          const isOwned = owned.includes(item.id);
          const equipped = profile.avatar === item.id || profile.theme === item.id;
          const afford = coins >= item.price;
          return (
            <motion.div key={item.id} animate={flash === item.id ? { scale: [1, 1.05, 1] } : {}} className="glass flex items-center gap-3 p-4">
              {kind === "avatar" ? (
                <Avatar id={item.id} size={52} />
              ) : (
                <div
                  className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-2xl"
                  style={{ background: item.gradient ? `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})` : `${item.accent}22` }}
                >
                  <Icon name={item.icon} size={24} color={item.gradient ? "#0f172a" : item.accent} />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 font-semibold text-white">
                  {item.name}
                  {kind === "consumable" && <span className="chip">×{inventory[item.id] ?? 0}</span>}
                </div>
                <div className="text-xs text-slate-400">{item.desc}</div>
              </div>
              {kind === "consumable" || !isOwned ? (
                <button onClick={() => onBuy(item)} disabled={!afford} className={`btn shrink-0 px-3 py-2 ${afford ? "bg-yellow-400 text-slate-950 hover:bg-yellow-300" : "bg-white/5 text-slate-400"}`}>
                  <Coins size={14} /> {item.price}
                </button>
              ) : equipped ? (
                <span className="chip shrink-0 border-emerald-400/40 text-emerald-300">
                  <Check size={12} /> Equipped
                </span>
              ) : (
                <button onClick={() => equip(item.id)} className="btn-ghost shrink-0 px-3 py-2">Equip</button>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="space-y-7">
      <div className="glass flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-yellow-400/15">
            <Coins className="text-yellow-300" />
          </div>
          <div>
            <div className="text-xs text-slate-400">Scholar Coins</div>
            <motion.div key={coins} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="font-display text-2xl font-bold tabular-nums text-yellow-100">
              {coins}
            </motion.div>
          </div>
        </div>
        <p className="max-w-[55%] text-right text-xs text-slate-400">Earn coins from quizzes (2/correct), flashcards, concept bytes and boss wins (+50).</p>
      </div>
      {section("consumable", "Power-ups", "consumables")}
      {section("avatar", "Avatars", "buy once, equip anytime")}
      {section("theme", "HUD themes", "recolours the whole arcade")}
    </div>
  );
}

/* ───────────────────────── Leaderboard ───────────────────────── */
function Leaderboard() {
  const { profile, weekly } = useGame();
  const av = shopItem(profile.avatar);
  const rows = weeklyLeaderboard({ name: profile.name, xp: weekly.xp, avatar: av.icon, color: av.accent });
  const podium = rows.slice(0, 3);
  const order = [1, 0, 2];
  return (
    <div className="space-y-5">
      <div className="glass p-5">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Weekly XP League</h2>
          <span className="chip">Resets every Monday</span>
        </div>
        <div className="flex items-end justify-center gap-3">
          {order.map((i) => {
            const r = podium[i];
            if (!r) return null;
            const h = [120, 90, 70][i];
            return (
              <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="flex w-24 flex-col items-center sm:w-28">
                {i === 0 && <Crown className="mb-1 text-yellow-300" size={22} />}
                <div className="grid h-12 w-12 place-items-center rounded-full border-2" style={{ borderColor: r.color, background: `${r.color}22` }}>
                  <Icon name={r.avatar} size={22} color={r.color} />
                </div>
                <div className="mt-1 w-full truncate text-center text-xs font-semibold">{r.isYou ? "You" : r.name}</div>
                <div className="text-[11px] tabular-nums text-slate-400">{r.xp} XP</div>
                <div className="mt-2 grid w-full place-items-center rounded-t-xl font-display text-2xl font-bold" style={{ height: h, background: `linear-gradient(180deg, ${["#FBBF24", "#CBD5E1", "#FB923C"][i]}55, transparent)` }}>
                  {i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <ol className="glass divide-y divide-white/5 p-2">
        {rows.map((r, i) => (
          <li key={r.name + i} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${r.isYou ? "bg-white/10" : ""}`}>
            <span className={`w-6 text-center font-bold ${i < 3 ? "text-yellow-300" : "text-slate-500"}`}>{i + 1}</span>
            <div className="grid h-8 w-8 place-items-center rounded-full" style={{ background: `${r.color}22` }}>
              <Icon name={r.avatar} size={16} color={r.color} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{r.isYou ? `${r.name} (you)` : r.name}</div>
              <div className="text-[11px] text-slate-500">{r.school}</div>
            </div>
            <span className="text-sm font-semibold tabular-nums text-cyan-200">{r.xp} XP</span>
          </li>
        ))}
      </ol>
      <p className="text-center text-xs text-slate-500">Peers are simulated for this prototype · plug in a backend to go live.</p>
    </div>
  );
}

