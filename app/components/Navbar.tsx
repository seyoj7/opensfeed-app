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
              <span
                className="icon-mask"
                style={{
                  width: 18,
                  height: 18,
                  WebkitMaskImage: "url(/SVGs/close.svg)",
                  maskImage: "url(/SVGs/close.svg)",
                }}
                aria-hidden="true"
              />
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
              <img
                src="/SVGs/google.svg"
                width={18}
                height={18}
                alt=""
                aria-hidden="true"
              />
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
