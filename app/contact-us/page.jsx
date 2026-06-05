import ContactUs from "@/components/pages/contacts";

export const metadata = {
  title: "Contact Us | nirman Construction - Dwarka, Delhi",

  description:
    "Contact nirman Construction for residential construction, commercial projects, renovation, plumbing, electrical, and civil contractor services in Dwarka, Delhi.",

  keywords: [
    "contact nirman construction",
    "construction company contact dwarka",
    "civil contractor dwarka contact",
    "building contractor delhi contact",
    "construction services dwarka",
    "house renovation contractor contact",
    "commercial construction company dwarka",
    "residential construction services delhi",
  ],

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact nirman Construction | Construction Company in Dwarka",
    description:
      "Get in touch with nirman Construction for construction, renovation, plumbing, electrical, and civil contracting services in Dwarka, Delhi.",
    url: "https://yourdomain.com/contact",
    siteName: "nirman Construction",
    images: [
      {
        url: "/assets/img/contact-og.jpg",
        width: 1200,
        height: 630,
        alt: "Contact nirman Construction",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact nirman Construction",
    description:
      "Reach out to our team for construction and renovation services in Dwarka, Delhi.",
    images: ["/assets/img/contact-og.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const ContactPage = () => {
  return <ContactUs />;
};

export default ContactPage;