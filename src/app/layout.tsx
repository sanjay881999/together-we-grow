
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Together We Grow",
  description: "Growing together through education and sports.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

