"use client";

import { useState } from "react";
import { Check, Copy, Trash2 } from "lucide-react";
import initialMessages from "@/message.json";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

interface PreviewMessage {
  id: string;
  content: string;
  received: string;
}

const SEED_MESSAGES: PreviewMessage[] = initialMessages.map((msg, idx) => ({
  id: `seed-${idx}`,
  content: msg.content,
  received: msg.received,
}));

export function HeroRouteProof() {
  const [copied, setCopied] = useState(false);
  const sampleUrl = "secretalley.app/users/alex";

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`https://${sampleUrl}`).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mt-10 rounded-lg border border-border bg-background lg:mt-14">
      <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-5">
        <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex shrink-0 items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
            <span className="text-[13px] font-medium whitespace-nowrap text-foreground">
              Open for messages
            </span>
          </div>
          <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
          <span className="truncate text-[13px] text-muted-foreground">{sampleUrl}</span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={handleCopy}
          className="self-start sm:self-auto"
        >
          {copied ? (
            <>
              <Check className="size-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              Copy link
            </>
          )}
        </Button>
      </div>

      <div className="divide-y divide-border">
        {SEED_MESSAGES.slice(0, 2).map((msg) => (
          <div
            key={msg.id}
            className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 md:px-5"
          >
            <p className="text-[15px] leading-relaxed text-foreground">{msg.content}</p>
            <span className="shrink-0 text-[12px] text-muted-foreground tabular-nums">
              {msg.received}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LandingInteractivePreview() {
  const [messages, setMessages] = useState<PreviewMessage[]>(SEED_MESSAGES);
  const [accepting, setAccepting] = useState(true);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const trimmedLength = draft.trim().length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accepting) {
      setError("Your inbox is paused. Flip the switch on to try sending a note.");
      return;
    }
    if (trimmedLength < 5) {
      setError("Write at least 5 characters.");
      return;
    }
    if (trimmedLength > 300) {
      setError("Keep your note under 300 characters.");
      return;
    }

    const next: PreviewMessage = {
      id: `local-${Date.now()}`,
      content: draft.trim(),
      received: "Just now",
    };
    setMessages((prev) => [next, ...prev]);
    setDraft("");
    setError("");
  };

  const handleDelete = (id: string) => {
    setMessages((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setMessages(SEED_MESSAGES);
    setAccepting(true);
    setError("");
    setDraft("");
  };

  return (
    <div className="grid grid-cols-1 rounded-lg border border-border bg-background lg:grid-cols-12">
      {/* Left: visitor view */}
      <div className="border-b border-border p-5 md:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
        <div className="mb-5">
          <p className="text-sm font-medium text-foreground">What your visitors see</p>
          <p className="mt-1 text-[13px] text-muted-foreground">secretalley.app/users/alex</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="preview-message-input"
              className="block text-[13px] font-medium text-foreground"
            >
              Write an anonymous note
            </label>
            <Textarea
              id="preview-message-input"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError("");
              }}
              placeholder={
                accepting
                  ? "Share a thought, question, or honest note."
                  : "This inbox is paused right now."
              }
              disabled={!accepting}
              maxLength={300}
              className="min-h-28 resize-none"
            />
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className={error ? "text-destructive" : "text-muted-foreground"}>
                {error ||
                  (accepting
                    ? "No login or name needed."
                    : "Paused. New messages are turned off.")}
              </span>
              <span className="shrink-0 text-muted-foreground tabular-nums">
                {draft.length}/300
              </span>
            </div>
          </div>

          <Button type="submit" disabled={!accepting} size="pill" className="w-full sm:w-auto">
            Send preview note
          </Button>
        </form>
      </div>

      {/* Right: inbox view */}
      <div className="flex flex-col p-5 md:p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="text-sm font-medium text-foreground">
              Your private inbox{" "}
              <span className="ml-1 text-[13px] font-normal text-muted-foreground tabular-nums">
                ({messages.length})
              </span>
            </p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {accepting ? "Open for new messages" : "Paused for new messages"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="preview-accept-toggle"
              className="cursor-pointer text-[13px] text-muted-foreground"
            >
              Accept messages
            </label>
            <Switch
              id="preview-accept-toggle"
              checked={accepting}
              onCheckedChange={(checked) => {
                setAccepting(checked);
                if (checked) setError("");
              }}
            />
          </div>
        </div>

        <div className="divide-y divide-border">
          {messages.length > 0 ? (
            messages.map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-4 py-4">
                <div className="min-w-0 space-y-1">
                  <p className="text-[15px] leading-relaxed text-foreground">{item.content}</p>
                  <p className="text-[12px] text-muted-foreground tabular-nums">{item.received}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => handleDelete(item.id)}
                  aria-label={`Delete sample message: ${item.content}`}
                  className="shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-start gap-3 py-8">
              <p className="text-sm text-muted-foreground">You cleared all the sample notes.</p>
              <Button type="button" variant="outline" size="sm" onClick={handleReset}>
                Bring back samples
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
