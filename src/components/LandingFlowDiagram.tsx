export default function LandingFlowDiagram() {
  return (
    <figure className="mt-12 rounded-lg border border-border bg-surface-secondary p-4 md:p-6">
      <div className="mb-5">
        <p className="text-[14px] font-medium text-foreground">How a message stays private</p>
        <p className="text-[13px] text-muted-foreground">From someone&apos;s screen to your inbox</p>
      </div>

      <div
        className="w-full overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-ring"
        tabIndex={0}
        aria-label="Diagram showing how an anonymous message reaches your inbox"
      >
        <svg
          viewBox="0 0 980 232"
          className="h-auto w-full min-w-[740px] text-foreground"
          role="img"
          aria-labelledby="sa-flow-title sa-flow-desc"
        >
          <title id="sa-flow-title">How a message stays private</title>
          <desc id="sa-flow-desc">
            Someone opens your link with no account needed, writes a short note with no name
            attached, and sends it. Secret Alley checks if your inbox is open. If open, the note
            goes straight to your private inbox where only you can read it. If paused, the note is
            not delivered.
          </desc>

          {/* Horizontal primary connectors (ending cleanly at arrowhead bases) */}
          <line x1="196" y1="84" x2="244" y2="84" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="244,79.5 252,84 244,88.5" fill="currentColor" />

          <line x1="444" y1="84" x2="492" y2="84" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="492,79.5 500,84 492,88.5" fill="currentColor" />

          <line x1="692" y1="84" x2="740" y2="84" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="740,79.5 748,84 740,88.5" fill="currentColor" />

          {/* Secondary vertical branch: paused inbox */}
          <line
            x1="596"
            y1="114"
            x2="596"
            y2="162"
            stroke="var(--muted-foreground)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <polygon points="592.5,162 596,169 599.5,162" fill="var(--muted-foreground)" />

          {/* Connector labels */}
          <text
            x="224"
            y="71"
            textAnchor="middle"
            className="fill-muted-foreground text-[11px] font-medium"
          >
            Writes
          </text>
          <text
            x="472"
            y="71"
            textAnchor="middle"
            className="fill-muted-foreground text-[11px] font-medium"
          >
            Sends
          </text>
          <text
            x="720"
            y="71"
            textAnchor="middle"
            className="fill-muted-foreground text-[11px] font-medium"
          >
            Open
          </text>
          <text
            x="608"
            y="144"
            textAnchor="start"
            className="fill-muted-foreground text-[11px] font-medium"
          >
            Paused
          </text>

          {/* Node 1: Visitor */}
          <rect
            x="16"
            y="54"
            width="180"
            height="60"
            fill="var(--background)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="106"
            y="79"
            textAnchor="middle"
            className="fill-foreground text-[13px] font-medium"
          >
            Opens your link
          </text>
          <text
            x="106"
            y="98"
            textAnchor="middle"
            className="fill-muted-foreground text-[12px]"
          >
            No account needed
          </text>

          {/* Node 2: Note */}
          <rect
            x="252"
            y="54"
            width="192"
            height="60"
            fill="var(--background)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="348"
            y="79"
            textAnchor="middle"
            className="fill-foreground text-[13px] font-medium"
          >
            Writes a short note
          </text>
          <text
            x="348"
            y="98"
            textAnchor="middle"
            className="fill-muted-foreground text-[12px]"
          >
            No name attached
          </text>

          {/* Node 3: Inbox Switch */}
          <rect
            x="500"
            y="54"
            width="192"
            height="60"
            fill="var(--background)"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <text
            x="596"
            y="79"
            textAnchor="middle"
            className="fill-foreground text-[13px] font-medium"
          >
            Is your inbox open?
          </text>
          <text
            x="596"
            y="98"
            textAnchor="middle"
            className="fill-muted-foreground text-[12px]"
          >
            You control this switch
          </text>

          {/* Node 4: Owner Inbox */}
          <rect
            x="748"
            y="54"
            width="216"
            height="60"
            fill="var(--background)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="856"
            y="79"
            textAnchor="middle"
            className="fill-foreground text-[13px] font-medium"
          >
            Lands in your inbox
          </text>
          <text
            x="856"
            y="98"
            textAnchor="middle"
            className="fill-muted-foreground text-[12px]"
          >
            Only you can read it
          </text>

          {/* Node 5: Paused */}
          <rect
            x="500"
            y="169"
            width="192"
            height="46"
            fill="var(--background)"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text
            x="596"
            y="196"
            textAnchor="middle"
            className="fill-muted-foreground text-[12px]"
          >
            Not delivered right now
          </text>
        </svg>
      </div>

      <p className="mt-2 text-center text-[12px] text-muted-foreground sm:hidden">
        Scroll sideways to view the full picture.
      </p>

      <figcaption className="mx-auto mt-4 max-w-[640px] text-center text-sm leading-relaxed text-muted-foreground">
        Only the note and the time it arrived are kept. Names, emails, and login details are never
        attached to anonymous messages.
      </figcaption>
    </figure>
  );
}
