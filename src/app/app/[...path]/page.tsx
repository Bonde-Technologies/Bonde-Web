import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import appLinks from "@/config/public-app-links.json";

export const metadata: Metadata = {
  title: "Continue with Bonde",
  description: "Visit Bonde or get help opening the app.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
  alternates: { canonical: appLinks.origin },
};

// A browser fallback, never a public mirror of authenticated app content.
// URL query/fragment data is not read or rendered. No automatic app-open loop,
// credential capture, account lookup or store-install link is needed here.
export default async function AppLinkFallback({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  if (path.length !== 1 || !appLinks.paths.includes(`/app/${path[0]}`)) {
    notFound();
  }

  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-5 py-14 text-center">
      <p className="text-sm font-semibold text-primary">Bonde</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Continue with Bonde
      </h1>
      <p className="mt-5 text-base leading-7 text-muted-foreground text-pretty">
        To view this page, open Bonde on your phone. You can visit our website
        to learn more or get in touch for help.
      </p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button asChild size="lg" className="min-h-11"><Link href="/">Visit website</Link></Button>
        <Button asChild size="lg" variant="outline" className="min-h-11"><Link href="/contact">Get help</Link></Button>
      </div>
    </section>
  );
}
