import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/shared/CustomCursor";
import ScrollProgress from "@/components/shared/ScrollProgress";

export const metadata: Metadata = {
  title: "Kenisha P — AI/ML Engineer & Researcher",
  description:
    "Portfolio of Kenisha P, AI/ML engineer specializing in computer vision, deep learning, and intelligent systems. Seeking research collaborations and top-tier ML engineering roles.",
  keywords: [
    "Kenisha P",
    "AI/ML Engineer",
    "Computer Vision",
    "Deep Learning",
    "Portfolio",
    "Researcher",
    "NLP",
    "Full Stack",
  ],
  authors: [{ name: "Kenisha P" }],
  creator: "Kenisha P",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kenishap.dev",
    title: "Kenisha P — AI/ML Engineer & Researcher",
    description:
      "Portfolio of Kenisha P, AI/ML engineer specializing in computer vision, deep learning, and intelligent systems.",
    siteName: "Kenisha P Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kenisha P — AI/ML Engineer & Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenisha P — AI/ML Engineer & Researcher",
    description:
      "Portfolio of Kenisha P, AI/ML engineer specializing in computer vision, deep learning, and intelligent systems.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://kenishap.dev"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Kenisha P",
              url: "https://kenishap.dev",
              jobTitle: "AI/ML Engineer",
              description:
                "AI/ML engineer specializing in computer vision, deep learning, and intelligent systems.",
              sameAs: [
                "https://github.com/kenisha007",
                "https://www.linkedin.com/in/kenisha-p-5bb002314/",
              ],
            }),
          }}
        />
      </head>
      <body className="bg-[#050508] text-slate-100 font-body antialiased">
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
