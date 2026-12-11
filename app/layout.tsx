import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Sorry for You 💌",
  description: "A tiny website, made with a whole lot of love.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
