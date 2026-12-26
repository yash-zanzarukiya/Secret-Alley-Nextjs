import { renderEmailLayout } from "./emailLayout";

interface EmailProps {
  username: string;
  otp: string;
}

export function generateForgotPasswordEmail({ username, otp }: EmailProps): string {
  return renderEmailLayout({
    preheader: `Your Secret Alley password reset code is ${otp}. Expires in 10 minutes.`,
    heading: "Reset your password",
    username,
    intro: "enter this 6-digit code in Secret Alley to choose a new password for your account.",
    otp,
    expiryText: "This code expires in 10 minutes.",
    footerNote:
      "If you did not ask to reset your password, you can safely ignore this email. Your current password will stay the same.",
  });
}
