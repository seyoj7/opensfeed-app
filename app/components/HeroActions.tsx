"use client";

import Link from "next/link";

export function HeroActions() {
  const openSignUp = () => {
    window.dispatchEvent(
      new CustomEvent("opensfeed:open-auth", { detail: "signup" })
    );
  };

  return (
    <div className="hero-actions" id="get-started">
      <button type="button" className="cta-primary" onClick={openSignUp}>
        Get started
      </button>
      <Link href="/connect" className="cta-secondary">
        Connect your AI
      </Link>
    </div>
  );
}
