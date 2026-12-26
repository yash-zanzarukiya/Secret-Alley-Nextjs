"use client";

import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { useDebounceValue } from "usehooks-ts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { APIResponse } from "@/types/APIResponse";
import { useToast } from "./ui/use-toast";

export default function ChangeUsername({ username }: { username: string }) {
  const [isUnique, setIsUnique] = useState(true);
  const [isChecking, setIsChecking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [inputUsername, setInputUsername] = useState(username);
  const [open, setOpen] = useState(false);

  const { toast } = useToast();
  const [debouncedUsername] = useDebounceValue(inputUsername, 500);

  async function updateUsername() {
    setIsSubmitting(true);
    try {
      const response = await axios.post("/api/update-profile", { username: inputUsername });
      toast({
        title: "Username updated",
        description: response.data.message,
      });
      setOpen(false);
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Could not update username",
        description:
          axiosError.response?.data?.message ?? "Something went wrong updating your username.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    if (!debouncedUsername || debouncedUsername === username) return;
    const checkUniqueUsername = async () => {
      setIsChecking(true);
      setMessage("");
      try {
        const response = await axios.get(
          `/api/check-username-unique?username=${encodeURIComponent(debouncedUsername)}`
        );
        setMessage(response.data.message);
        setIsUnique(Boolean(response.data?.data?.isAvailable));
      } catch (error) {
        const axiosError = error as AxiosError<APIResponse>;
        const errMessage =
          axiosError.response?.data?.message ?? "Username must be at least 2 characters.";
        setMessage(errMessage);
        setIsUnique(false);
      } finally {
        setIsChecking(false);
      }
    };
    checkUniqueUsername();
  }, [debouncedUsername, username]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Change username
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change username</DialogTitle>
          <DialogDescription>
            Choose a new name for your shareable link.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2">
          <Label htmlFor="change-username-input">Username</Label>
          <Input
            id="change-username-input"
            name="username"
            value={inputUsername}
            onChange={(e) => {
              setInputUsername(e.target.value);
              if (!e.target.value || e.target.value === username) {
                setMessage("");
              }
            }}
            className="font-mono"
            placeholder="new_handle"
          />
          <div className="min-h-5 text-[13px]">
            {isChecking ? (
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Loader2 className="size-3.5 animate-spin" />
                Checking availability
              </span>
            ) : message ? (
              <span className={isUnique ? "text-success" : "text-destructive"}>{message}</span>
            ) : (
              <span className="text-muted-foreground">
                Letters, numbers, and underscores only (2 to 20 characters).
              </span>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            disabled={
              isSubmitting || !isUnique || isChecking || inputUsername === username || !inputUsername
            }
            onClick={updateUsername}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Saving
              </>
            ) : (
              "Save username"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
