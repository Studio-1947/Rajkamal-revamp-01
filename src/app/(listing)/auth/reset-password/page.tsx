import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { authQuery } from "@/lib/auth";

/* Choose a new password; needs ?token= (from the reset link). Ported from the static public/auth/reset-password/index.html + auth.js. */

export const metadata: Metadata = { title: "Create a new password" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ResetPasswordPage({ searchParams }: Props) {
  return <AuthPage view="reset-password" q={authQuery(await searchParams)} />;
}
