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

const SITE_URL = "https://www.princechaurasiya.in";

export const metadata: Metadata = {
      metadataBase: new URL(SITE_URL),

      title: {
            default:
                  "Prince Chaurasiya (Prince Chaurasia) | Full Stack Developer",
            template: "%s | Prince Chaurasiya",
      },

      description:
            "Prince Chaurasiya (also written as Prince Chaurasia) is a Full Stack Developer specializing in React, Next.js, Node.js, TypeScript, MERN stack, and scalable web applications. Explore projects, skills, and work experience.",

      keywords: [
            "Prince Chaurasiya",
            "Prince Chaurasia",
            "Prince Chaurasiya Full Stack Developer",
            "Prince Chaurasia Full Stack Developer",
            "Prince Chaurasiya developer",
            "Prince Chaurasia developer",
            "Prince Chaurasiya portfolio",
            "Prince Chaurasia portfolio",
            "प्रिंस चौरसिया",
            "Full Stack Developer India",
            "MERN Stack Developer",
            "React Developer",
            "Next.js Developer",
            "Node.js Developer",
            "TypeScript Developer",
      ],

      authors: [
            {
                  name: "Prince Chaurasiya",
                  url: SITE_URL,
            },
      ],
      creator: "Prince Chaurasiya",
      publisher: "Prince Chaurasiya",

      alternates: {
            canonical: "/",
      },

      openGraph: {
            title: "Prince Chaurasiya (Prince Chaurasia) | Full Stack Developer",
            description:
                  "Prince Chaurasiya, also known as Prince Chaurasia: Full Stack Developer building modern, scalable web applications using React, Next.js, Node.js, TypeScript, and MERN stack.",
            url: "/",
            siteName: "Prince Chaurasiya",
            type: "website",
            locale: "en_IN",
            images: [
                  {
                        url: "/og-image.png",
                        width: 1200,
                        height: 630,
                        alt: "Prince Chaurasiya (Prince Chaurasia) - Full Stack Developer",
                  },
            ],
      },

      twitter: {
            card: "summary_large_image",
            title: "Prince Chaurasiya (Prince Chaurasia) | Full Stack Developer",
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

      // Search Console HTML-tag method se verify kare to token yahan daal:
      // verification: { google: "YOUR_TOKEN" },
};

const personSchema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Prince Chaurasiya",
      alternateName: [
            "Prince Chaurasia",
            "Prince Chaurasiya Developer",
            "प्रिंस चौरसिया",
      ],
      givenName: "Prince",
      familyName: "Chaurasiya",
      url: SITE_URL,
      image: `${SITE_URL}/og-image.png`,
      jobTitle: "Full Stack Developer",
      description:
            "Prince Chaurasiya (also written as Prince Chaurasia) is a Full Stack Developer from India working with React, Next.js, Node.js, TypeScript and Docker.",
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
};

const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Prince Chaurasiya",
      alternateName: ["Prince Chaurasia", "Prince Chaurasiya Portfolio"],
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#person` },
};

// "<" escape karna safe practice hai JSON-LD ke liye
const toJsonLd = (data: object) =>
      JSON.stringify(data).replace(/</g, "\\u003c");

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
                                    __html: toJsonLd(personSchema),
                              }}
                        />
                        <script
                              type="application/ld+json"
                              dangerouslySetInnerHTML={{
                                    __html: toJsonLd(websiteSchema),
                              }}
                        />
                  </body>
            </html>
      );
}
