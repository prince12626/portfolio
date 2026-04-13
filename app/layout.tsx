import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
      subsets: ["latin"],
      variable: "--font-playfair",
});

const inter = Inter({
      subsets: ["latin"],
      variable: "--font-inter",
});

export const metadata: Metadata = {
      title: "Prince Chaurasiya | Full Stack Developer",
      description:
            "A curated collection of full-stack projects, real-time applications, and scalable systems, focused on clean architecture and high-performance user experiences.",
};

export default function RootLayout({
      children,
}: {
      children: React.ReactNode;
}) {
      return (
            <html
                  lang="en"
                  className={`${playfair.variable} ${inter.variable} antialiased`}
            >
                  <body className="bg-black">
                        <Navbar />
                        {children}
                  </body>
            </html>
      );
}
