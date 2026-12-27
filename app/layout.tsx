import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Opensfeed",
  description:
    "Follow RSS feeds, blogs, and open web publications in one calm, distraction-free stream.",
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
