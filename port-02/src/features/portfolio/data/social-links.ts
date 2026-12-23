import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`),
 * so adding a profile here forces the icon map to stay in sync at compile time.
 */
export const SOCIAL = {
  x: {
    title: "𝕏",
    handle: "@BuddyHidden",
    href: "https://x.com/BuddyHidden",
    sameAs: true,
  },
  github: {
    title: "GitHub",
    handle: "TusharSahu02",
    href: "https://github.com/TusharSahu02",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "tusharsahu-rgh",
    href: "https://linkedin.com/in/tusharsahu-rgh",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
