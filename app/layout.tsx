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
            "Prince Chaurasiya is a Full Stack Developer specializing in MERN stack, React, and Next.js. Explore real-world projects, scalable web apps, and mobile applications built with modern technologies.",
      keywords: [
            "Prince Chaurasiya",
            "Full Stack Developer",
            "MERN Stack Developer",
            "React Developer",
            "Next.js Developer",
            "Portfolio",
      ],
      alternates: {
    canonical: "https://www.princechaurasiya.in",
  },
  openGraph: {
    title: "Prince Chaurasiya | Full Stack Developer",
    description: "Prince Chaurasiya is a Full Stack Developer specializing in MERN stack...",
    url: "https://www.princechaurasiya.in",
    siteName: "Prince Chaurasiya",
    type: "website",
  },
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
