import nodemailer from "nodemailer";
import { APIResponse } from "@/types/APIResponse";
import { generateVerificationEmail } from "../../emails/verificationEmail";

export async function sendEmailVerificationEmail(
  email: string,
  username: string,
  verifyCode: string
): Promise<APIResponse> {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAILER_USER,
        pass: process.env.MAILER_PASS,
      },
    });

    const emailContent = generateVerificationEmail({
      username,
      otp: verifyCode,
    });

    await transporter.sendMail({
      from: process.env.MAILER_USER || "noreply@secretalley.app",
      to: email,
      subject: "Your Secret Alley confirmation code",
      text: `Hi @${username},\n\nEnter this 6-digit code to confirm your email and activate your Secret Alley link:\n\n${verifyCode}\n\nThis code expires in 10 minutes. If you did not create an account, you can ignore this email.`,
      html: emailContent,
    });

    return {
      success: true,
      message: "Verification email sent successfully",
    };
  } catch (emailError) {
    console.log("Error sending verification email: ", emailError);
    return {
      success: false,
      message: "Failed to send verification email",
    };
  }
}
