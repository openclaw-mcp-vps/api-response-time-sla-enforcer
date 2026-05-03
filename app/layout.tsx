import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SLA Enforcer – Automatically Throttle APIs Exceeding SLA Response Times",
  description: "Monitor API response times and automatically apply throttling when SLA thresholds are breached. Real-time Redis throttling, PostgreSQL analytics, and a powerful dashboard."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3a6c353a-614a-4494-824a-e2a350d780f7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
