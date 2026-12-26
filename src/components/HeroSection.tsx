"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight } from "lucide-react";
import initialMessages from "@/message.json";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";

const SAMPLE_NOTES = initialMessages.slice(0, 3);

function sanitizeHandle(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 20);
}

export default function HeroSection() {
  const router = useRouter();
  const [handle, setHandle] = useState("");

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

      {/* Centered statement */}
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 pt-16 pb-14 text-center sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
        <BrandMark className="mb-7 h-10 w-10 text-foreground sm:h-11 sm:w-11" />

        <h1 className="max-w-[15ch] text-[44px] leading-[0.97] font-[450] tracking-[-0.06em] text-balance text-foreground sm:text-[64px] lg:text-[76px]">
          Hear what people really think.
        </h1>

        <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.55] text-balance text-muted-foreground sm:text-[19px]">
          Share one private link for honest, anonymous messages. No account needed to send. Pause
          or delete notes anytime.
        </p>

        {/* Centered handle claim bar */}
        <form onSubmit={handleSubmit} className="mt-9 w-full max-w-[500px]">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:border sm:border-border-strong sm:bg-background sm:p-1.5 sm:pl-5 sm:transition-colors sm:focus-within:border-foreground sm:focus-within:ring-2 sm:focus-within:ring-ring/15">
            <div className="flex h-11 min-w-0 flex-1 items-center justify-center rounded-full border border-border-strong bg-background px-4 focus-within:border-foreground focus-within:ring-2 focus-within:ring-ring/15 sm:h-10 sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:focus-within:ring-0">
              <label
                htmlFor="hero-handle-input"
                className="shrink-0 text-[14px] text-muted-foreground select-none"
              >
                secretalley.app/users/
              </label>
              <input
                id="hero-handle-input"
                type="text"
                value={handle}
                onChange={(e) => setHandle(sanitizeHandle(e.target.value))}
                placeholder="yourname"
                autoComplete="off"
                spellCheck={false}
                aria-label="Choose your username for your Secret Alley link"
                className="min-w-0 flex-1 bg-transparent text-[14px] font-medium text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground/60"
              />
            </div>

            <Button
              type="submit"
              size="pill-lg"
              className="h-11 w-full shrink-0 sm:h-10 sm:w-auto"
            >
              Create your link
              <ArrowRight className="size-3.5" />
            </Button>
          </div>
        </form>

        {/* Quiet secondary navigation */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-muted-foreground">
          <span>
            Already have a link?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Sign in
            </Link>
          </span>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <Link
            href="#try-it"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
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
            <div key={note.title} className="px-6 py-6 md:py-7">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[12px] font-medium text-muted-foreground">
                  {note.title}
                </span>
                <span className="text-[12px] text-muted-foreground tabular-nums">
                  {note.received}
                </span>
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-foreground">
                <span aria-hidden="true" className="-ms-[0.38em] text-muted-foreground">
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
