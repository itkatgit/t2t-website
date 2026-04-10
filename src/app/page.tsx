"use client";

import { useState } from "react";
import HamburgerNav from "@/components/HamburgerNav";
import MagazineViewer from "@/components/MagazineViewer";
import MagazineCover from "@/components/MagazineCover";
import { donateMagazinePages } from "@/components/magazines/DonateMagazine";
import { scholarshipMagazinePages } from "@/components/magazines/ScholarshipMagazine";
import { newsletterMagazinePages } from "@/components/magazines/NewsletterMagazine";
import { infoMagazinePages } from "@/components/magazines/InfoMagazine";

type MagazineId = "donate" | "scholarship" | "newsletter" | "info" | null;

interface MagazineConfig {
  id: MagazineId;
  title: string;
  style: {
    left?: string;
    right?: string;
    top: string;
    rotate: string;
  };
  pages: React.ReactNode[];
}

const magazines: MagazineConfig[] = [
  {
    id: "donate",
    title: "DONATE",
    style: { left: "6%", top: "14%", rotate: "-3deg" },
    pages: donateMagazinePages,
  },
  {
    id: "scholarship",
    title: "SCHOLARSHIP",
    style: { left: "27%", top: "9%", rotate: "2deg" },
    pages: scholarshipMagazinePages,
  },
  {
    id: "newsletter",
    title: "NEWSLETTER",
    style: { left: "52%", top: "16%", rotate: "-2deg" },
    pages: newsletterMagazinePages,
  },
  {
    id: "info",
    title: "INFO",
    style: { left: "73%", top: "11%", rotate: "4deg" },
    pages: infoMagazinePages,
  },
];

export default function HomePage() {
  const [openMagazine, setOpenMagazine] = useState<MagazineId>(null);

  const activeMag = magazines.find((m) => m.id === openMagazine) ?? null;

  return (
    <>
      {/* ─── TABLE BACKGROUND ─── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          /* Light oak wood grain approximation */
          background: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 60px,
              rgba(160,100,40,0.04) 60px,
              rgba(160,100,40,0.04) 62px
            ),
            repeating-linear-gradient(
              180deg,
              transparent,
              transparent 30px,
              rgba(100,60,20,0.03) 30px,
              rgba(100,60,20,0.03) 32px
            ),
            linear-gradient(
              170deg,
              #D4AA6A 0%,
              #C49850 20%,
              #B8883C 40%,
              #C49850 60%,
              #D4AA6A 80%,
              #BF9245 100%
            )
          `,
          overflow: "hidden",
        }}
      >
        {/* Table Runner — olive fabric band */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            height: "18vh",
            backgroundColor: "var(--olive)",
            opacity: 0.85,
          }}
        />

        {/* ── Faith props (desktop only) ── */}

        {/* Cross */}
        <div
          className="hidden md:block"
          style={{
            position: "absolute",
            left: "19%",
            top: "42%",
            transform: "rotate(8deg)",
          }}
          aria-hidden="true"
        >
          {/* Vertical beam */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              transform: "translateX(-50%)",
              width: "10px",
              height: "64px",
              backgroundColor: "#3D2B1A",
              borderRadius: "1px",
            }}
          />
          {/* Horizontal beam */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "40px",
              height: "10px",
              backgroundColor: "#3D2B1A",
              borderRadius: "1px",
            }}
          />
          {/* Spacer to size the container */}
          <div style={{ width: "40px", height: "64px" }} />
        </div>

        {/* Bible spine — partially tucked */}
        <div
          className="hidden md:block"
          style={{
            position: "absolute",
            left: "71%",
            top: "58%",
            width: "12px",
            height: "80px",
            backgroundColor: "#2A1A0E",
            borderRadius: "1px",
            transform: "rotate(15deg)",
            boxShadow: "2px 2px 6px rgba(0,0,0,0.35)",
            zIndex: 1,
          }}
          aria-hidden="true"
        />

        {/* ── Magazine stack (desktop) ── */}
        <div
          className="hidden md:block"
          style={{ position: "absolute", inset: 0 }}
        >
          {magazines.map((mag) => (
            <button
              key={mag.id}
              onClick={() => setOpenMagazine(mag.id)}
              aria-label={`Open ${mag.title} magazine`}
              style={{
                position: "absolute",
                left: mag.style.left,
                top: mag.style.top,
                width: "200px",
                height: "300px",
                transform: `rotate(${mag.style.rotate})`,
                cursor: "pointer",
                border: "none",
                padding: 0,
                background: "none",
                boxShadow:
                  "4px 8px 24px rgba(0,0,0,0.45), 2px 4px 8px rgba(0,0,0,0.3)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                zIndex: 10,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "scale(1.04) rotate(0deg)";
                el.style.boxShadow = "0 20px 60px rgba(0,0,0,0.5)";
                el.style.zIndex = "20";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = `rotate(${mag.style.rotate})`;
                el.style.boxShadow =
                  "4px 8px 24px rgba(0,0,0,0.45), 2px 4px 8px rgba(0,0,0,0.3)";
                el.style.zIndex = "10";
              }}
            >
              <MagazineCover title={mag.title} />
            </button>
          ))}
        </div>

        {/* ── Magazine stack (mobile) ── */}
        <div
          className="md:hidden"
          style={{
            position: "absolute",
            inset: 0,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: "60px",
            paddingBottom: "40px",
            gap: "0px",
          }}
        >
          {magazines.map((mag, i) => (
            <button
              key={mag.id}
              onClick={() => setOpenMagazine(mag.id)}
              aria-label={`Open ${mag.title} magazine`}
              style={{
                width: "85vw",
                maxWidth: "320px",
                aspectRatio: "2/3",
                border: "none",
                padding: 0,
                background: "none",
                cursor: "pointer",
                boxShadow:
                  "4px 8px 24px rgba(0,0,0,0.45), 2px 4px 8px rgba(0,0,0,0.3)",
                marginTop: i === 0 ? 0 : "-24px",
                zIndex: magazines.length - i,
                transition: "transform 0.3s ease",
              }}
            >
              <MagazineCover title={mag.title} />
            </button>
          ))}
        </div>

        {/* Tagline watermark on runner */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
            zIndex: 5,
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-special-elite), 'Courier New', monospace",
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "rgba(245,240,232,0.35)",
              textTransform: "uppercase",
            }}
          >
            Teaching to Transform · Christ-Centered Missionary Scholarship
          </div>
        </div>
      </div>

      {/* ─── HAMBURGER NAV ─── */}
      <HamburgerNav onOpenInfo={() => setOpenMagazine("info")} />

      {/* ─── MAGAZINE VIEWER MODAL ─── */}
      {activeMag && (
        <MagazineViewer
          isOpen={openMagazine !== null}
          onClose={() => setOpenMagazine(null)}
          magazineId={activeMag.id ?? ""}
          pages={activeMag.pages}
        />
      )}
    </>
  );
}
