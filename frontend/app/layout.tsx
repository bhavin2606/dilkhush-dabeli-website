import type { Metadata } from "next";
import { Kanit, Lexend } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Dilkhush Dabeli | Original Katchi Dabeli from Kutch",
  description: "Serving the original taste of Kutch since 1990. Authentic Katchi Dabeli and tradition.",
  icons: {
    icon: "/logo_plane.png",
    apple: "/logo_plane.png",
  }
};

import { Providers } from "@/lib/context/Providers";
import { LocationModal } from "@/components/shared/LocationModal";
import { CustomCursor } from "@/components/shared/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${kanit.variable} ${lexend.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Providers>
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
