import Portfolio from "@/components/pages/portfolio";
import React from "react";

export const metadata = {
  title:
    "Our Projects & Portfolio | nirman Construction, Dwarka Delhi",

  description:
    "Explore our portfolio of residential construction, commercial buildings, house renovation, plumbing, electrical, and civil construction projects completed across Dwarka and Delhi NCR.",

  keywords: [
    "construction projects dwarka",
    "construction portfolio delhi",
    "residential construction projects",
    "commercial construction projects",
    "house renovation portfolio",
    "civil construction projects",
    "building contractor projects",
    "construction company portfolio",
    "dwarka construction company",
    "delhi ncr construction projects"
  ],

  alternates: {
    canonical: "/portfolio",
  },

  openGraph: {
    title:
      "Construction Projects Portfolio | nirman Construction",
    description:
      "View our completed residential, commercial, renovation, plumbing, and electrical projects in Dwarka and Delhi NCR.",
    url: "https://yourdomain.com/portfolio",
    siteName: "nirman Construction",
    images: [
      {
        url: "/assets/img/portfolio-og.jpg",
        width: 1200,
        height: 630,
        alt: "nirman Construction Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Our Construction Portfolio",
    description:
      "Explore completed construction and renovation projects by nirman Construction.",
    images: ["/assets/img/portfolio-og.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const Page = () => {
  return (
    <>
      <Portfolio />
    </>
  );
};

export default Page;