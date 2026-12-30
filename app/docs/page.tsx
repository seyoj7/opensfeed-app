import Link from "next/link";
import { Navbar } from "../components/Navbar";
import "./page.css";

export default function DocsPage() {
  return (
    <div className="docs-shell">
      <Navbar />

      <main className="docs-main">
        <div className="docs-card">
          <p className="section-label">Documentation</p>
          <h1 className="docs-title">Docs are coming soon</h1>
          <p className="docs-subtitle">
            We&apos;re putting together guides for connecting feeds, importing
            OPML bundles, and organizing your Opensfeed stream.
          </p>
          <Link href="/" className="docs-back-link">
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
