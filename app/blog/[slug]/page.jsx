import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import BlogDetails from "@/components/pages/blog/blog-details";

const getBlogBySlug = async (slug) => {
  await connectDB();

  return await Blog.findOne({
    slug,
  }).lean();
};

const BlogDetailPage = async ({
  params,
}) => {
  const { slug } = await params;

  const blog =
    await getBlogBySlug(slug);
  if (!blog) {
    notFound();
  }

  const singleData = {
    id: blog.slug,

    title:
      blog.title ||
      "Untitled Blog",

    description:
      blog.shortDescription ||
      blog.excerpt ||
      "",

    image: {
      src:
        blog.thumbnail?.url ||
        blog.bannerImage?.url ||
        "/assets/img/blog/default.jpg",
    },

    content:
      blog.content || "",

    tags: blog.tags || [],

    author: {
      name:
        blog.author?.name ||
        "Admin",

      bio:
        blog.author?.bio ||
        "Experienced construction professional focused on delivering quality projects.",
    },

    publishedAt:
      blog.publishedAt
        ? new Date(
            blog.publishedAt
          ).toLocaleDateString()
        : "",

    category:
      blog.category || "",

    views: blog.views || 0,

    excerpt:
      blog.excerpt || "",
  };

  return (
    <BlogDetails
      singleData={singleData}
    />
  );
};

export default BlogDetailPage;