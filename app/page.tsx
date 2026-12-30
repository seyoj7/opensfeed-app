import { Navbar } from "./components/Navbar";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import DemoVideo from "./components/DemoVideo";
import PixelBlast from "./components/PixelBlast";
import "./page.css";

export default function Home() {
  return (
    <div className="home-shell">
      <Navbar />

      <main className="home-main">
        <section className="hero">
          <div className="hero-background">
            <PixelBlast
              variant="square"
              pixelSize={3}
              color="#A387C2"
              patternScale={2}
              patternDensity={0.7}
              softness={0.65}
              glow={0.12}
              speed={0}
              twinkle={0}
              drift={0}
              intro={false}
              hoverEffect="reveal"
              enableRipples
              edgeFade={0.25}
              transparent={true}
              lightMode={false}
            />
          </div>

          <div className="hero-inner">
            <h1 className="hero-heading">
              <span className="hero-heading-strong">Give your AI</span>
              <span className="hero-heading-muted">access to the source.</span>
            </h1>

            <p className="hero-subtitle">
              Opensfeed gives your AI the real data behind the link. Everything
              that was said, shown and shared, ready for your AI to read.
            </p>

            <div className="hero-actions" id="get-started">
              <a href="#preview" className="cta-primary">
                Start reading
              </a>
              <a href="#sources" className="cta-secondary">
                Explore sources
              </a>
            </div>
          </div>
        </section>

        <section
          className="demo-section"
          id="preview"
          aria-label="Opensfeed demo"
        >
          <div className="demo-copy">
            <p className="section-label">Demo</p>
            <h2 className="demo-heading">Paste a link. Ask anything.</h2>
            <p className="demo-subtitle">
              Your AI reads the post, watches the video and answers.
            </p>
            <ul className="demo-features">
              <li className="demo-feature-row">
                <span className="demo-feature-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                </span>
                <div className="demo-feature-text">
                  <span className="demo-feature-title">Just paste the link</span>
                  <span className="demo-feature-subtitle">
                    We grab the caption and the video for you.
                  </span>
                </div>
                <span className="demo-feature-value">Instant</span>
              </li>

              <li className="demo-feature-row">
                <span className="demo-feature-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="14" rx="2" />
                    <path d="M8 20h8" />
                    <path d="M12 18v2" />
                  </svg>
                </span>
                <div className="demo-feature-text">
                  <span className="demo-feature-title">Any MCP client</span>
                  <span className="demo-feature-subtitle">
                    Claude, Cursor, VS Code
                  </span>
                </div>
                <span className="demo-feature-value">Works</span>
              </li>

              <li className="demo-feature-row">
                <span className="demo-feature-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <ellipse cx="12" cy="5" rx="8" ry="3" />
                    <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
                    <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
                  </svg>
                </span>
                <div className="demo-feature-text">
                  <span className="demo-feature-title">
                    Every frame, every word
                  </span>
                  <span className="demo-feature-subtitle">
                    Video frames and a full transcript, not just text.
                  </span>
                </div>
                <span className="demo-feature-value">Included</span>
              </li>
            </ul>
          </div>

          <DemoVideo className="demo-video" />
        </section>

        <section
          className="architecture-section"
          id="architecture"
          aria-label="Architecture"
        >
          <p className="section-label">Architecture</p>
          <h2 className="architecture-heading">How one link reaches your AI</h2>
          <ArchitectureDiagram />
        </section>

        <section
          className="platforms-section"
          id="platforms"
          aria-label="Supported platforms"
        >
          <p className="section-label">Platforms</p>
          <h2 className="platforms-heading">Follow sources wherever you read</h2>
          <p className="platforms-subtitle">
            RSS feeds, independent blogs, and email newsletters in one calm
            stream—built for the open web.
          </p>

          <div className="platforms-grid">
            <article className="platform-card">
              <div className="platform-logo" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <h3 className="platform-name">X</h3>
              <p className="platform-description">
                Posts, threads, quotes, and attached media.
              </p>
            </article>

            <article className="platform-card">
              <div className="platform-logo" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <h3 className="platform-name">Instagram</h3>
              <p className="platform-description">
                Reels, posts, captions, and video transcripts.
              </p>
            </article>

            <article className="platform-card">
              <div className="platform-logo" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm5.84 11.28a1.52 1.52 0 0 1-.46 1.07 3.68 3.68 0 0 1 .08.73c0 2.71-2.46 4.92-5.48 4.92s-5.48-2.21-5.48-4.92a3.6 3.6 0 0 1 .07-.69 1.52 1.52 0 1 1 1.65-2.46 7.31 7.31 0 0 1 3.36-.97l.63-2.96a.33.33 0 0 1 .39-.25l2.06.44a1.08 1.08 0 1 1-.14.66l-1.84-.39-.56 2.65a7.29 7.29 0 0 1 3.32.97 1.52 1.52 0 0 1 2.38 1.2Zm-8.22-.28a1.05 1.05 0 1 0 1.05 1.05A1.05 1.05 0 0 0 9.62 13Zm4.76 0a1.05 1.05 0 1 0 1.05 1.05A1.05 1.05 0 0 0 14.38 13Zm.25 3.41a.32.32 0 0 0-.45 0 3.74 3.74 0 0 1-4.36 0 .32.32 0 1 0-.4.5 4.35 4.35 0 0 0 5.16 0 .32.32 0 0 0 .05-.5Z" />
                </svg>
              </div>
              <h3 className="platform-name">Reddit</h3>
              <p className="platform-description">
                Posts, media, links, and comment threads.
              </p>
            </article>

            <article className="platform-card">
              <div className="platform-logo" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16.7 12.6c-.2-3.4-2-5.4-4.7-5.4-1.7 0-3.1.8-3.8 2.1" />
                  <path d="M16.7 12.6c1.6.7 2.5 2 2.5 3.6 0 2.9-2.7 5.1-6.9 5.1-4.6 0-7.6-2.9-7.6-8.4 0-5.4 3.1-9.4 7.7-9.4 3.3 0 5.7 1.6 6.7 4.4" />
                  <path d="M15.4 13.7c-.5-1.1-1.7-1.6-3.2-1.6-1.9 0-3.1.9-3.1 2.2 0 1.3 1 2.1 2.5 2.1 2.2 0 3.6-1.5 3.8-3.8" />
                </svg>
              </div>
              <h3 className="platform-name">Threads</h3>
              <p className="platform-description">
                Posts, reply chains, and attached media.
              </p>
            </article>

            <article className="platform-card platform-card-muted">
              <div className="platform-logo-group" aria-hidden="true">
                <span className="platform-logo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77A26.1 26.1 0 0 0 2 12a26.1 26.1 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.1 26.1 0 0 0 22 12a26.1 26.1 0 0 0-.42-4.81ZM10 15V9l5.2 3Z" />
                  </svg>
                </span>
                <span className="platform-logo">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M20.66 4.72 3.36 11.4c-.79.31-.78 1.44.01 1.73l4.38 1.61 1.69 5.34c.23.73 1.15.96 1.7.43l2.44-2.36 4.49 3.3c.65.48 1.57.12 1.73-.67l2.58-14.69c.15-.87-.7-1.57-1.72-1.37Zm-3.17 3.8-7.43 6.69a.5.5 0 0 0-.16.32l-.27 2.4a.25.25 0 0 1-.49.04l-1-3.17a.5.5 0 0 1 .2-.57l8.84-5.95c.2-.13.43.13.31.24Z" />
                  </svg>
                </span>
              </div>
              <div className="platform-title-row">
                <h3 className="platform-name">YouTube &amp; Telegram</h3>
                <span className="platform-badge">Coming soon</span>
              </div>
              <p className="platform-description">
                Support for videos, channels, and public posts is on the way.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
