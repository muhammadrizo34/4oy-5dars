import { useState } from "react";
import "./App.css";

/*
  Rasm qo'yish ixtiyoriy: public/images/ ichiga technology.jpg,
  productivity.jpg, design.jpg qo'ying. Bo'lmasa, gradient fon ko'rinadi.
*/
const categories = ["All", "Technology", "Productivity", "Design"];

const posts = [
  {
    id: 1, category: "Technology", date: "Nov 20, 2025",
    title: "The Future of Web Development",
    excerpt: "Exploring the latest trends and technologies shaping the future of web development in 2024.",
  },
  {
    id: 2, category: "Productivity", date: "Nov 18, 2025",
    title: "Mastering Productivity",
    excerpt: "Proven strategies and tools to boost your productivity and achieve your goals faster.",
  },
  {
    id: 3, category: "Design", date: "Nov 15, 2025",
    title: "Design Principles That Matter",
    excerpt: "Essential design principles every creator should know to build stunning user experiences.",
  },
  {
    id: 4, category: "Technology", date: "Nov 12, 2025",
    title: "Building Scalable Applications",
    excerpt: "Learn how to architect and build applications that can scale to millions of users.",
  },
  {
    id: 5, category: "Productivity", date: "Nov 10, 2025",
    title: "The Art of Remote Work",
    excerpt: "Tips and best practices for thriving in a remote work environment.",
  },
  {
    id: 6, category: "Design", date: "Nov 8, 2025",
    title: "Color Theory in Digital Design",
    excerpt: "Understanding how color affects user perception and behavior in digital products.",
  },
];

const Icon = ({ children, size = 16 }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true"
  >
    {children}
  </svg>
);

const PenIcon = ({ size }) => (
  <Icon size={size}>
    <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.4 2.6a1 1 0 0 1 3 3l-9 9a2 2 0 0 1-.9.5l-2.9.8a.5.5 0 0 1-.6-.6l.8-2.9a2 2 0 0 1 .5-.9z" />
  </Icon>
);

function Logo() {
  return (
    <a href="#" className="logo">
      <PenIcon size={20} />
      <span>Blogify</span>
    </a>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const q = query.trim().toLowerCase();
  const visible = posts.filter(
    (p) =>
      (active === "All" || p.category === active) &&
      (p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))
  );

  return (
    <>
      {/* ===== Header ===== */}
      <header className="header">
        <div className="container header__inner">
          <Logo />
          <nav className="nav" aria-label="Asosiy menyu">
            <a href="#">Home</a>
            <a href="#">Posts</a>
            <a href="#" className="btn btn--sm">Login</a>
          </nav>
        </div>
      </header>

      <main>
        {/* ===== Hero ===== */}
        <section className="hero">
          <div className="container hero__inner">
            <h1>Explore Our Posts</h1>
            <p>Discover amazing content from talented writers across various topics</p>

            <label className="search">
              <span className="search__icon">
                <Icon size={16}>
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </Icon>
              </span>
              <input
                type="search"
                placeholder="Search posts..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Postlarni qidirish"
              />
            </label>
          </div>
        </section>

        {/* ===== Posts ===== */}
        <section className="posts">
          <div className="container">
            <div className="tabs" role="tablist" aria-label="Kategoriyalar">
              {categories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active === c}
                  className={`tab ${active === c ? "tab--active" : ""}`}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="empty">Post topilmadi. Boshqa so'z yoki kategoriyani sinab ko'ring.</p>
            ) : (
              <div className="grid">
                {visible.map((p) => {
                  const key = p.category.toLowerCase();
                  return (
                    <article key={p.id} className="card">
                      <div
                        className={`card__thumb thumb--${key}`}
                        style={{ "--img": `url(/images/${key}.jpg)` }}
                      >
                        <span className="badge">{p.category}</span>
                      </div>
                      <div className="card__body">
                        <span className="card__date">
                          <Icon size={13}>
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                          </Icon>
                          {p.date}
                        </span>
                        <h3>{p.title}</h3>
                        <p>{p.excerpt}</p>
                        <a href="#" className="more">
                          Read more
                          <Icon size={13}>
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </Icon>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <Logo />
              <p>
                Create, read, and inspire. Discover amazing stories written by
                talented creators from around the world.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Posts</a></li>
                <li><a href="#">Login</a></li>
              </ul>
            </div>

            <div>
              <h4>Connect</h4>
              <div className="social">
                <a href="#" aria-label="Twitter">
                  <Icon size={18}>
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </Icon>
                </a>
                <a href="#" aria-label="GitHub">
                  <Icon size={18}>
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5-2.6-.5-5.4-.5-8 0C6 2 5 2 5 2c-.3 1.1-.3 2.3 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1.1-.9 1.7-.2.6-.2 1.2-.1 1.8v4" />
                    <path d="M9 18c-4.5 2-5-2-7-2" />
                  </Icon>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <Icon size={18}>
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </Icon>
                </a>
              </div>
            </div>
          </div>

          <p className="footer__copy">© {new Date().getFullYear()} Blogify. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
