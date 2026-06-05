"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
const navLinks = [
  { href: "/admin/blogs", label: "All Blogs", icon: "fa-solid fa-newspaper" },
  { href: "/admin/blogs/create", label: "Create Blog", icon: "fa-solid fa-pencil-alt" },
];
export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const handleLogout = async () => {
    await fetch("/api/admin/logout", {
      method: "POST",
    });
    router.push("/admin/login");
  };
  return (
    <div className="d-flex min-vh-100 bg-white">
      <aside
        className="d-flex flex-column justify-content-between text-white p-4"
        style={{
          width: 300,
          minHeight: "100vh",
          background: "linear-gradient(180deg, #101828 0%, #14253d 100%)",
          borderRight: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div>
          <div className="mb-5">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center" style={{ width: 48, height: 48 }}>
                <span className="fw-bold">B</span>
              </div>
              <div>
                <p className="mb-1 small text-white-50">Admin Panel</p>
              </div>
            </div>
            <p className="small text-white-75">
              Manage blogs with a clean admin console.
            </p>
          </div>
          <div className="mb-4 p-3 rounded-4" style={{ background: "rgba(255, 255, 255, 0.05)" }}>
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center" style={{ width: 42, height: 42 }}>
                <i className="fa-solid fa-user text-white"></i>
              </div>
              <div>
                <p className="mb-1 small text-white-50">Signed in as</p>
                <p className="mb-0 fw-semibold">Administrator</p>
              </div>
            </div>
          </div>
          <nav className="nav flex-column gap-2">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`d-flex align-items-center gap-3 rounded-3 px-3 py-2 text-decoration-none ${isActive ? "bg-white text-dark" : "text-white-75"}`}
                  style={{ transition: "background-color 0.2s ease" }}
                >
                  <i className={`${item.icon} ${isActive ? "text-primary" : "text-white-50"}`} style={{ width: 24 }}></i>
                  <span className="flex-grow-1">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div>
          <button
            onClick={handleLogout}
            className="btn btn-outline-light w-100 rounded-4 py-2"
            type="button"
          >
            <i className="fa-solid fa-right-from-bracket me-2"></i>
            Logout
          </button>
          <div className="mt-4 px-3 py-3 rounded-4" style={{ background: "rgba(255, 255, 255, 0.05)" }}>
            <p className="mb-1 small text-white-50">Quick tips</p>
            <p className="mb-0 small text-white-75">
              Keep content fresh and review site updates regularly.
            </p>
          </div>
        </div>
      </aside>
      <main className="flex-grow-1 bg-light p-4" style={{ minHeight: "100vh" }}>
        {children}
      </main>
    </div>
  );
}
