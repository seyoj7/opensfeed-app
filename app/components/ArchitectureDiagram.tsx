"use client";

import { useEffect, useRef, useState } from "react";
import "./ArchitectureDiagram.css";

const MIN_DESKTOP_WIDTH = 960;
const DIAGRAM_HEIGHT = 220;

export function ArchitectureDiagram() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => {
      const width = el.clientWidth;
      if (width <= 0) return;
      setScale(width < MIN_DESKTOP_WIDTH ? width / MIN_DESKTOP_WIDTH : 1);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isScaled = scale < 1;

  return (
    <div
      ref={wrapRef}
      className="arch-diagram-wrap"
      style={{ height: `${DIAGRAM_HEIGHT * scale}px` }}
    >
      <div
        className="arch-canvas"
        style={
          isScaled
            ? {
                width: `${MIN_DESKTOP_WIDTH}px`,
                transform: `scale(${scale})`,
              }
            : { width: "100%" }
        }
      >
        <div className="arch-wire-track" aria-hidden="true">
          <div className="arch-wire-base" />
          <div className="arch-wire-flow" />
          <span className="arch-travel-dot" />
        </div>

        <div className="arch-row">
          <div className="arch-node arch-n1">
            <div className="arch-tag">01 · SOURCE</div>
            <div className="arch-grow">
              <div className="arch-bar">
                <span className="arch-typed">platform.com/post/4821</span>
                <span className="arch-caret" />
              </div>
            </div>
          </div>

          <div className="arch-node arch-n2">
            <div className="arch-tag">02 · FETCHER</div>
            <div className="arch-grow">
              <div className="arch-win">
                <div className="arch-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="arch-ln arch-a" />
                <div className="arch-ln arch-b" />
                <div className="arch-ln arch-c" />
              </div>
            </div>
          </div>

          <div className="arch-node arch-n3">
            <div className="arch-tag">03 · CONTENT</div>
            <div className="arch-grow">
              <div className="arch-frames">
                <div>
                  <small>00:08</small>
                </div>
                <div>
                  <small>00:24</small>
                </div>
                <div>
                  <small>00:41</small>
                </div>
              </div>
              <div className="arch-tr">
                <b>Caption:</b>Quick walkthrough of the new feature
                <br />
                <b>00:12</b>So here&apos;s what changed.
              </div>
            </div>
          </div>

          <div className="arch-node arch-n4">
            <div className="arch-tag">04 · YOUR AI</div>
            <div className="arch-grow">
              <div className="arch-json">
                {"{ "}
                <span className="arch-k">&quot;text&quot;</span>:{" "}
                <span className="arch-s">&quot;...&quot;</span>,
                <br />
                &nbsp;<span className="arch-k">&quot;frames&quot;</span>: 3,
                <br />
                &nbsp;<span className="arch-k">
                  &quot;transcript&quot;
                </span>: <span className="arch-s">&quot;...&quot;</span>
                {" }"}
              </div>
              <div className="arch-ai">The video matches the claim.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
