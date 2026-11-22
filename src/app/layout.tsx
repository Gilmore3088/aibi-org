import type { Metadata } from "next";
import "./globals.css";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "AI Banking Institute",
  description:
    "Short video lessons with an AI coach. Finish each one with a tool you can use at your desk the same day.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <DemoBanner />
        {children}
      </body>
    </html>
  );
}
