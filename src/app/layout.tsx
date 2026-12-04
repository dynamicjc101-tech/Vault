import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Saira_Stencil_One } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Stencilled display face for titles and big gold numbers. */
const stencil = Saira_Stencil_One({
  variable: "--font-stencil",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "THE VAULT · Daily rarest-answer heist",
  description:
    "A daily heist trivia game. Crack three locks with the rarest answers you can think of — but every banked answer burns its first letter.",
};

export const viewport: Viewport = {
  themeColor: "#0b0e14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${stencil.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
