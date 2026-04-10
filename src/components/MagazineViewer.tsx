"use client";

import { useEffect, useRef, useCallback } from "react";
import type { PageFlip } from "page-flip"; // types provided by src/types/page-flip.d.ts

interface MagazineViewerProps {
  isOpen: boolean;
  onClose: () => void;
  magazineId: string;
  pages: React.ReactNode[];
}

export default function MagazineViewer({
  isOpen,
  onClose,
  pages,
}: MagazineViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageFlipRef = useRef<PageFlip | null>(null);

  const initPageFlip = useCallback(async () => {
    if (!containerRef.current) return;

    // Dynamically import page-flip (client-side only)
    const { PageFlip } = await import("page-flip");

    // Destroy previous instance if any
    if (pageFlipRef.current) {
      pageFlipRef.current.destroy();
      pageFlipRef.current = null;
    }

    const container = containerRef.current;

    pageFlipRef.current = new PageFlip(container, {
      width: 380,
      height: 570,
      size: "stretch",
      drawShadow: true,
      flippingTime: 900,
      usePortrait: true,
      autoSize: true,
      maxShadowOpacity: 0.35,
      showCover: true,
      mobileScrollSupport: true,
      clickEventForward: false,
      useMouseEvents: true,
      swipeDistance: 30,
    });

    // Load pages from DOM children
    pageFlipRef.current.loadFromHTML(
      container.querySelectorAll<HTMLElement>(".page-flip-page")
    );
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Wait for DOM to render before initializing
      const timer = setTimeout(() => {
        initPageFlip();
      }, 80);
      return () => clearTimeout(timer);
    } else {
      if (pageFlipRef.current) {
        pageFlipRef.current.destroy();
        pageFlipRef.current = null;
      }
    }
  }, [isOpen, initPageFlip]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 500,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(20,14,10,0.88)",
        }}
      />

      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close magazine"
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 600,
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--cream)",
          fontSize: "32px",
          lineHeight: 1,
          fontFamily: "var(--font-zilla-slab), Georgia, serif",
          textShadow: "0 2px 6px rgba(0,0,0,0.6)",
          padding: "4px 8px",
        }}
      >
        ×
      </button>

      {/* StPageFlip container */}
      <div
        style={{
          position: "relative",
          zIndex: 510,
          width: "min(760px, 96vw)",
          height: "min(570px, 80vh)",
        }}
      >
        <div ref={containerRef} style={{ width: "100%", height: "100%" }}>
          {pages.map((pageContent, i) => (
            <div
              key={i}
              className="page-flip-page"
              style={{
                backgroundColor: "var(--cream-dark)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {pageContent}
            </div>
          ))}
        </div>
      </div>

      {/* Swipe hint on mobile */}
      <div
        style={{
          position: "fixed",
          bottom: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 600,
          fontFamily: "var(--font-special-elite), 'Courier New', monospace",
          fontSize: "10px",
          color: "rgba(245,240,232,0.45)",
          letterSpacing: "0.12em",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        SWIPE OR CLICK EDGE TO TURN PAGE
      </div>
    </div>
  );
}
