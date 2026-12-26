"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import axios, { AxiosError } from "axios";
import { useCompletion } from "ai/react";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { messageSchema } from "@/schemas/messageSchema";
import { APIResponse } from "@/types/APIResponse";
import SuggestMessageLoading from "@/components/LoadingComponents/SuggestMessageLoading";
import { BrandMark } from "@/components/BrandMark";

const INITIAL_COMPLETION =
  "What is a recent project you are proud of?||What is one book or film you recommend often?||What skill are you currently trying to improve?";

export default function ProfilePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const { username } = useParams<{ username: string }>();

  const form = useForm<z.infer<typeof messageSchema>>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      content: "",
    },
  });

  const { setValue, reset, watch } = form;
  const inputMessage = watch("content");

  const handleSendMessage = async (data: z.infer<typeof messageSchema>) => {
    setIsSubmitting(true);
    setSent(false);
    try {
      await axios.post("/api/send-message", { username, content: data.content });
      toast({
        title: "Message sent",
        description: `Your anonymous note was delivered to @${username}.`,
      });
      reset({ content: "" });
      setSent(true);
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Could not send message",
        description:
          axiosError.response?.data?.message ?? "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const {
    completion,
    complete,
    error,
    isLoading: isSuggestLoading,
  } = useCompletion({
    api: "/api/suggest-messages",
    initialCompletion: INITIAL_COMPLETION,
  });

  const fetchSuggestedMessages = async () => {
    try {
      await complete("");
    } catch {
      toast({
        title: "Could not generate prompts",
        description: "Please try again shortly.",
        variant: "destructive",
      });
    }
  };

  const suggestions = completion
    .split("||")
    .map((msg) => msg.trim())
    .filter(Boolean);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Minimal shared header */}
      <header className="h-16 border-b border-border">
        <div className="mx-auto flex h-full w-full max-w-[1400px] items-center justify-between px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.03em] text-foreground transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-5 w-5 text-foreground" />
            <span>Secret Alley</span>
          </Link>

          <Button asChild variant="outline" size="pill">
            <Link href="/sign-up">Create your link</Link>
          </Button>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-[680px] flex-1 px-6 py-12 md:py-20">
        <div className="mb-10">
          <p className="text-[14px] text-muted-foreground">@{username}</p>
          <h1 className="mt-2 text-[32px] leading-[1.1] font-[450] tracking-[-0.04em] text-foreground md:text-[40px] md:tracking-[-0.05em]">
            Send a message to @{username}.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Completely anonymous. No account, name, or email is needed.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSendMessage)} className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={`Write something honest, helpful, or curious for @${username}`}
                      maxLength={300}
                      className="min-h-36 resize-none"
                      {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        if (sent) setSent(false);
                      }}
                    />
                  </FormControl>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="min-h-5">
                      <FormMessage />
                    </div>
                    <span className="shrink-0 text-[12px] text-muted-foreground tabular-nums">
                      {inputMessage.length}/300
                    </span>
                  </div>
                </FormItem>
              )}
            />

            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
              <Button
                type="submit"
                size="pill-lg"
                disabled={isSubmitting || inputMessage.trim().length < 5}
                className="h-12 w-full text-[15px] sm:h-10 sm:w-auto sm:text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending
                  </>
                ) : (
                  "Send anonymously"
                )}
              </Button>

              {sent && (
                <span className="inline-flex items-center gap-1.5 text-[13px] text-success">
                  <Check className="size-3.5" />
                  Sent to @{username}&apos;s inbox
                </span>
              )}
            </div>
          </form>
        </Form>

        {/* Suggested prompts */}
        <section className="mt-14 border-t border-border pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[16px] font-medium tracking-[-0.02em] text-foreground">
                Need an idea?
              </h2>
              <p className="mt-1 text-[13px] text-muted-foreground">
                Tap any question below to drop it into your message.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSuggestLoading}
              onClick={fetchSuggestedMessages}
            >
              {isSuggestLoading && <Loader2 className="size-3.5 animate-spin" />}
              New ideas
            </Button>
          </div>

          {error && (
            <p className="mt-4 text-[13px] text-destructive">
              Could not load new ideas right now. You can still write your own message above.
            </p>
          )}

          <div className="mt-5 divide-y divide-border border-y border-border">
            {suggestions.map((msg) => (
              <button
                key={msg}
                type="button"
                onClick={() => {
                  setValue("content", msg, { shouldValidate: true });
                  setSent(false);
                }}
                className="-mx-2 flex w-[calc(100%+1rem)] items-center justify-between gap-4 px-2 py-3.5 text-left text-[15px] leading-relaxed text-foreground transition-colors hover:bg-surface-secondary"
              >
                <span>{msg}</span>
                <span className="shrink-0 text-[13px] text-muted-foreground">Use</span>
              </button>
            ))}

            {isSuggestLoading && suggestions.length < 3 && (
              <>
                <SuggestMessageLoading />
                {suggestions.length < 2 && <SuggestMessageLoading />}
              </>
            )}
          </div>
        </section>

        {/* Quiet bottom callout */}
        <section className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[16px] font-medium tracking-[-0.02em] text-foreground">
              Want your own link?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Make a private inbox in seconds and share it anywhere.
            </p>
          </div>
          <Button asChild size="pill" className="h-11 w-full sm:h-9 sm:w-auto">
            <Link href="/sign-up">Create your link</Link>
          </Button>
        </section>
      </main>
    </div>
  );
}
