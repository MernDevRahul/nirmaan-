import BlogGrid from "@/components/pages/blog";

export const metadata = {
  title:
    "Construction Blog & Building Tips | nirman Construction",

  description:
    "Read expert articles on construction, home renovation, building design, plumbing, electrical work, interior upgrades, and property improvement tips from nirman Construction.",

  keywords: [
    "construction blog",
    "building construction tips",
    "home renovation ideas",
    "construction company blog",
    "house construction guide",
    "plumbing tips",
    "electrical maintenance tips",
    "commercial construction insights",
    "property renovation blog",
    "construction services delhi"
  ],

  alternates: {
    canonical: "/blog",
  },

  openGraph: {
    title:
      "Construction Blog & Renovation Insights | nirman Construction",
    description:
      "Explore expert articles, construction guides, renovation tips, and industry insights from nirman Construction.",
    url: "https://yourdomain.com/blog",
    siteName: "nirman Construction",
    images: [
      {
        url: "/assets/img/blog-og.jpg",
        width: 1200,
        height: 630,
        alt: "nirman Construction Blog",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Construction Blog | nirman Construction",
    description:
      "Expert construction, renovation, plumbing, and electrical articles.",
    images: ["/assets/img/blog-og.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const BlogPage = () => {
  return (
    <>
      <BlogGrid />
    </>
  );
};

export default BlogPage;