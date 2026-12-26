import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";

interface AuthShellProps {
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="h-16 border-b border-border">
        <div className="mx-auto flex h-full w-full max-w-[1400px] items-center justify-between px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.03em] text-foreground transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-5 w-5 text-foreground" />
            <span>Secret Alley</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main
        id="main"
        className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-start px-6 pt-10 pb-12 sm:justify-center sm:py-12"
      >
        <div className="mb-8">
          <h1 className="text-[28px] leading-tight font-[450] tracking-[-0.04em] text-foreground sm:text-[32px]">
            {title}
          </h1>
          <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</div>
        </div>

        <div className="space-y-6">{children}</div>

        {footer && (
          <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
            {footer}
          </div>
        )}
      </main>
    </div>
  );
}
