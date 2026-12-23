import type { Metadata } from "next";
import { PlausibleAnalytics } from "@/components/plausible-analytics";
import "./globals.css";

export const metadata: Metadata = {
  title: "thelibrebook",
  description: "An online directory that connects people through social networks.",
  icons: { icon: "/images/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <PlausibleAnalytics />
      </body>
    </html>
  );
}
