import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Funiro - Premium Furniture Collection",
  description:
    "Discover our beautiful collection of premium furniture for your home. Shop stylish cafe chairs, luxury sofas, bedroom sets, and more.",
  keywords:
    "furniture, home decor, living room, bedroom, dining room, premium furniture",
  authors: [{ name: "Funiro" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
