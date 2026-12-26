import Link from "next/link";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import LandingFlowDiagram from "@/components/LandingFlowDiagram";
import {
  HeroRouteProof,
  LandingInteractivePreview,
} from "@/components/LandingInteractivePreview";

const STEPS = [
  {
    step: "1",
    title: "Pick a username",
    body: "Choose a short name using letters, numbers, or underscores and confirm your email with a quick code.",
  },
  {
    step: "2",
    title: "Share your link",
    body: "Copy your personal link and drop it in your bio, group chat, newsletter, or team channel.",
  },
  {
    step: "3",
    title: "Receive anonymous notes",
    body: "Friends, followers, or teammates write short notes from their phone or computer, or tap a starter question.",
  },
  {
    step: "4",
    title: "Read and manage privately",
    body: "Check incoming messages in one calm inbox, pause new notes anytime, or delete the ones you are done with.",
  },
];

const PRIVACY_ROWS = [
  {
    topic: "Who sent a note",
    detail: "Visitors never sign in or enter a name, email, or profile link.",
    summary: "Never asked",
  },
  {
    topic: "What gets saved",
    detail: "Each message stores only the text you receive and the time it arrived.",
    summary: "Note and time only",
  },
  {
    topic: "Who can read your inbox",
    detail: "Only you can view your messages after signing in to your account.",
    summary: "Private to you",
  },
  {
    topic: "Pausing new messages",
    detail: "Switch messages off anytime and new submissions stop right away.",
    summary: "On or off anytime",
  },
  {
    topic: "Message length",
    detail: "Notes stay brief and easy to read so feedback stays focused.",
    summary: "5 to 300 characters",
  },
  {
    topic: "Account recovery",
    detail: "New accounts and password resets confirm your email with a one-time code.",
    summary: "Valid for 10 minutes",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Opening Hero */}
      <section className="relative border-b border-border">
        <div
          aria-hidden="true"
          className="sa-hero-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px] opacity-55"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.18) 65%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.18) 65%, transparent 100%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-[1400px] px-6 py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <h1 className="max-w-[14ch] text-[40px] leading-none font-[450] tracking-[-0.06em] text-foreground sm:text-[56px] lg:text-[64px]">
                Anonymous feedback you control.
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-[18px] leading-[1.55] text-muted-foreground lg:text-[20px]">
                Share one link and receive honest messages without anyone needing an account.
                Pause new notes or delete messages anytime from your private inbox.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="pill-lg">
                  <Link href="/sign-up">Create your link</Link>
                </Button>
                <Button asChild variant="outline" size="pill-lg">
                  <Link href="/sign-in">Sign in</Link>
                </Button>
              </div>
            </div>
          </div>

          <HeroRouteProof />
        </div>
      </section>

      {/* Features Ruled Grid */}
      <section id="features" className="scroll-mt-16 border-b border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:py-24 lg:py-28">
          <div className="max-w-[54rem]">
            <h2 className="text-[32px] leading-[1.1] font-[450] tracking-[-0.04em] text-balance text-foreground md:text-[48px] md:tracking-[-0.06em]">
              Private for senders. Simple for you.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-[18px]">
              Share your link anywhere so people can speak openly, while you decide when your
              inbox is open and which notes stay in it.
            </p>
          </div>

          <div className="mt-12 border-y border-border">
            {/* Row 1: Asymmetric split giving primary benefit more width */}
            <div className="grid grid-cols-1 divide-y divide-border border-b border-border md:grid-cols-12 md:divide-x md:divide-y-0">
              <div className="py-8 md:col-span-7 md:py-10 md:pr-10">
                <h3 className="text-[20px] leading-snug font-medium tracking-[-0.02em] text-foreground md:text-[24px] md:tracking-[-0.04em]">
                  No sign-up needed to send a note
                </h3>
                <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted-foreground">
                  Anyone with your link can write right away. They are never asked to create an
                  account, leave a name, or share an email address.
                </p>
              </div>

              <div className="py-8 md:col-span-5 md:py-10 md:pl-10">
                <h3 className="text-[20px] leading-snug font-medium tracking-[-0.02em] text-foreground md:text-[24px] md:tracking-[-0.04em]">
                  Pause messages anytime
                </h3>
                <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-muted-foreground">
                  Flip one switch in your inbox whenever you want a break. While paused, new notes
                  stop coming through until you turn it back on.
                </p>
              </div>
            </div>

            {/* Row 2: Three true peers separated by hairlines */}
            <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="py-8 md:py-10 md:pr-8">
                <h3 className="text-[18px] leading-snug font-medium tracking-[-0.02em] text-foreground">
                  Helpful conversation starters
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  When visitors are unsure what to say, they can tap a suggested question to get
                  a thoughtful message started quickly.
                </p>
              </div>

              <div className="py-8 md:px-8 md:py-10">
                <h3 className="text-[18px] leading-snug font-medium tracking-[-0.02em] text-foreground">
                  Delete notes for good
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  Keep your inbox tidy by removing any message you no longer want. A quick
                  confirmation step helps avoid accidental deletes.
                </p>
              </div>

              <div className="py-8 md:py-10 md:pl-8">
                <h3 className="text-[18px] leading-snug font-medium tracking-[-0.02em] text-foreground">
                  Only you can read your inbox
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  Sign in with email, Google, or GitHub. One-time email codes keep your account
                  and password resets safely tied to you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Privacy Diagram */}
      <section id="how-it-works" className="scroll-mt-16 border-b border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:py-24 lg:py-28">
          <div className="max-w-[54rem]">
            <h2 className="text-[32px] leading-[1.1] font-[450] tracking-[-0.04em] text-balance text-foreground md:text-[48px] md:tracking-[-0.06em]">
              How it works, in four simple steps.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((item) => (
              <div key={item.step} className="min-w-0">
                <p className="text-[13px] font-medium text-muted-foreground tabular-nums">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-[18px] leading-snug font-medium tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <LandingFlowDiagram />
        </div>
      </section>

      {/* Interactive Preview */}
      <section id="try-it" className="scroll-mt-16 border-b border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:py-24 lg:py-28">
          <div className="mb-10 max-w-[54rem]">
            <h2 className="text-[32px] leading-[1.1] font-[450] tracking-[-0.04em] text-balance text-foreground md:text-[48px] md:tracking-[-0.06em]">
              Try it out right here.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
              See how sending a note and managing your inbox feels before you sign up. Anything
              you write here stays on this page and clears when you refresh.
            </p>
          </div>

          <LandingInteractivePreview />
        </div>
      </section>

      {/* Privacy Table */}
      <section id="privacy" className="scroll-mt-16 border-b border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:py-24 lg:py-28">
          <div className="mb-10 max-w-[54rem]">
            <h2 className="text-[32px] leading-[1.1] font-[450] tracking-[-0.04em] text-balance text-foreground md:text-[48px] md:tracking-[-0.06em]">
              Plain answers about your privacy.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
              Here is exactly what happens when someone sends you a message through Secret Alley.
            </p>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <caption className="sr-only">
                Plain-language summary of privacy and account rules in Secret Alley
              </caption>
              <thead>
                <tr className="border-y border-border">
                  <th
                    scope="col"
                    className="py-3 pr-6 text-[13px] font-medium text-foreground"
                  >
                    Detail
                  </th>
                  <th
                    scope="col"
                    className="py-3 pr-6 text-[13px] font-medium text-foreground"
                  >
                    What happens
                  </th>
                  <th
                    scope="col"
                    className="py-3 text-right text-[13px] font-medium whitespace-nowrap text-foreground"
                  >
                    In short
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PRIVACY_ROWS.map((row) => (
                  <tr key={row.topic}>
                    <th
                      scope="row"
                      className="py-4 pr-6 align-baseline text-[15px] font-medium whitespace-nowrap text-foreground"
                    >
                      {row.topic}
                    </th>
                    <td className="py-4 pr-6 align-baseline text-[15px] text-muted-foreground">
                      {row.detail}
                    </td>
                    <td className="py-4 text-right align-baseline text-[14px] whitespace-nowrap text-foreground tabular-nums">
                      {row.summary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-foreground sm:hidden">
            Scroll sideways to see all columns.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section>
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center md:py-24">
          <div className="max-w-[42rem]">
            <h2 className="text-[32px] leading-[1.1] font-[450] tracking-[-0.04em] text-foreground md:text-[40px] md:tracking-[-0.06em]">
              Start collecting honest notes today.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Pick your username and share your link in under a minute.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="pill">
              <Link href="/sign-up">Create your link</Link>
            </Button>
            <Button asChild variant="outline" size="pill">
              <Link href="/sign-in">Sign in</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
