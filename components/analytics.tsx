"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

function shouldTrack(url: string) {
  const pathname = new URL(url, "https://analytics-filter.invalid").pathname;
  const isLoginPage = pathname === "/login";
  const isDashboardPage = pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  return !isLoginPage && !isDashboardPage;
}

export function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={(event) => (shouldTrack(event.url) ? event : null)} />
      <SpeedInsights beforeSend={(event) => (shouldTrack(event.url) ? event : null)} />
    </>
  );
}