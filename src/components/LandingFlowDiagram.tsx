const MOBILE_STEPS = [
  {
    title: "Opens your link",
    detail: "No account needed",
    connector: "Writes",
  },
  {
    title: "Writes a short note",
    detail: "No name attached",
    connector: "Sends",
  },
  {
    title: "Is your inbox open?",
    detail: "You control this switch",
    highlight: true,
    connector: "When open",
  },
  {
    title: "Lands in your inbox",
    detail: "Only you can read it",
  },
];

export default function LandingFlowDiagram() {
  return (
    <figure className="mt-10 rounded-lg border border-border bg-surface-secondary p-4 md:mt-12 md:p-6">
      <div className="mb-5">
        <p className="text-[14px] font-medium text-foreground">How a message stays private</p>
        <p className="text-[13px] text-muted-foreground">
          From someone&apos;s screen to your inbox
        </p>
      </div>

      {/* Native vertical flow for mobile — zero horizontal scrolling */}
      <div className="flex flex-col md:hidden">
        {MOBILE_STEPS.map((node, index) => (
          <div key={node.title} className="flex flex-col items-stretch">
            <div
              className={`rounded-md border bg-background px-4 py-3 ${
                node.highlight ? "border-foreground" : "border-border-strong"
              }`}
            >
              <p className="text-[14px] font-medium text-foreground">{node.title}</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{node.detail}</p>
            </div>

            {node.connector && (
              <div className="flex items-center gap-3 pl-5" aria-hidden="true">
                <div className="flex flex-col items-center">
                  <div className="h-4 w-px bg-border-strong" />
                  <div className="h-0 w-0 border-x-[4px] border-t-[5px] border-x-transparent border-t-border-strong" />
                </div>
                <span className="text-[12px] text-muted-foreground">{node.connector}</span>
              </div>
            )}

            {index === 2 && (
              <div className="mb-1 ml-5 border-l border-dashed border-border-strong pl-4 py-2">
                <p className="text-[12px] text-muted-foreground">
                  When paused: <span className="text-foreground">Not delivered right now</span>
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Horizontal SVG flow for tablet & desktop */}
      <div
        className="hidden w-full overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-ring md:block"
        tabIndex={0}
        aria-label="Diagram showing how an anonymous message reaches your inbox"
      >
        <svg
          viewBox="0 0 980 232"
          className="h-auto w-full text-foreground"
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

          <line x1="196" y1="84" x2="244" y2="84" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="244,79.5 252,84 244,88.5" fill="currentColor" />

          <line x1="444" y1="84" x2="492" y2="84" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="492,79.5 500,84 492,88.5" fill="currentColor" />

          <line x1="692" y1="84" x2="740" y2="84" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="740,79.5 748,84 740,88.5" fill="currentColor" />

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

      <figcaption className="mx-auto mt-5 max-w-[640px] text-center text-[13px] leading-relaxed text-muted-foreground md:mt-4 md:text-sm">
        Only the note and the time it arrived are kept. Names, emails, and login details are never
        attached to anonymous messages.
      </figcaption>
    </figure>
  );
}
