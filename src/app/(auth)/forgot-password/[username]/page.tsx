"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios, { AxiosError } from "axios";
import { Loader2 } from "lucide-react";

import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useToast } from "@/components/ui/use-toast";
import { verifySchema } from "@/schemas/verifySchema";
import { APIResponse } from "@/types/APIResponse";

export default function VerifyResetOtpPage() {
  const { username } = useParams<{ username: string }>();
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      verifyCode: "",
    },
  });

  const handleVerifyCode = async (data: z.infer<typeof verifySchema>) => {
    setIsSubmitting(true);
    try {
      await axios.post("/api/forgot-password/check-otp", {
        username,
        code: data.verifyCode,
      });
      toast({
        title: "Code verified",
        description: "Set a new password for your account.",
      });
      router.replace(`/forgot-password/${encodeURIComponent(username)}/reset`);
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Verification failed",
        description:
          axiosError.response?.data?.message ?? "Check the six-digit code and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Check your email"
      description={
        <>
          Enter the 6-digit reset code we sent for{" "}
          <span className="font-medium text-foreground">@{username}</span>.
        </>
      }
      footer={
        <Link
          href="/forgot-password"
          className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
        >
          Send a new code
        </Link>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleVerifyCode)} className="space-y-6">
          <FormField
            control={form.control}
            name="verifyCode"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start gap-3">
                <FormLabel>6-digit code</FormLabel>
                <FormControl>
                  <InputOTP
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    {...field}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                <FormDescription>This code expires in 10 minutes.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Verifying
              </>
            ) : (
              "Continue"
            )}
          </Button>
        </form>
      </Form>
    </AuthShell>
  );
}
