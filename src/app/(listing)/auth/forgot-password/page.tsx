import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";

/* Forgot password: asks for the email and "sends" a reset link (demo). Ported from the static
   public/auth/forgot-password/index.html + auth.js. Reads no query string, so it is a static page. */

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return <AuthPage view="forgot-password" q={{ mode: null, token: null, next: null }} />;
}
