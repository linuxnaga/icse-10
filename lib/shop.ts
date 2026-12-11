export type ShopKind = "consumable" | "avatar" | "theme";

export interface ShopItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  kind: ShopKind;
  icon: string;
  /** avatar emoji-free glyph colour or theme accent */
  accent: string;
  /** for themes: gradient used across HUD & highlights */
  gradient?: [string, string];
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: "streak-freeze", name: "Streak Freeze", desc: "Protects your streak if you miss one day. Auto-used.", price: 50, kind: "consumable", icon: "Snowflake", accent: "#7DD3FC" },
  { id: "fifty-fifty", name: "50-50 Hint", desc: "Removes two wrong options in a quiz or boss battle.", price: 30, kind: "consumable", icon: "Split", accent: "#FDE047" },

  { id: "avatar-owl", name: "Night Owl", desc: "For the 2 a.m. revisers.", price: 0, kind: "avatar", icon: "Bird", accent: "#A78BFA" },
  { id: "avatar-rocket", name: "Rocket Ranker", desc: "Blasting up the leaderboard.", price: 120, kind: "avatar", icon: "Rocket", accent: "#F472B6" },
  { id: "avatar-brain", name: "Big Brain", desc: "Pure concept power.", price: 150, kind: "avatar", icon: "Brain", accent: "#34D399" },
  { id: "avatar-ghost", name: "Exam Ghost", desc: "Appears, aces, vanishes.", price: 180, kind: "avatar", icon: "Ghost", accent: "#E2E8F0" },
  { id: "avatar-crown", name: "Topper Crown", desc: "Reserved for royalty.", price: 300, kind: "avatar", icon: "Crown", accent: "#FBBF24" },

  { id: "theme-cyber", name: "Cyber Cyan", desc: "Default arcade glow.", price: 0, kind: "theme", icon: "Palette", accent: "#22D3EE", gradient: ["#22D3EE", "#818CF8"] },
  { id: "theme-sunset", name: "Sunset Rush", desc: "Warm orange-pink HUD.", price: 100, kind: "theme", icon: "Sunset", accent: "#FB923C", gradient: ["#FB923C", "#F43F5E"] },
  { id: "theme-matrix", name: "Matrix Mode", desc: "Green terminal vibes.", price: 150, kind: "theme", icon: "Terminal", accent: "#4ADE80", gradient: ["#4ADE80", "#14B8A6"] },
  { id: "theme-aurora", name: "Aurora", desc: "Violet northern lights.", price: 200, kind: "theme", icon: "Sparkles", accent: "#C084FC", gradient: ["#C084FC", "#38BDF8"] },
];

export const shopItem = (id: string) => SHOP_ITEMS.find((i) => i.id === id)!;
