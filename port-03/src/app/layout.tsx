import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { PageTransitionCurtain } from "@/components/page-transition-curtain";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const generalSansFallback = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tushar Sahu | AI Agent & Full-Stack Software Engineer",
  description:
    "Tushar Sahu is an AI agent and full-stack software engineer in Bengaluru building MCP workflows, multi-agent systems, and scalable web apps.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={generalSansFallback.variable}
    >
      <body>
        <SmoothScroll>
          <PageTransitionCurtain />
          <Nav />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
