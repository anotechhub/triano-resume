import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const title = "Triano Nurhikmat (Anno) · Data & AI Solutions at Cloudera";
const description =
  "Data & AI Solutions at Cloudera Indonesia. Previously Data Scientist and Data Analytics & BI Manager at Datalabs, building data warehouses, ML models, and Gemini-based systems on GCP and AWS.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Data & AI Solutions",
    "Cloudera",
    "Data Engineer",
    "MLOps",
    "Machine Learning",
    "Generative AI",
    "GCP",
    "AWS",
    "Vertex AI",
    "BigQuery",
    "Gemini",
    "AnoTechHub",
  ],
  authors: [{ name: "Triano Nurhikmat" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://trianonurhikmat.com",
    title,
    description,
    siteName: "Triano Nurhikmat",
  },
  // No share image exists yet, so use the small card instead of an empty large one.
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f8f4e9",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Triano Nurhikmat",
  alternateName: "Anno",
  jobTitle: "Data & AI Solutions",
  worksFor: { "@type": "Organization", name: "Cloudera" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Islam Indonesia" },
  description,
  url: "https://trianonurhikmat.com",
  sameAs: [
    "https://www.linkedin.com/in/trianonurhikmat/",
    "https://github.com/Triano123/",
    "https://www.instagram.com/anotechhub/",
    "https://www.threads.com/@anotechhub",
  ],
  knowsAbout: [
    "Machine Learning",
    "Generative AI",
    "Data Engineering",
    "MLOps",
    "Google Cloud Platform",
    "AWS",
    "Vertex AI",
    "BigQuery",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
