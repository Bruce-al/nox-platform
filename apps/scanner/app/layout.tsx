import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "NOX Scanner", description: "Door validation for NOX." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

