import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPage";
import { authQuery } from "@/lib/auth";

/* Email verification: ?token= signs you in (demo); without it, an error. Ported from the static public/auth/verify/index.html + auth.js. */

export const metadata: Metadata = { title: "Verify email" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function VerifyPage({ searchParams }: Props) {
  return <AuthPage view="verify" q={authQuery(await searchParams)} />;
}
