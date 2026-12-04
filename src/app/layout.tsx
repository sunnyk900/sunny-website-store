
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SUNNY WEBSITE STORE | Premium Website Marketplace",
  description:
    "Discover and buy premium websites at SUNNY WEBSITE STORE. Explore live demos and shop online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
