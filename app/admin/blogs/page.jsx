"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/blogs");
      const data = await res.json();
      setBlogs(data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.slug.toLowerCase().includes(search.toLowerCase()) ||
        (blog.category || "").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        blog.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [blogs, search, statusFilter]);

  const publishedCount = blogs.filter((item) => item.status === "published").length;
  const draftCount = blogs.filter((item) => item.status === "draft").length;

  const deleteBlog = async (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this blog?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/blogs/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!data.success) {
        toast.error(data.message);
        return;
      }
      fetchBlogs();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Blog Management</h2>
          <p className="text-muted mb-0">Organize, edit, and review your blog posts from a centralized dashboard.</p>
        </div>

        <Link href="/admin/blogs/create" className="btn btn-primary btn-lg px-4">
          + Add New Blog
        </Link>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-uppercase text-muted small mb-2">Total Blogs</p>
              <h3 className="fw-bold mb-0">{blogs.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-uppercase text-muted small mb-2">Published</p>
              <h3 className="fw-bold mb-0">{publishedCount}</h3>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-uppercase text-muted small mb-2">Drafts</p>
              <h3 className="fw-bold mb-0">{draftCount}</h3>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <p className="text-uppercase text-muted small mb-2">Search / filter</p>
              <div className="d-flex gap-2 flex-wrap">
                <span className="badge bg-info text-dark">{filteredBlogs.length} results</span>
                <span className="badge bg-secondary">{blogs.length} total</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="row gy-3 gy-md-0 align-items-center mb-4">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0"><i className="fas fa-search text-muted"></i></span>
                <input
                  type="search"
                  className="form-control border-start-0"
                  placeholder="Search by title, category, or slug"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div className="col-md-3 text-md-end">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                }}
              >
                Reset filters
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredBlogs.length ? (
            <div className="table-responsive">
              <table className="table align-middle table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Thumbnail</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Views</th>
                    <th>Created</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBlogs.map((blog) => (
                    <tr key={blog._id}>
                      <td style={{ minWidth: 100 }}>
                        <img
                          src={blog?.thumbnail?.url || "https://placehold.co/80x60"}
                          alt={blog.title}
                          width="90"
                          height="60"
                          style={{ objectFit: "cover", borderRadius: 10 }}
                        />
                      </td>
                      <td>
                        <div className="fw-semibold">{blog.title}</div>
                        <div className="text-muted small">/{blog.slug}</div>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{blog.category || "Uncategorized"}</span>
                      </td>
                      <td>
                        <span className={`badge ${blog.status === "published" ? "bg-success" : "bg-warning text-dark"}`}>
                          {blog.status}
                        </span>
                      </td>
                      <td>{blog.views ?? 0}</td>
                      <td>{new Date(blog.createdAt).toLocaleDateString()}</td>
                      <td className="text-end">
                        <div className="d-flex justify-content-end gap-2">
                          <Link href={`/admin/blogs/edit/${blog._id}`} className="btn btn-sm btn-outline-dark">
                            Edit
                          </Link>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => deleteBlog(blog._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-5">
              <h5 className="mb-2">No blogs found</h5>
              <p className="text-muted mb-4">Try adjusting your search or create a new blog.</p>
              <Link href="/admin/blogs/create" className="btn btn-primary">
                Create Blog
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
