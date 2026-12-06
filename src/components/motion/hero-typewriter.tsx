"use client";

import { useEffect, useState } from "react";

import { AccentDivider } from "@/components/ui/accent-divider";
import { cn } from "@/lib/cn";

const WELCOME = "Welcome to AKKAWI ARCITECTURE & Contacting";
const LINE_ONE = "THE RIGHT PLACE TO";
const LINE_TWO = "DESIGN YOUR SPACE!";

const CHAR_MS = 42;
const PAUSE_BETWEEN_LINES_MS = 520;

function useTypewriter(
  text: string,
  active: boolean,
  speed = CHAR_MS
): { display: string; done: boolean } {
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplay("");
      setDone(false);
      return;
    }

    setDisplay("");
    setDone(false);
    let index = 0;

    const timer = window.setInterval(() => {
      index += 1;
      setDisplay(text.slice(0, index));
      if (index >= text.length) {
        window.clearInterval(timer);
        setDone(true);
      }
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, active, speed]);

  return { display, done };
}

function TypeCursor({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <span
      className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.06em] animate-pulse bg-white align-middle"
      aria-hidden
    />
  );
}

export function HeroTypewriter() {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  const welcome = useTypewriter(WELCOME, step === 0);
  const lineOne = useTypewriter(LINE_ONE, step === 1);
  const lineTwo = useTypewriter(LINE_TWO, step === 2);

  useEffect(() => {
    if (step === 0 && welcome.done) {
      const t = window.setTimeout(() => setStep(1), PAUSE_BETWEEN_LINES_MS);
      return () => window.clearTimeout(t);
    }
    if (step === 1 && lineOne.done) {
      const t = window.setTimeout(() => setStep(2), PAUSE_BETWEEN_LINES_MS);
      return () => window.clearTimeout(t);
    }
    if (step === 2 && lineTwo.done) {
      const t = window.setTimeout(() => setStep(3), PAUSE_BETWEEN_LINES_MS);
      return () => window.clearTimeout(t);
    }
  }, [step, welcome.done, lineOne.done, lineTwo.done]);

  const showWelcomeCursor = step === 0 && !welcome.done;
  const showLineOneCursor = step === 1 && !lineOne.done;
  const showLineTwoCursor = step === 2 && !lineTwo.done;

  return (
    <div className="container-site relative max-w-5xl py-28 text-center md:py-36 lg:py-40">
      <AccentDivider variant="bar" />

      <p
        className={cn(
          "text-balance mt-12 min-h-[1.5em] font-light tracking-[0.18em] text-white/90 uppercase md:mt-14",
          "text-sm sm:text-base md:text-lg"
        )}
        aria-live="polite"
      >
        {step >= 0 && (
          <>
            {step === 0 ? welcome.display : WELCOME}
            <TypeCursor visible={showWelcomeCursor} />
          </>
        )}
      </p>

      <h1
        className="text-balance mt-8 min-h-[2.2em] text-4xl leading-[1.08] font-black tracking-tight md:mt-10 md:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
        aria-label={`${LINE_ONE} ${LINE_TWO}`}
      >
        <span className="block min-h-[1.1em]">
          {step >= 1 ? (step === 1 ? lineOne.display : LINE_ONE) : "\u00A0"}
          <TypeCursor visible={showLineOneCursor} />
        </span>
        <span className="mt-1 block min-h-[1.1em]">
          {step >= 2 ? (step === 2 ? lineTwo.display : LINE_TWO) : "\u00A0"}
          <TypeCursor visible={showLineTwoCursor} />
        </span>
      </h1>

      <div className="mt-10 md:mt-12">
        <AccentDivider variant="bar" />
      </div>
    </div>
  );
}
