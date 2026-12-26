import Link from "next/link";
import { BrandMark } from "./BrandMark";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-6 pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] md:py-16">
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
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground md:space-y-2.5">
                <li>
                  <Link
                    href="/#features"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#how-it-works"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#try-it"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    Try it
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#privacy"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-foreground">Account</h3>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground md:space-y-2.5">
                <li>
                  <Link
                    href="/sign-up"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    Create your link
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sign-in"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/forgot-password"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    Reset password
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-foreground">Author</h3>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground md:space-y-2.5">
                <li>
                  <Link
                    href="https://github.com/yash-zanzarukiya"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    GitHub ↗
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://x.com/y_zanzarukiya"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
                  >
                    X ↗
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.linkedin.com/in/yash-zanzarukiya"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-9 items-center transition-colors hover:text-foreground md:min-h-0"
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
            Made by{" "}
            <Link
              href="https://x.com/y_zanzarukiya"
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline-offset-4 transition-opacity hover:underline hover:opacity-80"
            >
              @y_zanzarukiya
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
