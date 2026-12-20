import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thelibrebook",
  description: "An online directory that connects people through social networks at colleges.",
  icons: { icon: "/images/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
