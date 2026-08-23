"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { NetworkCanvas } from "@/components/network-canvas";

function useTypewriter(words: string[], enabled: boolean) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!enabled) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timerId = 0;

    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timerId = window.setTimeout(tick, 1800);
        } else {
          timerId = window.setTimeout(tick, 75);
        }
      } else {
        charIndex -= 1;
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timerId = window.setTimeout(tick, 350);
        } else {
          timerId = window.setTimeout(tick, 35);
        }
      }
    };

    timerId = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timerId);
  }, [words, enabled]);

  return enabled ? text : words[0];
}

export function Hero() {
  const roles = profile.targetRoles;
  const [motionAllowed, setMotionAllowed] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotionAllowed(!query.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setMotionAllowed(!event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const typedRole = useTypewriter(roles, motionAllowed);

  return (
    <section id="home" className="relative overflow-hidden">
      <NetworkCanvas className="absolute inset-0 -z-10 h-full w-full opacity-70 dark:opacity-80" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-sm text-signal sm:text-base">
          <span className="sr-only">{roles[0]}</span>
          <span aria-hidden="true">
            {"> "}
            {typedRole}
            <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-signal motion-reduce:hidden" />
          </span>
        </p>
        <h1 className="mt-4 break-words text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {profile.summary}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="/resume.pdf"
            download="Rigel-Kent-Mampusti-Resume.pdf"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-signal px-6 text-sm font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-line px-6 text-sm font-semibold text-ink transition-colors hover:border-signal hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
