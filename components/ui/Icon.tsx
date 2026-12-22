import {
  Atom, BadgeCheck, Boxes, Braces, Cloud, Code, Cog, Cpu, CreditCard, Database, FileCode,
  Globe, Handshake, HardDrive, Hexagon, Layers, Leaf, Lightbulb, LifeBuoy, Lock, MessageSquare,
  Monitor, Network, Palette, Puzzle, Rocket, Server, ShoppingCart, Table, Target,
  Terminal, TrendingUp, Triangle, Workflow, type LucideIcon,
} from "lucide-react";

/** Icon registry: data files reference icons by these string keys. Add new ones here. */
const icons: Record<string, LucideIcon> = {
  atom: Atom,
  "badge-check": BadgeCheck,
  braces: Braces,
  code: Code,
  cpu: Cpu,
  database: Database,
  "file-code": FileCode,
  handshake: Handshake,
  hexagon: Hexagon,
  layers: Layers,
  leaf: Leaf,
  lightbulb: Lightbulb,
  "life-buoy": LifeBuoy,
  "message-square": MessageSquare,
  monitor: Monitor,
  rocket: Rocket,
  server: Server,
  "shopping-cart": ShoppingCart,
  table: Table,
  target: Target,
  "trending-up": TrendingUp,
  triangle: Triangle,
  workflow: Workflow,
  boxes: Boxes,
  cloud: Cloud,
  cog: Cog,
  "credit-card": CreditCard,
  globe: Globe,
  "hard-drive": HardDrive,
  lock: Lock,
  network: Network,
  palette: Palette,
  puzzle: Puzzle,
  terminal: Terminal,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = icons[name] ?? Code;
  return <Component className={className} aria-hidden="true" />;
}
