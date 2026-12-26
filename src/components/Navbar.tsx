"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { BrandMark } from "./BrandMark";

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

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-border bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex h-full w-full max-w-[1400px] items-center justify-between gap-6 px-6">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            href={user ? "/dashboard" : "/"}
            className="inline-flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.03em] text-foreground transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-4 w-4 text-foreground" />
            <span>Secret Alley</span>
          </Link>

          {!user && (
            <nav
              aria-label="Primary"
              className="hidden items-center gap-6 md:flex"
            >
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
                  href={`/users/${user.username}`}
                  className="font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  @{user.username}
                </Link>
              )}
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
              <Button asChild variant="ghost" size="pill">
                <Link href="/sign-in">Sign in</Link>
              </Button>
              <Button asChild size="pill">
                <Link href="/sign-up">Create your link</Link>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-secondary md:hidden"
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-border bg-background px-6 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-sm font-medium text-foreground"
                >
                  Inbox
                </Link>
                {user.username && (
                  <Link
                    href={`/users/${user.username}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 font-mono text-[13px] text-muted-foreground"
                  >
                    @{user.username}
                  </Link>
                )}
                <div className="pt-2">
                  <Button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    variant="outline"
                    size="pill"
                    className="w-full"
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
                    className="py-1.5 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-3 flex flex-col gap-2 border-t border-border pt-4">
                  <Button asChild size="pill" className="w-full">
                    <Link href="/sign-up" onClick={() => setMobileOpen(false)}>
                      Create your link
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="pill" className="w-full">
                    <Link href="/sign-in" onClick={() => setMobileOpen(false)}>
                      Sign in
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
