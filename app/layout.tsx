import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomBar from "@/components/BottomBar";

export const metadata: Metadata = {
  title: "Tesla Clone",
  description: "Tesla website clone built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <BottomBar />
      </body>
    </html>
  );
}
