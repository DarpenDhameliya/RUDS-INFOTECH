/** True for a real mouse/trackpad (not touch) when the visitor has not asked for reduced motion. */
export function canUsePointerEffects(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
}
