import Link from "next/link";
import "./Navbar.css";

export function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-brand" aria-label="Opensfeed home">
          <svg
            className="site-brand-mark"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="6"
              fill="#f5f6f8"
              fillOpacity="0.1"
              stroke="currentColor"
              strokeOpacity="0.24"
              strokeWidth="1.25"
            />
            <circle cx="8" cy="16" r="1.75" fill="#f5f6f8" />
            <path
              d="M7.5 11.5C10.2614 11.5 12.5 13.7386 12.5 16.5"
              stroke="#a78bfa"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M7.5 7.5C12.4706 7.5 16.5 11.5294 16.5 16.5"
              stroke="#f5f6f8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="site-brand-name">opensfeed</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#features" className="site-nav-link">
            Features
          </a>
          <a href="#sources" className="site-nav-link">
            Sources
          </a>
          <a href="#preview" className="site-nav-link">
            Preview
          </a>
          <a href="#docs" className="site-nav-link">
            Docs
          </a>
        </nav>

        <div className="site-header-actions">
          <a href="#get-started" className="site-header-cta">
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
