import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Opensfeed — Give your AI access to the source.",
  description:
    "Opensfeed gives your AI the real data behind the link. Everything that was said, shown and shared, ready for your AI to read.",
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
