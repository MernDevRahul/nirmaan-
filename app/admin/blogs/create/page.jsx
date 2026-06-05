"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import TiptapEditor from "@/components/editor/TiptapEditor";

export default function CreateBlogPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    content: "",

    category: "",
    tags: "",

    status: "draft",
    featured: false,

    seoTitle: "",
    seoDescription: "",

    thumbnail: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Auto slug generation
    if (name === "title") {
      setFormData((prev) => ({
        ...prev,
        title: value,
        slug: value
          .toLowerCase()
          .replaceAll(" ", "-")
          .replace(/[^\w-]+/g, ""),
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // =========================
  // SUBMIT BLOG
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,

        shortDescription: formData.description,

        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),

        thumbnail: {
          url: formData.thumbnail,
        },

        seo: {
          metaTitle: formData.seoTitle,

          metaDescription: formData.seoDescription,
        },
      };

      const res = await fetch("/api/blogs", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.success) {
        toast.error(data.message);
        return;
      }

      toast.success("Blog created successfully");

      router.push("/admin/blogs");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4">
      {/* HEADER */}
      <div className="mb-4">
        <h2 className="fw-bold">Create Blog</h2>

        <p className="text-muted">Publish a new blog post</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {/* LEFT */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                {/* TITLE */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Blog Title</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter blog title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* SLUG */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Slug</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="blog-slug"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                  />
                </div>

                {/* DESCRIPTION */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Short Description
                  </label>

                  <textarea
                    className="form-control"
                    rows={4}
                    placeholder="Write short description..."
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                {/* CONTENT */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Blog Content</label>

                  <TiptapEditor
                    content={formData.content}
                    onChange={(value)=>setFormData((prev)=>({...prev, content: value}))}
                  />
                </div>

                {/* SEO */}
                <hr className="my-4" />

                <h5 className="mb-4">SEO Settings</h5>

                {/* SEO TITLE */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">SEO Title</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="SEO title"
                    name="seoTitle"
                    value={formData.seoTitle}
                    onChange={handleChange}
                  />
                </div>

                {/* SEO DESCRIPTION */}
                <div className="mb-0">
                  <label className="form-label fw-semibold">
                    SEO Description
                  </label>

                  <textarea
                    className="form-control"
                    rows={4}
                    placeholder="SEO description"
                    name="seoDescription"
                    value={formData.seoDescription}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-lg-4">
            {/* PUBLISH */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Publish</h5>

                {/* STATUS */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Status</label>

                  <select
                    className="form-select"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="draft">Draft</option>

                    <option value="published">Published</option>
                  </select>
                </div>

                {/* FEATURED */}
                <div className="form-check mb-4">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="featured"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                  />

                  <label htmlFor="featured" className="form-check-label">
                    Featured Blog
                  </label>
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create Blog"}
                </button>
              </div>
            </div>

            {/* CATEGORY */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Category</h5>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Blog category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* TAGS */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Tags</h5>

                <input
                  type="text"
                  className="form-control"
                  placeholder="react, nextjs, seo"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                />

                <small className="text-muted">Separate tags with comma</small>
              </div>
            </div>

            {/* THUMBNAIL */}
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="mb-4">Thumbnail</h5>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Image URL"
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleChange}
                />

                {formData.thumbnail && (
                  <img
                    src={formData.thumbnail}
                    alt=""
                    className="img-fluid rounded mt-3"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
