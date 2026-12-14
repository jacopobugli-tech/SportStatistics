import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SportStatistics | Swimming Intelligence",
  description: "Swimming results, athlete rankings and competition tracking."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
