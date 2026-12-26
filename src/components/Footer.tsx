import Link from "next/link";
import { BrandMark } from "./BrandMark";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.03em] text-foreground"
            >
              <BrandMark className="h-5 w-5 text-foreground" />
              <span>Secret Alley</span>
            </Link>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
              Simple, private anonymous messaging for creators, teams, and friends.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-[13px] font-medium text-foreground">Product</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link href="/#features" className="transition-colors hover:text-foreground">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="transition-colors hover:text-foreground">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link href="/#try-it" className="transition-colors hover:text-foreground">
                    Try it
                  </Link>
                </li>
                <li>
                  <Link href="/#privacy" className="transition-colors hover:text-foreground">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-foreground">Account</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link href="/sign-up" className="transition-colors hover:text-foreground">
                    Create your link
                  </Link>
                </li>
                <li>
                  <Link href="/sign-in" className="transition-colors hover:text-foreground">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/forgot-password"
                    className="transition-colors hover:text-foreground"
                  >
                    Reset password
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-foreground">Author</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link
                    href="https://github.com/yash-zanzarukiya"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    GitHub ↗
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://x.com/y_zanzarukiya"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    X ↗
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.linkedin.com/in/yash-zanzarukiya"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    LinkedIn ↗
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Secret Alley.</p>
          <p>
            Made by <span className="text-foreground">@yash_zanzarukiya</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
