import Link from "next/link";
import { SignUpButton } from "./SignUpButton";

export function HeroActions() {
  return (
    <div className="hero-actions" id="get-started">
      <SignUpButton className="cta-primary">Get started</SignUpButton>
      <Link href="/connect" className="cta-secondary">
        Connect your AI
      </Link>
    </div>
  );
}
