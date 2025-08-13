import "./globals.css";
import type { Metadata } from "next";
import SwRegister from "@/components/SwRegister";

export const metadata: Metadata = {
  title: "Gemma’s Treasure Quest",
  description: "A 3D, crafts-meets-math adventure for iPad.",
  appleWebApp: { capable: true, title: "TreasureQuest" },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <SwRegister />
        {children}
      </body>
    </html>
  );
}
