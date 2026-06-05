"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const Blog = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        const res = await fetch("/api/blogs?limit=3&page=1", { cache: "no-store" });
        const json = await res.json();

        if (!ignore) {
          setItems(json?.success ? json.data ?? [] : []);
        }
      } catch (e) {
        if (!ignore) setItems([]);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return null; // or a skeleton

  return (
    <div className="blog__one section-padding-two pt-0">
      <div className="container">
        <div className="row mb-55">
          <div className="col-xl-12">
            <div className="blog__one-title t-center">
              <span className="subtitle wow fadeInLeft" data-wow-delay=".4s">News & Blog</span>
              <h2 className="wow fadeInRight" data-wow-delay=".6s">Update News & Blogs</h2>
            </div>
          </div>
        </div>

        <div className="row">
          {items.map((blog, id) => {
            const slug = blog.slug || blog._id; // your detail page uses /blog/[slug]
            const img = blog.thumbnail?.url || blog.bannerImage?.url || "/assets/img/blog/default.jpg";
            const title = blog.title || "Untitled Blog";

            return (
              <div className="col-xl-4 col-lg-6 wow fadeInUp" data-wow-delay=".4s" key={slug ?? id}>
                <div className="blog__one-item">
                  <div className="blog__one-item-image">
                    <Link href={`/blog/${slug}`}><img src={img} alt="blog" /></Link>
                  </div>
                  <div className="blog__one-item-content">
                    <h4><Link href={`/blog/${slug}`}>{title}</Link></h4>
                    <Link className="more_btn" href={`/blog/${slug}`}>Read More<i className="flaticon-right-up"></i></Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Blog;