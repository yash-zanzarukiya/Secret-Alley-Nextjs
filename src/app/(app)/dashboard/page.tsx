"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { Check, Copy, Loader2, RefreshCcw } from "lucide-react";

import { useToast } from "@/components/ui/use-toast";
import { Message } from "@/model/User";
import { APIResponse } from "@/types/APIResponse";
import { acceptMessagesSchema } from "@/schemas/acceptMessageSchema";
import MessageCard from "@/components/MessageCard";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import Footer from "@/components/Footer";
import { BrandMark } from "@/components/BrandMark";

export default function DashboardPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSwitchLoading, setIsSwitchLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");
  const { toast } = useToast();
  const { data: session, status } = useSession();

  const form = useForm({
    resolver: zodResolver(acceptMessagesSchema),
    defaultValues: { acceptMessages: true },
  });

  const { watch, setValue } = form;
  const acceptMessages = watch("acceptMessages");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const handleDeleteMessage = (messageId: string) => {
    setMessages((prev) => prev.filter((message) => String(message._id) !== messageId));
  };

  const fetchAcceptMessages = useCallback(async () => {
    setIsSwitchLoading(true);
    try {
      const res = await axios.get("/api/accepting-status");
      setValue("acceptMessages", Boolean(res.data?.data?.isAcceptingMessages));
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Could not load inbox status",
        description: axiosError.response?.data?.message ?? "Please try refreshing the page.",
        variant: "destructive",
      });
    } finally {
      setIsSwitchLoading(false);
    }
  }, [setValue, toast]);

  const fetchMessages = useCallback(
    async (refresh = false) => {
      setIsLoading(true);
      try {
        const res = await axios.get<APIResponse>("/api/get-messages");
        const raw = Array.isArray(res.data?.data) ? res.data.data : [];
        const valid = raw.filter(
          (item: Partial<Message> | null) => item && item._id && item.content
        );
        setMessages(valid);
        if (refresh) {
          toast({
            title: "Inbox refreshed",
            description: "Showing the latest messages.",
          });
        }
      } catch (error) {
        const axiosError = error as AxiosError<APIResponse>;
        toast({
          title: "Could not load messages",
          description: axiosError.response?.data?.message ?? "Please try again in a moment.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    if (!session || !session.user) return;
    fetchAcceptMessages();
    fetchMessages();
  }, [session, fetchAcceptMessages, fetchMessages]);

  const handleSwitchChange = async (checked: boolean) => {
    setIsSwitchLoading(true);
    try {
      const res = await axios.patch<APIResponse>("/api/accepting-status", {
        acceptMessages: checked,
      });
      setValue("acceptMessages", checked);
      toast({
        title: checked ? "Inbox open" : "Inbox paused",
        description: checked
          ? "People can send you anonymous messages again."
          : "New messages are turned off until you flip this back on.",
      });
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Could not update status",
        description: axiosError.response?.data?.message ?? "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSwitchLoading(false);
    }
  };

  if (status === "loading" || !session || !session.user) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-[1400px] items-center justify-center px-6">
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          <span>Loading inbox</span>
        </div>
      </div>
    );
  }

  const username = session.user.username || "";
  const profilePath = `/${username}`;
  const profileURL = origin ? `${origin}${profilePath}` : profilePath;

  const copyToClipboard = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(profileURL).catch(() => {});
    }
    setCopied(true);
    toast({
      title: "Link copied",
      description: "Your public message link is ready to share.",
    });
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col">
      <div className="mx-auto w-full max-w-[1400px] flex-1 px-6 py-10 md:py-14">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-[32px] leading-tight font-[450] tracking-[-0.04em] text-foreground md:text-[40px] md:tracking-[-0.05em]">
              Your inbox
            </h1>
            <p className="mt-2 text-[14px] text-muted-foreground">
              @{username || session.user.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-md border border-border px-3.5 py-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  acceptMessages ? "bg-success" : "bg-muted-foreground/50"
                }`}
                aria-hidden="true"
              />
              <label
                htmlFor="accept-messages-switch"
                className="cursor-pointer text-[13px] font-medium text-foreground"
              >
                {acceptMessages ? "Open for messages" : "Paused"}
              </label>
              <Switch
                id="accept-messages-switch"
                checked={acceptMessages}
                onCheckedChange={handleSwitchChange}
                disabled={isSwitchLoading}
              />
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => fetchMessages(true)}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <RefreshCcw className="size-3.5" />
              )}
              Refresh
            </Button>
          </div>
        </div>

        {/* Share link bar */}
        <section className="border-b border-border py-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <h2 className="text-sm font-medium text-foreground">Share your link</h2>
              <p className="mt-1 text-[13px] text-muted-foreground">
                Send this to friends, post it in your bio, or share it with your team.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-2 lg:col-span-8">
              <input
                type="text"
                value={profileURL}
                readOnly
                aria-label="Your shareable link"
                className="h-11 w-full min-w-0 flex-1 rounded-md border border-border bg-surface-secondary px-3 text-base text-foreground outline-none focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-ring/15 md:h-10 md:text-sm"
              />
              <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:items-center">
                <Button onClick={copyToClipboard} size="lg" className="h-11 sm:h-10">
                  {copied ? (
                    <>
                      <Check className="size-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" />
                      Copy link
                    </>
                  )}
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 sm:h-10">
                  <Link href={profilePath} target="_blank" rel="noreferrer">
                    View page ↗
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet hairline summary strip */}
        <div className="grid grid-cols-2 gap-6 border-b border-border py-6 sm:grid-cols-3">
          <div>
            <p className="text-[13px] text-muted-foreground">Messages received</p>
            <p className="mt-1 text-[24px] leading-tight font-[450] tracking-[-0.04em] text-foreground tabular-nums">
              {messages.length}
            </p>
          </div>
          <div>
            <p className="text-[13px] text-muted-foreground">Inbox status</p>
            <p className="mt-1 text-[24px] leading-tight font-[450] tracking-[-0.04em] text-foreground">
              {acceptMessages ? "Open" : "Paused"}
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-[13px] text-muted-foreground">Your handle</p>
            <p className="mt-2 truncate text-[16px] font-medium text-foreground">
              @{username || "you"}
            </p>
          </div>
        </div>

        {/* Messages */}
        <section className="pt-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">Messages</h2>
            <span className="text-[13px] text-muted-foreground">Newest first</span>
          </div>

          {isLoading && messages.length === 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[0, 1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className="h-28 rounded-lg border border-border bg-surface-secondary p-5"
                >
                  <div className="h-4 w-3/4 animate-pulse rounded bg-border" />
                  <div className="mt-3 h-3 w-1/3 animate-pulse rounded bg-border" />
                </div>
              ))}
            </div>
          ) : messages.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {messages.map((message) => (
                <MessageCard
                  key={String(message._id)}
                  message={message}
                  onMessageDelete={handleDeleteMessage}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-surface-secondary px-6 py-14 text-center">
              <BrandMark className="mx-auto mb-4 h-7 w-7 text-muted-foreground" />
              <p className="text-base font-medium text-foreground">Your inbox is quiet for now</p>
              <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-muted-foreground">
                Share your link with friends, teammates, or followers. New anonymous notes will
                show up here as soon as they arrive.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button onClick={copyToClipboard} size="pill">
                  Copy link
                </Button>
                <Button asChild variant="outline" size="pill">
                  <Link href={profilePath}>See your page</Link>
                </Button>
              </div>
            </div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
}
