import { SmoothScroll } from "@/components/SmoothScroll";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["italic"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Tushar Sahu · AI & Full-Stack Engineer",
  description:
    "AI Agent and Full-Stack Software Engineer with 2.5 YOE building multi-agent workflows, MCP tool systems, RAG pipelines, and scalable cloud backends across AWS and Azure.",
  authors: [{ name: "Tushar Sahu" }],
  openGraph: {
    title: "Tushar Sahu · AI & Full-Stack Engineer",
    description:
      "Building reliable AI agents, MCP tool workflows, multi-tenant backends, and scalable cloud systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${playfair.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Static inline theme and intro init script prevents FOUC
          dangerouslySetInnerHTML={{
            __html: `(() => {
              try {
                const t = localStorage.getItem('theme') || 'dark';
                document.documentElement.classList.toggle('dark', t === 'dark');
              } catch (e) {}
              try {
                const nav = performance.getEntriesByType('navigation')[0];
                if (nav && nav.type === 'back_forward') return;
                if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
              } catch (e) { return; }
              const html = document.documentElement;
              html.setAttribute('data-intro', 'hold');
              setTimeout(() => {
                if (html.getAttribute('data-intro') === 'hold') {
                  html.removeAttribute('data-intro');
                }
              }, 5000);
            })();`,
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
