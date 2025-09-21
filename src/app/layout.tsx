// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dark Neon Electron",
  description: "A Next.js app packaged with Electron",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {}
      </head>
      <body className="bg-black text-cyan-400">{children}</body>
    </html>
  );
}
