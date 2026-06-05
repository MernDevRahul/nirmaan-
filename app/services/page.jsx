import Services from "@/components/pages/service";

export const metadata = {
  title:
    "Construction Services in Dwarka, Delhi | nirman Construction",

  description:
    "Explore nirman Construction services including residential construction, commercial construction, home renovation, plumbing, electrical work, civil contracting, and turnkey construction solutions in Dwarka, Delhi.",

  keywords: [
    "construction services dwarka",
    "building construction services delhi",
    "residential construction services",
    "commercial construction company dwarka",
    "house renovation services dwarka",
    "civil contractor delhi",
    "plumbing services dwarka",
    "electrical contractor dwarka",
    "turnkey construction services",
    "construction company delhi ncr"
  ],

  alternates: {
    canonical: "/services",
  },

  openGraph: {
    title:
      "Construction Services in Dwarka | nirman Construction",
    description:
      "Professional residential, commercial, renovation, plumbing, electrical, and civil construction services in Dwarka, Delhi.",
    url: "https://yourdomain.com/services",
    siteName: "nirman Construction",
    images: [
      {
        url: "/assets/img/services-og.jpg",
        width: 1200,
        height: 630,
        alt: "nirman Construction Services",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Construction Services | nirman Construction",
    description:
      "Comprehensive construction and renovation services in Dwarka, Delhi.",
    images: ["/assets/img/services-og.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const ServicesPage = () => {
  return <Services />;
};

export default ServicesPage;