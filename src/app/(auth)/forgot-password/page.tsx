"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { APIResponse } from "@/types/APIResponse";

const identifierSchema = z.object({
  identifier: z.string().min(2, "Enter your username or email."),
});

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof identifierSchema>>({
    resolver: zodResolver(identifierSchema),
    defaultValues: {
      identifier: "",
    },
  });

  const handleResetPassword = async (data: z.infer<typeof identifierSchema>) => {
    setIsSubmitting(true);
    try {
      const response = await axios.post("/api/forgot-password/send-otp", {
        identifier: data.identifier,
      });
      toast({
        title: "Code sent",
        description: "Enter the six-digit code sent to your email.",
      });
      const username = response.data.data.username;
      router.replace(`/forgot-password/${encodeURIComponent(username)}`);
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Could not send code",
        description:
          axiosError.response?.data?.message ?? "Please verify your details and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      description="Enter your email or username and we will send you a 6-digit reset code."
      footer={
        <Link
          href="/sign-in"
          className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
        >
          Back to sign in
        </Link>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleResetPassword)} className="space-y-4">
          <FormField
            control={form.control}
            name="identifier"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email or username</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder="you@example.com or your username"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Sending code
              </>
            ) : (
              "Send reset code"
            )}
          </Button>
        </form>
      </Form>
    </AuthShell>
  );
}
