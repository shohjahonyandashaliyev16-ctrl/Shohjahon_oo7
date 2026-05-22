import type { Metadata } from "next";
import { Syne, Outfit } from "next/font/google";
import ClientProvider from "@/components/layout/ClientProvider";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Chust.uz | Creative Studio & Design Lab",
  description: "Ultra-modern premium portfolio showcasing high-fidelity branding, graphic design, motion visuals, and experimental creative AI projects.",
  keywords: ["Chust.uz", "Graphic Designer", "Creative Studio", "AI Art", "Branding Specialist", "Awwwards Portfolio"],
  authors: [{ name: "Chust.uz" }],
  openGraph: {
    title: "Chust.uz | Creative Studio & Design Lab",
    description: "Premium design agency portfolio showcasing branding, mockups, motion visuals, and creative AI artworks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dark-bg text-[#f4f4f7] selection:bg-neon-cyan/30 selection:text-white">
        <ClientProvider>
          {children}
        </ClientProvider>
      </body>
    </html>
  );
}
