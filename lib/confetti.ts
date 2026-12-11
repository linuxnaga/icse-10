import confetti from "canvas-confetti";

export function fireConfetti(kind: "small" | "big" = "small") {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#22D3EE", "#818CF8", "#F472B6", "#FBBF24", "#A3E635"];
  if (kind === "small") {
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 }, colors });
    return;
  }
  const end = Date.now() + 900;
  (function frame() {
    confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors });
    confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
