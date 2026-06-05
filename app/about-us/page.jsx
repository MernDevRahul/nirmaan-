import AboutUs from "@/components/pages/about";

export const metadata = {
  title: "About Us | nirman Construction - Construction Company in Dwarka",

  description:
    "Learn about nirman Construction, a trusted construction company in Dwarka, Delhi. We specialize in residential construction, commercial projects, renovation, plumbing, electrical, and civil works.",

  keywords: [
    "about nirman construction",
    "construction company dwarka",
    "civil contractor dwarka",
    "building contractor delhi",
    "residential construction company",
    "commercial construction company",
    "house renovation experts",
    "construction services dwarka",
    "construction company delhi ncr",
  ],

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About nirman Construction | Trusted Builders in Dwarka",
    description:
      "Discover our journey, expertise, and commitment to delivering quality residential and commercial construction services in Dwarka, Delhi.",
    url: "https://yourdomain.com/about",
    siteName: "nirman Construction",
    images: [
      {
        url: "/assets/img/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "About nirman Construction",
      },
    ],
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "About nirman Construction",
    description:
      "Trusted construction company in Dwarka, Delhi providing residential, commercial, renovation, plumbing, and electrical services.",
    images: ["/assets/img/about-og.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const AboutPage = () => {
  return <AboutUs />;
};

export default AboutPage;