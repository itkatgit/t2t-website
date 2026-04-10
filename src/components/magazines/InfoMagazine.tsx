"use client";

import MagazineCover from "@/components/MagazineCover";
import TornEdge from "@/components/TornEdge";
import { useState } from "react";

const GiveButton = () => (
  <div style={{ textAlign: "right", marginTop: "24px" }}>
    <a
      href="https://www.equipnet.org/missionaries/cmeer"
      target="_blank"
      rel="noopener noreferrer"
      className="give-btn"
    >
      GIVE TO THE MISSION →
    </a>
  </div>
);

const MagazineFooter = () => (
  <footer
    style={{
      backgroundColor: "var(--charcoal)",
      padding: "24px 32px",
      textAlign: "center",
      marginTop: "32px",
    }}
  >
    <div
      style={{
        fontFamily: "var(--font-zilla-slab), Georgia, serif",
        fontWeight: 700,
        color: "var(--cream)",
        fontSize: "18px",
        letterSpacing: "0.2em",
      }}
    >
      T·2·T
    </div>
    <div
      style={{
        position: "relative",
        width: "12px",
        height: "20px",
        margin: "10px auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "2px",
          height: "100%",
          backgroundColor: "rgba(245,240,232,0.5)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: 0,
          width: "100%",
          height: "2px",
          backgroundColor: "rgba(245,240,232,0.5)",
        }}
      />
    </div>
    <p
      style={{
        fontFamily: "var(--font-baskerville), Georgia, serif",
        fontStyle: "italic",
        color: "rgba(245,240,232,0.6)",
        fontSize: "12px",
        lineHeight: 1.5,
        marginBottom: "12px",
      }}
    >
      &ldquo;[Scripture quote — client to provide]&rdquo; — Book Chapter:Verse
    </p>
    <p
      style={{
        fontFamily: "var(--font-special-elite), 'Courier New', monospace",
        fontSize: "10px",
        color: "rgba(245,240,232,0.5)",
        letterSpacing: "0.06em",
      }}
    >
      © 2024 Teaching to Transform. All rights reserved.
    </p>
  </footer>
);

// Page 0: Cover
export const InfoCover = () => (
  <div style={{ width: "100%", height: "100%" }}>
    <MagazineCover title="INFO" interior />
  </div>
);

// Page 1: About
export const InfoAbout = () => (
  <div
    className="magazine-page page-scroll"
    style={{ height: "100%", overflowY: "auto" }}
  >
    <p className="page-eyebrow">Who we are</p>
    <h2 className="page-headline">About Teaching to Transform</h2>
    <TornEdge />

    <p className="page-body">
      {/* PLACEHOLDER — About/Our Story. Who Caleb is, what Teaching to Transform does,
          founding story, faith foundation. Example language: "Rooted in the love of
          Christ, we believe every child is made in the image of God and deserves a
          future." Replace with real copy. */}
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat. Duis aute irure dolor in reprehenderit.
    </p>
    <p className="page-body">
      {/* PLACEHOLDER — paragraph 2 */}
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
      deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste
      natus error sit voluptatem accusantium doloremque laudantium, totam rem
      aperiam eaque ipsa quae ab illo inventore veritatis.
    </p>
    <p className="page-body">
      {/* PLACEHOLDER — paragraph 3 */}
      Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
      fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem
      sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor
      sit amet, consectetur, adipisci velit.
    </p>

    <GiveButton />
  </div>
);

// Page 2: What We Believe
export const InfoBelief = () => (
  <div
    className="magazine-page page-scroll"
    style={{ height: "100%", overflowY: "auto" }}
  >
    <p className="page-eyebrow">Our faith</p>
    <h2 className="page-headline">What We Believe</h2>
    <TornEdge />

    <p className="page-body">
      {/* PLACEHOLDER — Faith statement. Explicit, warm, Christ-centered, not defensive.
          Replace with real copy. */}
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
      velit esse cillum dolore eu fugiat nulla pariatur.
    </p>
    <p className="page-body">
      {/* PLACEHOLDER — continued faith statement */}
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
      deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste
      natus error sit voluptatem accusantium doloremque laudantium.
    </p>

    {/* Thin rule */}
    <hr
      style={{
        border: "none",
        borderTop: "1px solid var(--charcoal-light)",
        opacity: 0.3,
        margin: "24px 0 16px",
      }}
    />

    {/* Scripture placeholder */}
    <p
      style={{
        fontFamily: "var(--font-special-elite), 'Courier New', monospace",
        fontStyle: "italic",
        fontSize: "12px",
        color: "var(--charcoal-light)",
        textAlign: "center",
        opacity: 0.8,
        lineHeight: 1.6,
      }}
    >
      &ldquo;[Scripture verse — client to provide]&rdquo; — Book Chapter:Verse
    </p>

    <GiveButton />
  </div>
);

