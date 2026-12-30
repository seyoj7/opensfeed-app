"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../../public/logo.png";
import "./Navbar.css";

type AuthModalMode = "signin" | "signup" | null;

export function Navbar() {
  const [modalMode, setModalMode] = useState<AuthModalMode>(null);

  useEffect(() => {
    const handleOpenAuth = (event: Event) => {
      const mode = (event as CustomEvent<AuthModalMode>).detail;
      setModalMode(mode === "signin" ? "signin" : "signup");
    };

    window.addEventListener("opensfeed:open-auth", handleOpenAuth);
    return () => {
      window.removeEventListener("opensfeed:open-auth", handleOpenAuth);
    };
  }, []);

  useEffect(() => {
    if (!modalMode) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalMode(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalMode]);

  const closeModal = () => setModalMode(null);
  const isSignUp = modalMode === "signup";

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="site-brand" aria-label="Opensfeed home">
            <Image
              src={logo}
              alt=""
              width={32}
              height={32}
              className="site-brand-mark"
              priority
            />
            <span className="site-brand-name">opensfeed</span>
          </Link>

          <nav className="site-nav" aria-label="Primary navigation">
            <Link href="/#architecture" className="site-nav-link">
              Architecture
            </Link>
            <Link href="/#platforms" className="site-nav-link">
              Platforms
            </Link>
            <Link href="/connect" className="site-nav-link">
              Connect
            </Link>
            <Link href="/docs" className="site-nav-link">
              Docs
            </Link>
          </nav>

          <div className="site-header-actions">
            <button
              type="button"
              className="site-header-btn site-header-btn-outline"
              onClick={() => setModalMode("signin")}
            >
              Sign in
            </button>
            <button
              type="button"
              className="site-header-btn site-header-cta"
              onClick={() => setModalMode("signup")}
            >
              Sign up
            </button>
          </div>
        </div>
      </header>

      {modalMode && (
        <div
          className="auth-modal-backdrop"
          onClick={closeModal}
          role="presentation"
        >
          <div
            className="auth-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="auth-modal-close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <h2 className="auth-modal-title" id="auth-modal-title">
              {isSignUp ? "Create your account" : "Sign in to Opensfeed"}
            </h2>
            <p className="auth-modal-subtitle">
              {isSignUp
                ? "Start curating your calm reading stream."
                : "Welcome back. Enter your details to continue."}
            </p>

            <button type="button" className="auth-google-btn">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.3-2.04 3.01l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.47 0-.72-.06-1.42-.19-2.1H12z"
                />
                <path
                  fill="#34A853"
                  d="M12 22c2.75 0 5.06-.91 6.75-2.47l-3.3-2.56c-.91.61-2.08.98-3.45.98-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0012 22z"
                />
                <path
                  fill="#4A90E2"
                  d="M6.3 13.75A5.99 5.99 0 016 12c0-.61.11-1.2.3-1.75V7.61H2.89A10 10 0 002 12c0 1.61.39 3.14 1.07 4.39l3.23-2.64z"
                />
                <path
                  fill="#FBBC05"
                  d="M12 6.05c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 2.99 14.74 2 12 2A10 10 0 002.89 7.61l3.41 2.64C7.1 7.84 9.35 6.05 12 6.05z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="auth-divider" aria-hidden="true">
              <span>or</span>
            </div>

            <form
              className="auth-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="auth-field">
                <label htmlFor="auth-email" className="auth-label">
                  Email
                </label>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  className="auth-input"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password" className="auth-label">
                  Password
                </label>
                <input
                  id="auth-password"
                  name="password"
                  type="password"
                  className="auth-input"
                  placeholder="Enter your password"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                />
              </div>

              <button type="submit" className="auth-submit-btn">
                {isSignUp ? "Create account" : "Sign in"}
              </button>
            </form>

            <p className="auth-switch">
              {isSignUp ? (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="auth-switch-link"
                    onClick={() => setModalMode("signin")}
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    className="auth-switch-link"
                    onClick={() => setModalMode("signup")}
                  >
                    Sign up
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
