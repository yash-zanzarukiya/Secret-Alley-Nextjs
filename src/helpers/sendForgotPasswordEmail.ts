import nodemailer from "nodemailer";
import { APIResponse } from "@/types/APIResponse";
import { generateForgotPasswordEmail } from "../../emails/forgetPasswordEmail";

export async function sendForgotPasswordEmail(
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

    const emailContent = generateForgotPasswordEmail({
      username,
      otp: verifyCode,
    });

    await transporter.sendMail({
      from: process.env.MAILER_USER || "noreply@secretalley.app",
      to: email,
      subject: "Your Secret Alley password reset code",
      text: `Hi @${username},\n\nEnter this 6-digit code to choose a new password for your Secret Alley account:\n\n${verifyCode}\n\nThis code expires in 10 minutes. If you did not request a reset, you can ignore this email.`,
      html: emailContent,
    });

    return {
      success: true,
      message: "Forgot Password email sent successfully",
    };
  } catch (emailError) {
    console.log("Error sending email: ", emailError);
    return {
      success: false,
      message: "Failed to send email",
    };
  }
}
