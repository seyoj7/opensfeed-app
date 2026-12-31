import Image from "next/image";
import logo from "../../public/logo.png";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="site-footer-inner">
        <div className="site-footer-left">
          <Image
            src={logo}
            alt="Opensfeed"
            width={18}
            height={18}
            className="site-footer-logo-img"
          />
          <span className="site-footer-copy">© 2026 Opensfeed</span>
        </div>

        <span className="site-footer-tagline">
          Give your AI access to the source.
        </span>

        <div className="site-footer-right">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="site-footer-icon"
          >
            <span
              className="icon-mask"
              style={{
                width: 16,
                height: 16,
                WebkitMaskImage: "url(/SVGs/github.svg)",
                maskImage: "url(/SVGs/github.svg)",
              }}
              aria-hidden="true"
            />
          </a>
          <a href="mailto:support@opensfeed.com" className="site-footer-link">
            <span>Get support</span>
            <span
              className="icon-mask"
              style={{
                width: 14,
                height: 14,
                WebkitMaskImage: "url(/SVGs/arrow-up-right.svg)",
                maskImage: "url(/SVGs/arrow-up-right.svg)",
              }}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
