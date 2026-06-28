import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Archova — Document Archiving System",
  description: "Multi-tenant Document Archiving System · SDLC-organized",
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