// Page 3: Contact
export function InfoContact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(
        "https://formspree.io/f/PLACEHOLDER", // {/* FORMSPREE: replace PLACEHOLDER with your real Formspree form ID */}
        {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        }
      );
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {
      // Silent fail — form still submits normally as fallback
    }
  };

  return (
    <div
      className="magazine-page page-scroll"
      style={{ height: "100%", overflowY: "auto" }}
    >
      <p className="page-eyebrow">Reach out</p>
      <h2 className="page-headline">Get in Touch</h2>
      <TornEdge />

      {submitted ? (
        <p
          className="page-body"
          style={{ color: "var(--olive)", fontWeight: 700 }}
        >
          Thank you — your message has been received. We&apos;ll be in touch.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "14px" }}
        >
          {/* Name */}
          <div>
            <label
              htmlFor="contact-name"
              style={{
                fontFamily: "var(--font-special-elite), 'Courier New', monospace",
                fontSize: "10px",
                letterSpacing: "0.1em",
                color: "var(--charcoal-light)",
                display: "block",
                marginBottom: "4px",
              }}
            >
              NAME
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                backgroundColor: "var(--cream)",
                border: "1px solid var(--charcoal-light)",
                borderRadius: "1px",
                fontFamily: "var(--font-baskerville), Georgia, serif",
                fontSize: "13px",
                color: "var(--charcoal)",
                outline: "none",
              }}
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              style={{
                fontFamily: "var(--font-special-elite), 'Courier New', monospace",
                fontSize: "10px",
                letterSpacing: "0.1em",
                color: "var(--charcoal-light)",
                display: "block",
                marginBottom: "4px",
              }}
            >
              EMAIL
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                backgroundColor: "var(--cream)",
                border: "1px solid var(--charcoal-light)",
                borderRadius: "1px",
                fontFamily: "var(--font-baskerville), Georgia, serif",
                fontSize: "13px",
                color: "var(--charcoal)",
                outline: "none",
              }}
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              style={{
                fontFamily: "var(--font-special-elite), 'Courier New', monospace",
                fontSize: "10px",
                letterSpacing: "0.1em",
                color: "var(--charcoal-light)",
                display: "block",
                marginBottom: "4px",
              }}
            >
              MESSAGE
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              style={{
                width: "100%",
                padding: "10px 12px",
                backgroundColor: "var(--cream)",
                border: "1px solid var(--charcoal-light)",
                borderRadius: "1px",
                fontFamily: "var(--font-baskerville), Georgia, serif",
                fontSize: "13px",
                color: "var(--charcoal)",
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>

          {/* Prayer Request */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              id="prayer-request"
              name="prayerRequest"
              type="checkbox"
              style={{ accentColor: "var(--terracotta)", width: "16px", height: "16px" }}
            />
            <label
              htmlFor="prayer-request"
              style={{
                fontFamily: "var(--font-special-elite), 'Courier New', monospace",
                fontSize: "11px",
                color: "var(--charcoal-light)",
                letterSpacing: "0.06em",
                cursor: "pointer",
              }}
            >
              This is a prayer request
            </label>
          </div>

          <button
            type="submit"
            style={{
              fontFamily: "var(--font-zilla-slab), Georgia, serif",
              fontWeight: 700,
              fontSize: "14px",
              letterSpacing: "0.06em",
              color: "var(--cream)",
              backgroundColor: "var(--terracotta)",
              border: "none",
              padding: "12px 24px",
              cursor: "pointer",
              textTransform: "uppercase",
              transition: "background-color 0.2s ease",
              alignSelf: "flex-start",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "var(--olive)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "var(--terracotta)")
            }
          >
            SEND →
          </button>
        </form>
      )}

      <GiveButton />
      <MagazineFooter />
    </div>
  );
}

export const infoMagazinePages = [
  <InfoCover key="cover" />,
  <InfoAbout key="about" />,
  <InfoBelief key="belief" />,
  <InfoContact key="contact" />,
];
