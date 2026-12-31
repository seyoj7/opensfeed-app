import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { HeroActions } from "./components/HeroActions";
import { SignUpButton } from "./components/SignUpButton";
import DemoVideo from "./components/DemoVideo";
import PixelBlast from "./components/PixelBlast";
import "./page.css";

const PIXEL_BLAST_PROPS = {
  variant: "square",
  pixelSize: 3,
  patternScale: 2,
  patternDensity: 0.7,
  softness: 0.65,
  glow: 0.12,
  speed: 0,
  twinkle: 0,
  drift: 0,
  intro: false,
  hoverEffect: "reveal",
  enableRipples: true,
  edgeFade: 0.25,
  transparent: true,
  lightMode: false,
} as const;

export default function Home() {
  return (
    <div className="home-shell">
      <Navbar />

      <main className="home-main">
        <section className="hero">
          <div className="hero-background">
            <PixelBlast {...PIXEL_BLAST_PROPS} color="#A387C2" />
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

            <HeroActions />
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
                  <span
                    className="icon-mask"
                    style={{
                      width: 18,
                      height: 18,
                      WebkitMaskImage: "url(/SVGs/link.svg)",
                      maskImage: "url(/SVGs/link.svg)",
                    }}
                  />
                </span>
                <div className="demo-feature-text">
                  <span className="demo-feature-title">
                    Just paste the link
                  </span>
                  <span className="demo-feature-subtitle">
                    We grab the caption and the video for you.
                  </span>
                </div>
                <span className="demo-feature-value">Instant</span>
              </li>

              <li className="demo-feature-row">
                <span className="demo-feature-icon" aria-hidden="true">
                  <span
                    className="icon-mask"
                    style={{
                      width: 18,
                      height: 18,
                      WebkitMaskImage: "url(/SVGs/monitor.svg)",
                      maskImage: "url(/SVGs/monitor.svg)",
                    }}
                  />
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
                  <span
                    className="icon-mask"
                    style={{
                      width: 18,
                      height: 18,
                      WebkitMaskImage: "url(/SVGs/database.svg)",
                      maskImage: "url(/SVGs/database.svg)",
                    }}
                  />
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
          <h2 className="platforms-heading">Your AI follows the link.</h2>

          <div className="platforms-bar">
            <div className="platforms-cell">
              <span
                className="platforms-cell-logo icon-mask"
                style={{
                  width: 18,
                  height: 18,
                  WebkitMaskImage: "url(/SVGs/x.svg)",
                  maskImage: "url(/SVGs/x.svg)",
                }}
                aria-hidden="true"
              />
              <span className="platforms-cell-name">X</span>
            </div>

            <div className="platforms-cell">
              <span
                className="platforms-cell-logo icon-mask"
                style={{
                  width: 18,
                  height: 18,
                  WebkitMaskImage: "url(/SVGs/instagram.svg)",
                  maskImage: "url(/SVGs/instagram.svg)",
                }}
                aria-hidden="true"
              />
              <span className="platforms-cell-name">Instagram</span>
            </div>

            <div className="platforms-cell">
              <span
                className="platforms-cell-logo icon-mask"
                style={{
                  width: 18,
                  height: 18,
                  WebkitMaskImage: "url(/SVGs/reddit.svg)",
                  maskImage: "url(/SVGs/reddit.svg)",
                }}
                aria-hidden="true"
              />
              <span className="platforms-cell-name">Reddit</span>
            </div>

            <div className="platforms-cell">
              <span
                className="platforms-cell-logo icon-mask"
                style={{
                  width: 18,
                  height: 18,
                  WebkitMaskImage: "url(/SVGs/threads.svg)",
                  maskImage: "url(/SVGs/threads.svg)",
                }}
                aria-hidden="true"
              />
              <span className="platforms-cell-name">Threads</span>
            </div>

            <div className="platforms-cell platforms-cell-soon">
              <span
                className="platforms-cell-logo icon-mask"
                style={{
                  width: 18,
                  height: 18,
                  WebkitMaskImage: "url(/SVGs/telegram.svg)",
                  maskImage: "url(/SVGs/telegram.svg)",
                }}
                aria-hidden="true"
              />
              <div className="platforms-cell-text">
                <span className="platforms-cell-name">Telegram</span>
                <span className="platforms-cell-soon-label">Soon</span>
              </div>
            </div>

            <div className="platforms-cell platforms-cell-soon">
              <span
                className="platforms-cell-logo icon-mask"
                style={{
                  width: 18,
                  height: 18,
                  WebkitMaskImage: "url(/SVGs/github.svg)",
                  maskImage: "url(/SVGs/github.svg)",
                }}
                aria-hidden="true"
              />
              <div className="platforms-cell-text">
                <span className="platforms-cell-name">GitHub</span>
                <span className="platforms-cell-soon-label">Soon</span>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section" aria-label="Get started">
          <div className="cta-panel">
            <div className="cta-panel-background">
              <PixelBlast {...PIXEL_BLAST_PROPS} color="#8a8a8a" />
            </div>

            <div className="cta-panel-content">
              <h2 className="cta-panel-heading">Start with one link.</h2>
              <p className="cta-panel-subtitle">
                Connect Opensfeed to your AI, paste a post, and let it read the
                whole thing.
              </p>
              <SignUpButton className="cta-primary">Get started</SignUpButton>
              <p className="cta-panel-note">
                Works with X, Instagram, Reddit and Threads.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
