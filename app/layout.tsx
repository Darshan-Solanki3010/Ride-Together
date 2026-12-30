import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ride Together",
  description: "AI-assisted ride matching demo",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
