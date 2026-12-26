"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight } from "lucide-react";
import initialMessages from "@/message.json";
import { Button } from "@/components/ui/button";
import SecretBubble from "@/components/SecretBubble";

const SAMPLE_NOTES = initialMessages.slice(0, 3);

function sanitizeHandle(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 20);
}

export default function HeroSection() {
  const router = useRouter();
  const [handle, setHandle] = useState("");
  const [bubbleSize, setBubbleSize] = useState(132);
  const host = useSyncExternalStore(
    () => () => {},
    () => window.location.host,
    () => "secretalley.app"
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setBubbleSize(mq.matches ? 104 : 132);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeHandle(handle);
    if (cleaned.length >= 2) {
      router.push(`/sign-up?username=${encodeURIComponent(cleaned)}`);
      return;
    }
    router.push("/sign-up");
  };

  return (
    <section className="relative overflow-x-clip border-b border-border bg-background">
      {/* Subtle square architectural backdrop fading cleanly from center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1400px]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          backgroundPosition: "top center",
          opacity: 0.45,
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 62% at 50% 24%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.22) 58%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 68% 62% at 50% 24%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.22) 58%, transparent 100%)",
        }}
      />

      {/* Full-width stage so the mascot has room to chase across the hero */}
      <div className="relative mx-auto w-full max-w-[1400px] pt-3 sm:pt-5 lg:pt-8">
        <SecretBubble
          size={bubbleSize}
          dark="auto"
          motion="full"
          privacySelector="[data-secret]"
        />
      </div>

      {/* Centered statement */}
      <div className="relative -mt-4 mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 pb-10 text-center sm:-mt-5 sm:pb-14 lg:pb-16">
        <h1 className="max-w-[15ch] text-[40px] leading-[0.98] font-[450] tracking-[-0.06em] text-balance text-foreground sm:text-[60px] lg:text-[72px]">
          Hear what people really think.
        </h1>

        <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.55] text-balance text-muted-foreground sm:text-[18px]">
          Share one private link for honest, anonymous messages. No account needed to send. Pause
          or delete notes anytime.
        </p>

        {/* Centered handle claim bar: compact secretalley.app/ prefix fits cleanly even on 360px phones */}
        <form onSubmit={handleSubmit} className="mt-7 w-full max-w-[460px] sm:mt-8">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:border sm:border-border-strong sm:bg-background sm:p-1.5 sm:pl-5 sm:transition-colors sm:focus-within:border-foreground sm:focus-within:ring-2 sm:focus-within:ring-ring/15">
            <div className="flex h-12 min-w-0 flex-1 items-center rounded-full border border-border-strong bg-background px-4 focus-within:border-foreground focus-within:ring-2 focus-within:ring-ring/15 sm:h-10 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:focus-within:ring-0">
              <label
                htmlFor="hero-handle-input"
                className="shrink-0 text-[15px] text-muted-foreground select-none sm:text-[14px]"
              >
                {host}/
              </label>
              <input
                id="hero-handle-input"
                type="text"
                data-secret
                value={handle}
                onChange={(e) => setHandle(sanitizeHandle(e.target.value))}
                placeholder="yourname"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Choose your username for your Secret Alley link"
                className="min-w-0 flex-1 bg-transparent text-base font-medium text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground/60 sm:text-sm"
              />
            </div>

            <Button
              type="submit"
              size="pill-lg"
              className="h-12 w-full shrink-0 text-[15px] sm:h-10 sm:w-auto sm:text-sm"
            >
              Create your link
              <ArrowRight className="size-3.5" />
            </Button>
          </div>
        </form>

        {/* Quiet secondary navigation */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[14px] text-muted-foreground sm:text-[13px]">
          <span className="inline-flex min-h-9 items-center">
            Already have a link?{" "}
            <Link
              href="/sign-in"
              className="ml-1 font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Sign in
            </Link>
          </span>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <Link
            href="#try-it"
            className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-foreground"
          >
            Try it live
            <ArrowDown className="size-3" />
          </Link>
        </div>
      </div>

      {/* Grounded full-width ruled strip of real anonymous note examples */}
      <div className="relative border-t border-border bg-surface-secondary/50">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {SAMPLE_NOTES.map((note) => (
            <div key={note.title} className="px-6 py-5 md:py-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[12px] font-medium text-muted-foreground">
                  {note.title}
                </span>
                <span className="text-[12px] text-muted-foreground tabular-nums">
                  {note.received}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-foreground md:mt-2.5 md:text-[14px]">
                <span aria-hidden="true" className="text-muted-foreground md:-ms-[0.38em]">
                  “
                </span>
                {note.content}
                <span aria-hidden="true" className="text-muted-foreground">
                  ”
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
