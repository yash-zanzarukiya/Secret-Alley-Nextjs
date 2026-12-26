import { z } from "zod";

export const RESERVED_USERNAMES = new Set([
  "dashboard",
  "verify",
  "api",
  "auth",
  "users",
  "admin",
  "settings",
  "login",
  "signin",
  "signup",
  "signout",
  "logout",
  "register",
  "forgot",
  "reset",
  "account",
  "profile",
  "inbox",
  "messages",
  "about",
  "help",
  "support",
  "privacy",
  "terms",
  "robots",
  "sitemap",
  "manifest",
  "favicon",
  "icon",
  "static",
  "public",
  "_next",
]);

export const usernameValidation = z
  .string()
  .min(2, "Username must be at least 2 characters.")
  .max(20, "Username must be 20 characters or fewer.")
  .regex(/^[a-zA-Z0-9_]+$/, "Username may only contain letters, numbers, and underscores.")
  .refine((val) => !RESERVED_USERNAMES.has(val.toLowerCase()), "This username is reserved.");

export const signUpSchema = z.object({
  username: usernameValidation,
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});
