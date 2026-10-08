import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
      subsets: ["latin"],
      variable: "--font-playfair",
});

const inter = Inter({
      subsets: ["latin"],
      variable: "--font-inter",
});

export const metadata: Metadata = {
      metadataBase: new URL("https://www.princechaurasiya.in"),

      title: {
            default: "Prince Chaurasiya | Full Stack Developer",
            template: "%s | Prince Chaurasiya",
      },

      description:
            "Prince Chaurasiya is a Full Stack Developer specializing in React, Next.js, Node.js, TypeScript, MERN stack, and scalable web applications. Explore projects, skills, and work experience.",

      keywords: [
            "Prince Chaurasiya",
            "Prince Chaurasiya Full Stack Developer",
            "Full Stack Developer India",
            "MERN Stack Developer",
            "React Developer",
            "Next.js Developer",
            "Node.js Developer",
            "TypeScript Developer",
            "Portfolio of Prince Chaurasiya",
            "Web Developer Prince Chaurasiya",
      ],

      authors: [
            {
                  name: "Prince Chaurasiya",
                  url: "https://www.princechaurasiya.in",
            },
      ],
      creator: "Prince Chaurasiya",
      publisher: "Prince Chaurasiya",

      alternates: {
            canonical: "/",
      },

      openGraph: {
            title: "Prince Chaurasiya | Full Stack Developer",
            description:
                  "Full Stack Developer building modern, scalable web applications using React, Next.js, Node.js, TypeScript, and MERN stack.",
            url: "/",
            siteName: "Prince Chaurasiya",
            type: "website",
            locale: "en_IN",
            images: [
                  {
                        url: "/og-image.png",
                        width: 1200,
                        height: 630,
                        alt: "Prince Chaurasiya - Full Stack Developer",
                  },
            ],
      },

      twitter: {
            card: "summary_large_image",
            title: "Prince Chaurasiya | Full Stack Developer",
            description:
                  "Full Stack Developer specializing in React, Next.js, Node.js, TypeScript, MERN stack, and scalable web apps.",
            images: ["/og-image.png"],
      },

      robots: {
            index: true,
            follow: true,
            googleBot: {
                  index: true,
                  follow: true,
                  "max-image-preview": "large",
                  "max-snippet": -1,
                  "max-video-preview": -1,
            },
      },

      category: "technology",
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
                        {children}
                        <script
                              type="application/ld+json"
                              dangerouslySetInnerHTML={{
                                    __html: JSON.stringify({
                                          "@context": "https://schema.org",
                                          "@type": "Person",
                                          name: "Prince Chaurasiya",
                                          url: "https://www.princechaurasiya.in",
                                          jobTitle: "Full Stack Developer",
                                          knowsAbout: [
                                                "React",
                                                "Next.js",
                                                "Node.js",
                                                "TypeScript",
                                                "MERN Stack",
                                                "Docker",
                                                "Web Development",
                                          ],
                                          sameAs: [
                                                "https://github.com/prince12626",
                                                "https://www.linkedin.com/in/merndev-prince-chaurasiya/",
                                          ],
                                    }),
                              }}
                        />
                  </body>
            </html>
      );
}
