interface MagazineCoverProps {
  title: string;
  volume?: string;
  /** Pass true when used as an interior page (fills 100% of parent) */
  interior?: boolean;
}

export default function MagazineCover({
  title,
  volume = "Vol. 1 · 2024",
  interior = false,
}: MagazineCoverProps) {
  return (
    <div
      className="relative overflow-hidden flex flex-col"
      style={{
        width: "100%",
        height: "100%",
        minHeight: interior ? "100%" : undefined,
        background: "linear-gradient(160deg, #C4A882, #8B6F47, #4A3728)",
        /* PHOTO SWAP: replace this gradient with <Image> src pointing to your film photo in /public/photos/ */
      }}
    >
      {/* Dark overlay — keeps text readable over any photo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.28)",
        }}
      />

      {/* Content sits above overlay */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "16px",
        }}
      >
        {/* Top-left branding */}
        <div>
          {/* LOGO SWAP: replace with <Image> of final logo when ready */}
          <div
            style={{
              fontFamily: "var(--font-zilla-slab), Georgia, serif",
              fontWeight: 700,
              fontSize: "14px",
              color: "var(--cream)",
              letterSpacing: "0.2em",
              lineHeight: 1,
            }}
          >
            T·2·T
          </div>
          <div
            style={{
              fontFamily: "var(--font-special-elite), 'Courier New', monospace",
              fontSize: "9px",
              color: "rgba(245,240,232,0.7)",
              letterSpacing: "0.08em",
              marginTop: "3px",
            }}
          >
            Teaching to Transform
          </div>
        </div>

        {/* Centered magazine name */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-zilla-slab), Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(22px, 5vw, 32px)",
              color: "var(--cream)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textAlign: "center",
              textShadow: "0 2px 8px rgba(0,0,0,0.4)",
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            fontFamily: "var(--font-special-elite), 'Courier New', monospace",
            fontSize: "11px",
            color: "rgba(245,240,232,0.6)",
            letterSpacing: "0.08em",
          }}
        >
          {volume}
        </div>
      </div>
    </div>
  );
}
