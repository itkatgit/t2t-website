"use client";

import { useState } from "react";

interface HamburgerNavProps {
  onOpenInfo: () => void;
}

export default function HamburgerNav({ onOpenInfo }: HamburgerNavProps) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <>
      {/* Hamburger button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 200,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "8px",
          display: "flex",
          flexDirection: "column",
          gap: "5px",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              display: "block",
              width: "26px",
              height: "2px",
              backgroundColor: "var(--cream)",
              borderRadius: "1px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.5)",
            }}
          />
        ))}
      </button>

      {/* Backdrop */}
      {open && (
        <div
          onClick={close}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.55)",
            zIndex: 300,
          }}
        />
      )}

      {/* Slide-out drawer */}
      <nav
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(320px, 100vw)",
          backgroundColor: "var(--charcoal-light)",
          zIndex: 400,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          display: "flex",
          flexDirection: "column",
          padding: "24px",
        }}
      >
        {/* Close button */}
        <button
          onClick={close}
          aria-label="Close navigation menu"
          style={{
            alignSelf: "flex-end",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--cream)",
            fontSize: "28px",
            lineHeight: 1,
            padding: "4px",
            fontFamily: "var(--font-zilla-slab), Georgia, serif",
          }}
        >
          ×
        </button>

        {/* Nav links */}
        <ul
          style={{
            listStyle: "none",
            marginTop: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {[
            {
              label: "DONATE",
              href: "https://www.equipnet.org/missionaries/cmeer",
              external: true,
              action: null,
            },
            {
              label: "SCHOLARSHIP",
              href: "#", // {/* PLACEHOLDER: replace # with Equipnet scholarship URL */}
              external: true,
              action: null,
            },
            {
              label: "NEWSLETTER",
              href: "#", // {/* PLACEHOLDER: replace # with Brevo hosted newsletter page URL */}
              external: true,
              action: null,
            },
            {
              label: "INFO",
              href: null,
              external: false,
              action: () => {
                close();
                onOpenInfo();
              },
            },
          ].map((item) =>
            item.action ? (
              <li key={item.label}>
                <button
                  onClick={item.action}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--font-zilla-slab), Georgia, serif",
                    fontWeight: 700,
                    fontSize: "28px",
                    color: "var(--cream)",
                    padding: "12px 0",
                    letterSpacing: "0.04em",
                    textAlign: "left",
                    width: "100%",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.color =
                      "var(--amber)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.color =
                      "var(--cream)")
                  }
                >
                  {item.label}
                </button>
              </li>
            ) : (
              <li key={item.label}>
                <a
                  href={item.href ?? "#"}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={close}
                  style={{
                    display: "block",
                    fontFamily: "var(--font-zilla-slab), Georgia, serif",
                    fontWeight: 700,
                    fontSize: "28px",
                    color: "var(--cream)",
                    textDecoration: "none",
                    padding: "12px 0",
                    letterSpacing: "0.04em",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--amber)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      "var(--cream)")
                  }
                >
                  {item.label}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Footer credit */}
        <div
          style={{
            marginTop: "auto",
            fontFamily: "var(--font-special-elite), 'Courier New', monospace",
            fontSize: "10px",
            color: "rgba(245,240,232,0.4)",
            letterSpacing: "0.08em",
          }}
        >
          Teaching to Transform © 2024
        </div>
      </nav>
    </>
  );
}
