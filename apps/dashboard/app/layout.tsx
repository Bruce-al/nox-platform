import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOX Promoter Dashboard",
  description: "Own the Night."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

