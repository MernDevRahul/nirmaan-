import Main from "@/components/pages/home";

export const metadata = {
  title: "Best Construction Company in Dwarka, Delhi | nirman Construction",

  description:
    "nirman Construction is a trusted construction company in Dwarka, Delhi offering residential construction, commercial construction, home renovation, plumbing, electrical, and civil contractor services.",

  keywords: [
    "construction company in dwarka",
    "building construction services dwarka",
    "residential construction dwarka",
    "commercial construction company dwarka",
    "civil contractor dwarka",
    "house renovation services dwarka",
    "plumbing contractor dwarka",
    "electrical contractor dwarka",
    "construction company delhi",
    "construction services delhi ncr",
  ],

  authors: [{ name: "nirman Construction" }],

  creator: "nirman Construction",
  publisher: "nirman Construction",

  metadataBase: new URL("https://yourdomain.com"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Best Construction Company in Dwarka, Delhi | nirman Construction",
    description:
      "Professional residential and commercial construction services in Dwarka, Delhi. Experts in renovation, plumbing, electrical and civil works.",
    url: "https://yourdomain.com",
    siteName: "nirman Construction",
    images: [
      {
        url: "/assets/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "nirman Construction Dwarka Delhi",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Best Construction Company in Dwarka, Delhi | nirman Construction",
    description:
      "Trusted construction company in Dwarka for residential and commercial projects.",
    images: ["/assets/img/og-image.jpg"],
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

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ConstructionCompany",
    name: "nirman Construction",
    url: "https://yourdomain.com",
    logo: "https://yourdomain.com/logo.png",
    telephone: "+91XXXXXXXXXX",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dwarka",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    areaServed: "Delhi NCR",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      <Main />
    </>
  );
}
