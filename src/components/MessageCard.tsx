"use client";

import axios, { AxiosError } from "axios";
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Message } from "@/model/User";
import { APIResponse } from "@/types/APIResponse";
import { useToast } from "./ui/use-toast";

type MessageCardProp = {
  message: Message;
  onMessageDelete: (messageId: string) => void;
};

function formatMessageDate(value: Date | string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default function MessageCard({ message, onMessageDelete }: MessageCardProp) {
  const { toast } = useToast();

  const handleDeleteConfirm = async () => {
    try {
      const res = await axios.delete(`/api/delete-message/${message._id}`);
      toast({
        title: "Message deleted",
        description: res.data?.message || "The note has been removed from your inbox.",
      });
      onMessageDelete(String(message._id));
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Could not delete message",
        description: axiosError.response?.data?.message ?? "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <article className="flex flex-col justify-between gap-5 rounded-lg border border-border bg-background p-5 transition-colors hover:border-border-strong">
      <p className="text-[15px] leading-relaxed whitespace-pre-wrap text-foreground">
        {message.content}
      </p>

      <div className="flex items-center justify-between gap-4 border-t border-border pt-3.5">
        <time
          dateTime={new Date(message.createdAt).toISOString()}
          className="text-[12px] text-muted-foreground tabular-nums"
        >
          {formatMessageDate(message.createdAt)}
        </time>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Delete message"
              className="-mr-1.5 size-10 text-muted-foreground hover:text-destructive md:mr-0 md:size-7"
            >
              <Trash2 className="size-4 md:size-3.5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this message?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes the note permanently. You will not be able to bring it back.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep it</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={handleDeleteConfirm}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </article>
  );
}
