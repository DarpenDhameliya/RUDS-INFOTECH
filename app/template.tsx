/**
 * Re-mounts on every navigation, so each page change plays a short fade/slide-in.
 * (Scroll position is reset to the top by Next.js; `data-scroll-behavior="smooth"` on <html>
 * makes it jump instantly instead of animating, so it can never stop part-way.)
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
