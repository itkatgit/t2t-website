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
export const ScholarshipCover = () => (
  <div style={{ width: "100%", height: "100%" }}>
    <MagazineCover title="SCHOLARSHIP" interior />
  </div>
);

// Page 1: The Program
export const ScholarshipProgram = () => (
  <div
    className="magazine-page page-scroll"
    style={{ height: "100%", overflowY: "auto" }}
  >
    <p className="page-eyebrow">Transforming lives through education</p>
    <h2 className="page-headline">The Scholarship Program</h2>
    <TornEdge />

    <p className="page-body">
      {/* PLACEHOLDER — describe the scholarship program. Who it serves, eligibility
          criteria, what it covers (tuition, materials, etc.). Replace with real content. */}
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
      velit esse cillum dolore eu fugiat nulla pariatur.
    </p>
    <p className="page-body">
      {/* PLACEHOLDER — eligibility and program details */}
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
      deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste
      natus error sit voluptatem accusantium doloremque laudantium, totam rem
      aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto.
    </p>

    <div style={{ textAlign: "center", marginTop: "32px", marginBottom: "16px" }}>
      <a
        href="#" // {/* PLACEHOLDER: replace # with Equipnet scholarship URL */}
        target="_blank"
        rel="noopener noreferrer"
        className="cta-btn"
      >
        SPONSOR A STUDENT →
      </a>
    </div>

    <GiveButton />
    <MagazineFooter />
  </div>
);

export const scholarshipMagazinePages = [
  <ScholarshipCover key="cover" />,
  <ScholarshipProgram key="program" />,
];
