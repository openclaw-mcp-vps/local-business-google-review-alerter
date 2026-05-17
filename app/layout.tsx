import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewAlert – Instant Google Review Alerts for Local Businesses",
  description: "Get instant SMS and email alerts for new Google reviews with AI-generated response suggestions. Never miss a review again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="faef4638-95bc-42dc-bd6e-c8b2f1b863e4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
