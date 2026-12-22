import type { ImageAsset } from "@/lib/utils";

/**
 * TEAM PROFILES — intentionally empty for now (no personal names are shown publicly).
 * To show people later, append objects to `team`; the About page renders a "Team" section
 * automatically whenever this array is not empty.
 * If `image` is omitted, an initials avatar is shown.
 */
export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  skills: string[];
  image?: ImageAsset;
  social: Array<{ label: string; url: string }>; // empty url = hidden
};

export const team: TeamMember[] = [];

export const values: Array<{ title: string; text: string; icon: string }> = [
  { title: "Quality Engineering", text: "Clean, maintainable code that is tested on the flows that matter.", icon: "badge-check" },
  { title: "Transparent Communication", text: "Clear updates and honest conversations at every stage.", icon: "message-square" },
  { title: "Continuous Improvement", text: "We keep learning and refining how we build and deliver.", icon: "trending-up" },
  { title: "Business Understanding", text: "We start with your goals, not just a list of features.", icon: "lightbulb" },
  { title: "Collaborative Development", text: "You are part of the process, from first idea to launch.", icon: "handshake" },
];
