import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LE Electrical | Electrical work done right",
  description: "LE Electrical — reliable domestic and commercial electricians. Get your free quote today.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
