import type { Metadata } from "next";
import "./globals.css";
import { PwaRegister } from "@/components/PwaRegister";

export const metadata: Metadata = {
  title: "WildWonder — Interactive Animal Explorer for Kids",
  description:
    "Explore living biomes, hear real animal sounds, feed friendly creatures, and wind down with Sleepy Safari bedtime stories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full font-sans antialiased select-none">
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
