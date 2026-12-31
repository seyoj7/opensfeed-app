"use client";

export function SignUpButton({
  className = "cta-primary",
  children = "Get started",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const openSignUp = () => {
    window.dispatchEvent(
      new CustomEvent("opensfeed:open-auth", { detail: "signup" }),
    );
  };

  return (
    <button type="button" className={className} onClick={openSignUp}>
      {children}
    </button>
  );
}
