import "./globals.css";
import { Toaster } from "react-hot-toast";
import BootstrapInit from "./BootstrapInit";
import FloatingContact from "@/components/layout/floating-contact";

export const metadata = {
  metadataBase: new URL("https://yourdomain.com"),

  title: {
    template: "%s | nirman Construction",
    default: "nirman Construction | Construction Company in Dwarka, Delhi",
  },

  description:
    "nirman Construction provides residential construction, commercial construction, renovation, plumbing, electrical, and civil contractor services in Dwarka, Delhi and NCR.",

  keywords: [
    "construction company in dwarka",
    "building contractor dwarka",
    "residential construction",
    "commercial construction",
    "civil contractor delhi",
    "house renovation services",
    "electrical contractor",
    "plumbing contractor",
    "construction company delhi ncr",
    "nirman construction",
  ],

  authors: [{ name: "nirman Construction" }],
  creator: "nirman Construction",
  publisher: "nirman Construction",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "nirman Construction | Construction Company in Dwarka, Delhi",
    description:
      "Trusted construction company in Dwarka offering residential construction, commercial projects, renovation, plumbing, electrical, and civil works.",
    url: "https://yourdomain.com",
    siteName: "nirman Construction",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "nirman Construction",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "nirman Construction",
    description:
      "Professional construction and renovation services in Dwarka, Delhi.",
    images: ["/assets/img/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/img/banner/banner.webp"
        />
      </head>

      <body>
        <BootstrapInit />
        <Toaster />
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
