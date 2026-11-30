import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { authQuery } from "@/lib/auth";

/* Sign in: mobile / email OTP, or ?mode=password; ?next= is where to go afterwards. Ported from the static public/auth/login/index.html + auth.js. */

export const metadata: Metadata = { title: "Sign in" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function LoginPage({ searchParams }: Props) {
  return <AuthPage view="login" q={authQuery(await searchParams)} />;
}
