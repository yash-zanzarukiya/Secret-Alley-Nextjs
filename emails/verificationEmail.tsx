import { renderEmailLayout } from "./emailLayout";

interface VerificationEmailProps {
  username: string;
  otp: string;
}

export function generateVerificationEmail({ username, otp }: VerificationEmailProps): string {
  return renderEmailLayout({
    preheader: `Your Secret Alley confirmation code is ${otp}. Expires in 10 minutes.`,
    heading: "Confirm your email",
    username,
    intro: "enter this 6-digit code in Secret Alley to confirm your email and activate your link.",
    otp,
    expiryText: "This code expires in 10 minutes.",
    footerNote:
      "If you did not create a Secret Alley account, you can safely ignore this email.",
  });
}
