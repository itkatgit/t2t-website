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
    {/* Small CSS cross */}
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
export const DonateCover = () => (
  <div style={{ width: "100%", height: "100%" }}>
    <MagazineCover title="DONATE" interior />
  </div>
);

// Page 1: The Story
export const DonateStory = () => (
  <div
    className="magazine-page page-scroll"
    style={{ height: "100%", overflowY: "auto" }}
  >
    <p className="page-eyebrow">From the missionary&apos;s desk</p>
    <h2 className="page-headline">The Story Behind the Mission</h2>
    <TornEdge />

    <p className="page-body">
      {/* PLACEHOLDER — Caleb's personal story as a missionary. Replace with real copy.
          Should be warm, personal, first-person. Include why he started Teaching to
          Transform, what he's seen in the field, and the heart behind the scholarship program. */}
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
      velit esse cillum dolore eu fugiat nulla pariatur.
    </p>
    <p className="page-body">
      {/* PLACEHOLDER — continued first-person story */}
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
      deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste
      natus error sit voluptatem accusantium doloremque laudantium, totam rem
      aperiam eaque ipsa quae ab illo inventore veritatis.
    </p>
    <p className="page-body">
      {/* PLACEHOLDER — heart behind the scholarship */}
      Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
      fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem
      sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor
      sit amet, consectetur, adipisci velit.
    </p>

    <GiveButton />
    <MagazineFooter />
  </div>
);

// Page 2: The Mission Continued
export const DonateMissionContinued = () => (
  <div
    className="magazine-page page-scroll"
    style={{ height: "100%", overflowY: "auto" }}
  >
    <p className="page-eyebrow">The mission</p>
    <h2 className="page-headline">The Mission Continued</h2>
    <TornEdge />

    <p className="page-body">
      {/* PLACEHOLDER — continued story. Second part of narrative.
          Faith-forward language. End with a call to give. */}
      Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis
      suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem
      vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil
      molestiae consequatur, vel illum qui dolorem eum fugiat.
    </p>
    <p className="page-body">
      {/* PLACEHOLDER — second paragraph of mission narrative */}
      At vero eos et accusamus et iusto odio dignissimos ducimus qui
      blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et
      quas molestias excepturi sint occaecati cupiditate non provident,
      similique sunt in culpa qui officia deserunt mollitia animi.
    </p>

    <div style={{ textAlign: "center", marginTop: "32px", marginBottom: "16px" }}>
      <a
        href="https://www.equipnet.org/missionaries/cmeer"
        target="_blank"
        rel="noopener noreferrer"
        className="cta-btn"
      >
        DONATE TO THE MISSION →
      </a>
    </div>

    <GiveButton />
    <MagazineFooter />
  </div>
);

export const donateMagazinePages = [
  <DonateCover key="cover" />,
  <DonateStory key="story" />,
  <DonateMissionContinued key="continued" />,
];
