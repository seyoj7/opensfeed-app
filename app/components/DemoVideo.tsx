"use client";

import { useEffect, useRef, useState } from "react";

// Add a clip by adding one line here.
const CLIPS = [
  "/demo-loops/opensfeed-instagram.webm",
  "/demo-loops/opensfeed-x.webm",
  "/demo-loops/opensfeed-reddit.webm",
  "/demo-loops/opensfeed-threads.webm",
];

type DemoVideoProps = {
  className?: string;
};

export default function DemoVideo({ className }: DemoVideoProps) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const failedRef = useRef<Set<number>>(new Set());
  const [inView, setInView] = useState(false);
  const [index, setIndex] = useState(0);

  // Start loading only when the box scrolls into view.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Play whenever the clip changes (autoPlay covers the first load).
  useEffect(() => {
    if (inView) videoRef.current?.play().catch(() => {});
  }, [inView, index]);

  const advance = (from: number) => {
    for (let step = 1; step <= CLIPS.length; step++) {
      const next = (from + step) % CLIPS.length;
      if (!failedRef.current.has(next)) {
        if (next === from) {
          videoRef.current?.play().catch(() => {});
        } else {
          setIndex(next);
        }
        return;
      }
    }
    // Every clip failed: stop rather than spin.
  };

  const nextIndex = (index + 1) % CLIPS.length;

  return (
    <div ref={boxRef} className={className}>
      <video
        ref={videoRef}
        src={inView ? CLIPS[index] : undefined}
        preload={inView ? "auto" : "none"}
        autoPlay
        muted
        playsInline
        onEnded={() => advance(index)}
        onError={() => {
          failedRef.current.add(index);
          advance(index);
        }}
      />
      {/* Preload the next clip while the current one plays. */}
      {inView && CLIPS.length > 1 && (
        <video
          key={CLIPS[nextIndex]}
          src={CLIPS[nextIndex]}
          preload="auto"
          muted
          playsInline
          aria-hidden="true"
          style={{ display: "none" }}
          onError={() => failedRef.current.add(nextIndex)}
        />
      )}
    </div>
  );
}
