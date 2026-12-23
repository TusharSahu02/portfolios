"use client";

import {
  EXPERIENCE,
  METRICS,
  PROFILE,
  PROJECTS,
  STACK_CATEGORIES,
} from "@/lib/data";
import { useCallback, useEffect, useRef, useState } from "react";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  actions?: Array<{ label: string; href: string; external?: boolean }>;
}

const QUICK_QUESTIONS = [
  "Is he open to roles?",
  "Who is Tushar?",
  "What has he built?",
  "How do I contact him?",
];

function answerQuestion(raw: string): {
  text: string;
  actions?: Array<{ label: string; href: string; external?: boolean }>;
} {
  const q = raw.toLowerCase();

  if (
    q.includes("open") ||
    q.includes("role") ||
    q.includes("hire") ||
    q.includes("job") ||
    q.includes("work")
  ) {
    return {
      text: `Yes! ${PROFILE.name} is open to AI & full-stack engineering roles. He's based in ${PROFILE.location} and brings 2.5 YOE building multi-agent workflows, MCP tool servers (50+ flows), and scalable cloud backends across AWS and Azure. Email is the fastest way to reach him.`,
      actions: [
        { label: "Email Tushar", href: `mailto:${PROFILE.email}` },
        { label: "LinkedIn", href: PROFILE.linkedin, external: true },
      ],
    };
  }

  if (
    q.includes("who") ||
    q.includes("about") ||
    q.includes("tushar") ||
    q.includes("bio")
  ) {
    return {
      text: `${PROFILE.name} is an ${PROFILE.role} in ${PROFILE.location}. He currently works at ${EXPERIENCE[0].company} and previously shipped production AI agents, a B2B LMS, and multi-tenant auth at ${EXPERIENCE[1].company}.`,
      actions: [
        { label: "See Experience", href: "#experience" },
        { label: "GitHub", href: PROFILE.github, external: true },
      ],
    };
  }

  if (
    q.includes("built") ||
    q.includes("project") ||
    q.includes("ship") ||
    q.includes("portfolio")
  ) {
    const names = PROJECTS.slice(0, 4)
      .map((p) => p.title)
      .join(", ");
    return {
      text: `He has shipped ${PROJECTS.length} live builds including ${names}, plus ${METRICS[1].value} MCP workflows and ${METRICS[2].value} multi-agent systems in production.`,
      actions: [
        { label: "View Projects", href: "#projects" },
        { label: "GitHub", href: PROFILE.github, external: true },
      ],
    };
  }

  if (
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("skill") ||
    q.includes("mcp")
  ) {
    const ai = STACK_CATEGORIES[0].items.slice(0, 5).join(", ");
    const fe = STACK_CATEGORIES[1].items.slice(0, 4).join(", ");
    return {
      text: `Core AI & agentic stack: ${ai}. Frontend & backend: ${fe}, Node.js, FastAPI, PostgreSQL, Redis, AWS, and Azure.`,
      actions: [{ label: "View Full Stack", href: "#stack" }],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("linkedin") ||
    q.includes("twitter") ||
    q.includes("x")
  ) {
    return {
      text: `You can reach ${PROFILE.name} directly at ${PROFILE.email}, or connect on LinkedIn, GitHub, and X.`,
      actions: [
        { label: "Email Tushar", href: `mailto:${PROFILE.email}` },
        { label: "LinkedIn", href: PROFILE.linkedin, external: true },
        { label: "X / Twitter", href: PROFILE.x, external: true },
      ],
    };
  }

  return {
    text: `I'm Tushar's mini assistant! Try asking whether he's open to roles, what he's built, his tech stack, or how to contact him.`,
    actions: [{ label: "Email Tushar", href: `mailto:${PROFILE.email}` }],
  };
}

function BuddySvg({ mood }: { mood: "idle" | "happy" | "air" | "drag" }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className="h-full w-full select-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      {/* Ears */}
      <circle cx="22" cy="22" r="10" fill="#1a1a1d" />
      <circle cx="58" cy="22" r="10" fill="#1a1a1d" />
      <circle cx="22" cy="22" r="5" fill="#f7c8d0" />
      <circle cx="58" cy="22" r="5" fill="#f7c8d0" />
      {/* Body */}
      <ellipse cx="40" cy="59" rx="19" ry="15" fill="#fafafa" />
      {/* Feet */}
      <ellipse
        cx="30"
        cy="71"
        rx="7"
        ry="4.5"
        fill="#ffffff"
        stroke="#d4d4d8"
        strokeWidth="1"
      />
      <ellipse
        cx="50"
        cy="71"
        rx="7"
        ry="4.5"
        fill="#ffffff"
        stroke="#d4d4d8"
        strokeWidth="1"
      />
      {/* Head */}
      <ellipse cx="40" cy="39" rx="25" ry="21" fill="#ffffff" />
      {/* Blush */}
      <ellipse
        cx="23"
        cy="45"
        rx="5.5"
        ry="3.2"
        fill="#ff9eb5"
        opacity="0.65"
      />
      <ellipse
        cx="57"
        cy="45"
        rx="5.5"
        ry="3.2"
        fill="#ff9eb5"
        opacity="0.65"
      />
      {/* Eyes based on mood */}
      {mood === "happy" ? (
        <>
          <path
            d="M27 39c2-3 5-3 7 0"
            fill="none"
            stroke="#18181b"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M46 39c2-3 5-3 7 0"
            fill="none"
            stroke="#18181b"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </>
      ) : mood === "drag" ? (
        <>
          <path
            d="M26 35l6 4-6 4"
            fill="none"
            stroke="#18181b"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M54 35l-6 4 6 4"
            fill="none"
            stroke="#18181b"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : mood === "air" ? (
        <>
          <circle cx="30" cy="38" r="3.6" fill="#18181b" />
          <circle cx="50" cy="38" r="3.6" fill="#18181b" />
          <circle cx="31.2" cy="36.8" r="1.2" fill="#ffffff" />
          <circle cx="51.2" cy="36.8" r="1.2" fill="#ffffff" />
        </>
      ) : (
        <>
          <circle cx="30" cy="39" r="3.2" fill="#18181b" />
          <circle cx="50" cy="39" r="3.2" fill="#18181b" />
          <circle cx="31" cy="38" r="1" fill="#ffffff" />
          <circle cx="51" cy="38" r="1" fill="#ffffff" />
        </>
      )}
      {/* Nose & mouth */}
      <ellipse cx="40" cy="43.5" rx="2.6" ry="1.8" fill="#18181b" />
      {mood === "air" || mood === "drag" ? (
        <ellipse cx="40" cy="49" rx="3" ry="3.6" fill="#18181b" />
      ) : (
        <path
          d="M36 47.5c1.5 2 2.5 2 4 0 1.5 2 2.5 2 4 0"
          fill="none"
          stroke="#18181b"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {/* Little arms */}
      <ellipse
        cx="22"
        cy={mood === "air" ? 50 : 57}
        rx="5"
        ry="7"
        transform={`rotate(${mood === "air" ? -35 : 20} 22 57)`}
        fill="#ffffff"
        stroke="#d4d4d8"
        strokeWidth="1"
      />
      <ellipse
        cx="58"
        cy={mood === "air" ? 50 : 57}
        rx="5"
        ry="7"
        transform={`rotate(${mood === "air" ? 35 : -20} 58 57)`}
        fill="#ffffff"
        stroke="#d4d4d8"
        strokeWidth="1"
      />
    </svg>
  );
}

const SIZE = 68;
const MARGIN = 20;
const GRAVITY = 0.55;
const BOUNCE = 0.58;
const FRICTION = 0.985;

export function MascotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [mood, setMood] = useState<"idle" | "happy" | "air" | "drag">("idle");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: `Hey! I'm Buddy. Ask me anything about ${PROFILE.name}—or drag and throw me around the screen.`,
    },
  ]);

  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ vx: 0, vy: 0 });
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const pointerOffsetRef = useRef({ dx: 0, dy: 0 });
  const lastPointerRef = useRef({ x: 0, y: 0, t: 0 });
  const lastScrollYRef = useRef(0);
  const mascotRef = useRef<HTMLButtonElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const applyTransform = useCallback(() => {
    const el = mascotRef.current;
    if (!el) return;
    const { x, y } = posRef.current;
    const tilt = draggingRef.current
      ? Math.max(-18, Math.min(18, velRef.current.vx * 1.1))
      : Math.max(-12, Math.min(12, velRef.current.vx * 0.6));
    el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
  }, []);

  // Initialize position at bottom-right & run physics loop
  useEffect(() => {
    posRef.current = {
      x: window.innerWidth - SIZE - MARGIN,
      y: window.innerHeight - SIZE - MARGIN,
    };
    lastScrollYRef.current = window.scrollY;
    setReady(true);

    let rafId = 0;

    const tick = () => {
      if (!draggingRef.current) {
        const p = posRef.current;
        const v = velRef.current;
        const maxX = window.innerWidth - SIZE - MARGIN;
        const maxY = window.innerHeight - SIZE - MARGIN;
        const minX = MARGIN;
        const minY = MARGIN;

        v.vy += GRAVITY;
        v.vx *= FRICTION;
        p.x += v.vx;
        p.y += v.vy;

        // Horizontal walls
        if (p.x < minX) {
          p.x = minX;
          v.vx = -v.vx * BOUNCE;
        } else if (p.x > maxX) {
          p.x = maxX;
          v.vx = -v.vx * BOUNCE;
        }

        // Ceiling
        if (p.y < minY) {
          p.y = minY;
          v.vy = -v.vy * BOUNCE;
        }

        // Floor
        if (p.y >= maxY) {
          p.y = maxY;
          if (Math.abs(v.vy) > 1.8) {
            v.vy = -v.vy * BOUNCE;
          } else {
            v.vy = 0;
          }
          v.vx *= 0.86;
          if (Math.abs(v.vx) < 0.08) v.vx = 0;
        }

        const inAir = p.y < maxY - 2 && Math.abs(v.vy) > 1.2;
        setMood((prev) => {
          if (prev === "happy") return prev;
          return inAir ? "air" : "idle";
        });
      }

      applyTransform();
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollYRef.current);
      lastScrollYRef.current = window.scrollY;
      const maxY = window.innerHeight - SIZE - MARGIN;
      if (!draggingRef.current && dy > 12 && posRef.current.y >= maxY - 4) {
        velRef.current.vy = -Math.min(11, 5 + dy * 0.08);
        setMood("air");
      }
    };

    const onResize = () => {
      const maxX = window.innerWidth - SIZE - MARGIN;
      const maxY = window.innerHeight - SIZE - MARGIN;
      posRef.current.x = Math.min(posRef.current.x, maxX);
      posRef.current.y = Math.min(posRef.current.y, maxY);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [applyTransform]);

  useEffect(() => {
    if (open && messages.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, open]);

  const sendQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = answerQuestion(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: trimmed },
      {
        id: `b-${Date.now() + 1}`,
        role: "bot",
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    setInput("");
    setMood("happy");
    window.setTimeout(() => setMood("idle"), 1400);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    movedRef.current = false;
    velRef.current = { vx: 0, vy: 0 };
    pointerOffsetRef.current = {
      dx: e.clientX - posRef.current.x,
      dy: e.clientY - posRef.current.y,
    };
    lastPointerRef.current = {
      x: e.clientX,
      y: e.clientY,
      t: performance.now(),
    };
    setMood("drag");
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastPointerRef.current.t);
    const nx = e.clientX - pointerOffsetRef.current.dx;
    const ny = e.clientY - pointerOffsetRef.current.dy;

    if (
      Math.abs(e.clientX - lastPointerRef.current.x) > 3 ||
      Math.abs(e.clientY - lastPointerRef.current.y) > 3
    ) {
      movedRef.current = true;
    }

    velRef.current = {
      vx: ((e.clientX - lastPointerRef.current.x) / dt) * 16,
      vy: ((e.clientY - lastPointerRef.current.y) / dt) * 16,
    };
    posRef.current = { x: nx, y: ny };
    lastPointerRef.current = { x: e.clientX, y: e.clientY, t: now };
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;

    if (!movedRef.current) {
      // Treated as a click -> toggle chat & do a happy little hop
      setOpen((prev) => !prev);
      velRef.current.vy = -7;
      setMood("happy");
      window.setTimeout(() => setMood("idle"), 1100);
    } else {
      // Clamp throw velocity slightly so it stays playful
      velRef.current.vx = Math.max(-28, Math.min(28, velRef.current.vx));
      velRef.current.vy = Math.max(-28, Math.min(28, velRef.current.vy));
      setMood("air");
    }
  };

  if (!ready) return null;

  return (
    <>
      {/* Chat panel */}
      {open && (
        <dialog
          open
          aria-label={`Ask about ${PROFILE.name}`}
          className="bubu-panel fixed bottom-24 left-auto right-4 z-[70] m-0 flex w-[min(340px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] sm:right-6"
        >
          <div className="flex items-center justify-between border-b border-dashed border-line px-4 py-3">
            <div>
              <p className="text-[14px] font-semibold text-fg">Buddy</p>
              <p className="text-[11.5px] text-muted">
                Ask me about {PROFILE.name.split(" ")[0]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid h-7 w-7 place-items-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-fg"
            >
              ✕
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto px-4 py-3 text-[13px] leading-relaxed">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === "user"
                    ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-3.5 py-2 text-white"
                    : "w-fit max-w-[92%] rounded-2xl rounded-bl-sm bg-raised px-3.5 py-2.5 text-fg"
                }
              >
                <p>{msg.text}</p>
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.actions.map((action) => (
                      <a
                        key={action.label}
                        href={action.href}
                        {...(action.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[11.5px] font-medium text-fg underline underline-offset-2 transition-colors hover:border-accent hover:text-accent"
                      >
                        {action.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Quick chips */}
          <div className="flex flex-wrap gap-1.5 px-4 pb-2.5">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="rounded-lg border border-line bg-bg px-2.5 py-1 text-[11.5px] text-muted transition-colors hover:border-accent/60 hover:text-fg"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-line bg-bg/50 px-3 py-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question"
              className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] text-fg placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-fg px-3 py-1.5 text-[12.5px] font-medium text-bg transition-colors hover:bg-accent hover:text-white"
            >
              Ask
            </button>
          </form>
        </dialog>
      )}

      {/* Draggable & throwable mascot */}
      <button
        type="button"
        ref={mascotRef as React.RefObject<HTMLButtonElement>}
        onPointerDown={
          handlePointerDown as React.PointerEventHandler<HTMLButtonElement>
        }
        onPointerMove={
          handlePointerMove as React.PointerEventHandler<HTMLButtonElement>
        }
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Open Buddy chat or drag to throw"
        className="fixed left-0 top-0 z-[75] h-[68px] w-[68px] cursor-grab touch-none select-none border-0 bg-transparent p-0 active:cursor-grabbing"
        style={{ willChange: "transform" }}
      >
        <BuddySvg mood={mood} />
      </button>
    </>
  );
}
