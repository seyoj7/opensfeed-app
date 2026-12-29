import { Navbar } from "./components/Navbar";
import PixelBlast from "./components/PixelBlast";
import "./page.css";

const sampleChannels = [
  { name: "All Feeds", count: 24, active: true },
  { name: "Engineering", count: 9, active: false },
  { name: "Design Systems", count: 6, active: false },
  { name: "Open Web", count: 5, active: false },
  { name: "Newsletters", count: 4, active: false },
];

const sampleEntries = [
  {
    source: "Local-First Weekly",
    time: "12m ago",
    title: "Why simple chronological feeds still beat opaque ranking loops",
    excerpt:
      "A look at how predictable reading queues lower fatigue and help teams stay current without checking ten tabs.",
  },
  {
    source: "CSS Craft Notes",
    time: "1h ago",
    title: "Fluid typography and container queries in modern reading layouts",
    excerpt:
      "Balancing comfortable line length, generous vertical rhythm, and dark-surface contrast across screen sizes.",
  },
  {
    source: "Open Protocol Dispatch",
    time: "3h ago",
    title: "Portable OPML bundles and owning your subscription graph",
    excerpt:
      "Export, version, and share curated source lists with zero platform lock-in.",
  },
];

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
              <span className="hero-heading-strong">Opensfeed</span>
              <span className="hero-heading-muted">Curated Into One</span>
              <span className="hero-heading-muted">Calm Stream</span>
            </h1>

            <p className="hero-subtitle">
              Bring RSS feeds, independent blogs, and newsletters together in a
              single focused reader. No algorithms, no clutter—just the sources
              you choose.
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

        <section className="preview-section" id="preview" aria-label="Feed reader preview">
          <div className="preview-glow" aria-hidden="true" />
          <div className="preview-frame">
            <div className="preview-topbar">
              <div className="preview-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="preview-topbar-label">opensfeed / inbox</span>
              <span className="preview-topbar-meta">24 unread</span>
            </div>

            <div className="preview-body">
              <aside className="preview-sidebar" id="sources">
                <p className="preview-sidebar-title">Channels</p>
                <ul className="preview-channel-list">
                  {sampleChannels.map((channel) => (
                    <li
                      key={channel.name}
                      className={`preview-channel-item${channel.active ? " is-active" : ""}`}
                    >
                      <span>{channel.name}</span>
                      <span className="preview-channel-count">{channel.count}</span>
                    </li>
                  ))}
                </ul>
              </aside>

              <div className="preview-feed" id="features">
                {sampleEntries.map((entry) => (
                  <article key={entry.title} className="preview-entry">
                    <div className="preview-entry-meta">
                      <span className="preview-entry-source">{entry.source}</span>
                      <span className="preview-entry-time">{entry.time}</span>
                    </div>
                    <h2 className="preview-entry-title">{entry.title}</h2>
                    <p className="preview-entry-excerpt">{entry.excerpt}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="platforms-section"
          id="platforms"
          aria-label="Supported platforms"
        >
          <p className="platforms-eyebrow">Platforms</p>
          <h2 className="platforms-heading">Follow sources wherever you read</h2>
          <p className="platforms-subtitle">
            RSS feeds, independent blogs, and email newsletters in one calm
            stream—built for the open web.
          </p>
        </section>
      </main>
    </div>
  );
}
