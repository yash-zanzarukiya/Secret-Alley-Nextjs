"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Try it", href: "/#try-it" },
  { label: "Privacy", href: "/#privacy" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = session?.user;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-border bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex h-full w-full max-w-[1400px] items-center justify-between gap-6 px-6">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            href={user ? "/dashboard" : "/"}
            className="inline-flex min-h-10 shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.03em] text-foreground transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-5 w-5 text-foreground" />
            <span>Secret Alley</span>
          </Link>

          {!user && (
            <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-normal text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className={`text-sm transition-colors ${
                  pathname === "/dashboard"
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Inbox
              </Link>
              {user.username && (
                <Link
                  href={`/${user.username}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  @{user.username}
                </Link>
              )}
              <ThemeToggle />
              <Button
                onClick={() => signOut({ callbackUrl: "/" })}
                variant="outline"
                size="pill"
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <ThemeToggle />
              <Button asChild variant="ghost" size="pill">
                <Link href="/sign-in">Sign in</Link>
              </Button>
              <Button asChild size="pill">
                <Link href="/sign-up">Create your link</Link>
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-secondary"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-30 bg-black/45 md:hidden"
          />
          <div className="relative z-40 border-b border-border bg-background px-6 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden">
            <nav aria-label="Mobile" className="flex flex-col">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-12 items-center border-b border-border text-[15px] font-medium text-foreground"
                  >
                    Inbox
                  </Link>
                  {user.username && (
                    <Link
                      href={`/${user.username}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-12 items-center border-b border-border text-[15px] text-muted-foreground"
                    >
                      @{user.username}
                    </Link>
                  )}
                  <div className="pt-5">
                    <Button
                      onClick={() => signOut({ callbackUrl: "/" })}
                      variant="outline"
                      size="pill-lg"
                      className="h-12 w-full text-[15px]"
                    >
                      Sign out
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-12 items-center border-b border-border text-[15px] text-foreground last-of-type:border-b-0"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-5">
                    <Button asChild size="pill-lg" className="h-12 w-full text-[15px]">
                      <Link href="/sign-up" onClick={() => setMobileOpen(false)}>
                        Create your link
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="pill-lg"
                      className="h-12 w-full text-[15px]"
                    >
                      <Link href="/sign-in" onClick={() => setMobileOpen(false)}>
                        Sign in
                      </Link>
                    </Button>
                  </div>
                </>
              )}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
