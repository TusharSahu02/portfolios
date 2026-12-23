import type { Metadata } from "next"

import { SITE_INFO, SITE_OPEN_GRAPH } from "@/config/site"
import { AvailabilityStrip } from "@/features/portfolio/components/availability-strip"
import { Experiences } from "@/features/portfolio/components/experiences"
import { FrameWidthDimension } from "@/features/portfolio/components/frame-width-dimension"
import { Hello } from "@/features/portfolio/components/hello"
import { Numbers } from "@/features/portfolio/components/numbers"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { SystemTopology } from "@/features/portfolio/components/system-topology"
import { TechStack } from "@/features/portfolio/components/tech-stack"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...SITE_OPEN_GRAPH,
    videos: [
      {
        url: SITE_INFO.ogVideo,
        type: "video/mp4",
        width: 1920,
        height: 1080,
      },
    ],
  },
}

export default function HomePage() {
  return (
    <>
      <div className="[--separator-height:--spacing(8)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
        <div className="mx-auto md:max-w-3xl">
          <FrameWidthDimension />
          <ProfileHeader />
          <Separator />

          <Overview />
          <SocialLinks />
          <Separator />

          <Hello />
          <Numbers />
          <Separator />

          <TechStack />
          <Separator />

          <SystemTopology />
          <Separator />

          <Experiences />
          <Separator />

          <Projects />
          <Separator />

          <AvailabilityStrip />
        </div>
      </div>
    </>
  )
}

function Separator() {
  return (
    <div className="stripe-divider h-(--separator-height) w-full border-x border-x-line" />
  )
}
