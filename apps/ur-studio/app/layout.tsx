import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UR Studio — Stories, Images & Identities",
  description: "An independent multidisciplinary creative studio for comics, illustration, identity, and visual storytelling.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
