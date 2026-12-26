"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios, { AxiosError } from "axios";
import { useDebounceValue } from "usehooks-ts";
import { Loader2 } from "lucide-react";

import googleSvg from "../../../../public/google.svg";
import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { signUpSchema } from "@/schemas/signUpSchema";
import { APIResponse } from "@/types/APIResponse";

function SignUpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const initialUsername = (searchParams.get("username") || "")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, 20);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [providerError, setProviderError] = useState("");

  const [username, setUsername] = useState(initialUsername);
  const [usernameMessage, setUsernameMessage] = useState("");
  const [isUsernameAvailable, setIsUsernameAvailable] = useState(true);
  const [isUsernameChecking, setIsUsernameChecking] = useState(false);
  const [debouncedUsername] = useDebounceValue(username, 450);

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: initialUsername,
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (!debouncedUsername) return;
    const checkUsernameUnique = async () => {
      setIsUsernameChecking(true);
      setUsernameMessage("");
      try {
        const response = await axios.get(
          `/api/check-username-unique?username=${encodeURIComponent(debouncedUsername)}`
        );
        setUsernameMessage(response.data.message);
        setIsUsernameAvailable(Boolean(response.data?.data?.isAvailable));
      } catch (error) {
        const axiosError = error as AxiosError<APIResponse>;
        setUsernameMessage(
          axiosError.response?.data?.message ?? "Could not check username availability."
        );
        setIsUsernameAvailable(false);
      } finally {
        setIsUsernameChecking(false);
      }
    };
    checkUsernameUnique();
  }, [debouncedUsername]);

  const handleSignUp = async (data: z.infer<typeof signUpSchema>) => {
    setIsSubmitting(true);
    try {
      await axios.post("/api/sign-up", data);
      toast({
        title: "Account created",
        description: "Check your email for a 6-digit confirmation code.",
      });
      router.replace(`/verify/${encodeURIComponent(data.username)}`);
    } catch (error) {
      const axiosError = error as AxiosError<APIResponse>;
      toast({
        title: "Could not create account",
        description:
          axiosError.response?.data?.message ?? "Please review your details and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProviderSignIn = async (provider: "google" | "github") => {
    setProviderError("");
    try {
      await signIn(provider, { callbackUrl: "/dashboard" });
    } catch {
      setProviderError("Could not start sign up. Please try again.");
    }
  };

  return (
    <AuthShell
      title="Create your link"
      description="Pick a username and start receiving anonymous messages."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-foreground underline underline-offset-4 hover:opacity-80"
          >
            Sign in
          </Link>
        </>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSignUp)} className="space-y-4">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder="leerob"
                    onChange={(e) => {
                      field.onChange(e);
                      setUsername(e.target.value);
                      if (!e.target.value) setUsernameMessage("");
                    }}
                  />
                </FormControl>
                <FormDescription className="min-h-4 text-[13px]">
                  {isUsernameChecking ? (
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Loader2 className="size-3 animate-spin" />
                      Checking availability
                    </span>
                  ) : username && usernameMessage ? (
                    <span
                      className={isUsernameAvailable ? "text-success" : "text-destructive"}
                    >
                      {usernameMessage}
                    </span>
                  ) : (
                    <span>Letters, numbers, and underscores (2 to 20 characters).</span>
                  )}
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder="leerob@acme.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="create your password (min 8 characters)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center gap-2 pt-1">
            <Checkbox
              id="show-password"
              checked={showPassword}
              onCheckedChange={(checked) => setShowPassword(Boolean(checked))}
            />
            <Label
              htmlFor="show-password"
              className="cursor-pointer font-normal text-muted-foreground"
            >
              Show password
            </Label>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || !isUsernameAvailable}
            className="w-full"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Creating account
              </>
            ) : (
              "Create account"
            )}
          </Button>
        </form>
      </Form>

      <div className="relative flex items-center py-1">
        <div className="grow border-t border-border" />
        <span className="px-3 text-xs text-muted-foreground">or continue with</span>
        <div className="grow border-t border-border" />
      </div>

      {providerError && (
        <p className="text-center text-[13px] text-destructive">{providerError}</p>
      )}

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => handleProviderSignIn("google")}
          className="w-full"
        >
          <Image src={googleSvg} alt="" width={16} height={16} className="size-4" />
          Google
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => handleProviderSignIn("github")}
          className="w-full"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="size-4"
          >
            <path d="M12 .296c-6.627 0-12 5.372-12 12 0 5.302 3.438 9.8 8.206 11.387.6.111.82-.26.82-.577 0-.286-.011-1.231-.016-2.234-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.082-.729.082-.729 1.205.085 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.469-2.381 1.237-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 6.099c1.02.005 2.047.138 3.006.404 2.29-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.769.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.814 1.103.814 2.222 0 1.606-.014 2.898-.014 3.293 0 .319.216.694.824.576C20.565 22.092 24 17.592 24 12.296c0-6.628-5.373-12-12-12Z" />
          </svg>
          GitHub
        </Button>
      </div>
    </AuthShell>
  );
}

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background">
          <Loader2 className="size-4 animate-spin text-muted-foreground" />
        </div>
      }
    >
      <SignUpContent />
    </Suspense>
  );
}
