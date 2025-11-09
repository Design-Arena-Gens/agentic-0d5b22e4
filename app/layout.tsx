import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "What Is a Port?",
  description: "Learn what ports are in networking, shipping, and beverages."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
