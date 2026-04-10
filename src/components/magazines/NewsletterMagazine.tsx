import MagazineCover from "@/components/MagazineCover";
import TornEdge from "@/components/TornEdge";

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
export const NewsletterCover = () => (
  <div style={{ width: "100%", height: "100%" }}>
    <MagazineCover title="NEWSLETTER" interior />
  </div>
);

// Page 1: Stay Connected
export const NewsletterSignup = () => (
  <div
    className="magazine-page page-scroll"
    style={{ height: "100%", overflowY: "auto" }}
  >
    <p className="page-eyebrow">Letters from the field</p>
    <h2 className="page-headline">Stay Connected to the Mission</h2>
    <TornEdge />

    <p className="page-body">
      We send updates, stories from the field, and prayer requests. No spam,
      ever. Just honest dispatches from the work.
    </p>

    {/* BREVO EMBED: replace this div with your Brevo subscription form embed code */}
    <div
      style={{
        border: "2px dashed var(--terracotta)",
        borderRadius: "2px",
        padding: "32px 24px",
        marginTop: "24px",
        marginBottom: "24px",
        textAlign: "center",
        backgroundColor: "rgba(192,123,74,0.05)",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-special-elite), 'Courier New', monospace",
          fontSize: "12px",
          color: "var(--terracotta)",
          letterSpacing: "0.08em",
          lineHeight: 1.8,
        }}
      >
        [ Newsletter signup form ]
        <br />
        [ Paste your Brevo embed code here ]
        <br />
        <span style={{ opacity: 0.6, fontSize: "10px" }}>
          {/* BREVO EMBED: replace this div with your Brevo subscription form embed code */}
        </span>
      </p>
    </div>

    <GiveButton />
    <MagazineFooter />
  </div>
);

export const newsletterMagazinePages = [
  <NewsletterCover key="cover" />,
  <NewsletterSignup key="signup" />,
];
