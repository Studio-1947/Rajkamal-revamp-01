import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { authQuery } from "@/lib/auth";

/* Create an account: mobile OTP then name, or email + password (then a verification link). Ported from the static public/auth/register/index.html + auth.js. */

export const metadata: Metadata = { title: "Create account" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function RegisterPage({ searchParams }: Props) {
  return <AuthPage view="register" q={authQuery(await searchParams)} />;
}
