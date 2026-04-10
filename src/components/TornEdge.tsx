export default function TornEdge() {
  return (
    <div className="w-full my-5 overflow-hidden" style={{ lineHeight: 0 }}>
      <svg
        viewBox="0 0 800 30"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "30px", display: "block" }}
        aria-hidden="true"
      >
        <path
          d="M0,0 L0,15 Q20,22 40,12 Q60,2 80,18 Q100,28 120,14 Q140,4 160,20 Q180,28 200,10 Q220,0 240,16 Q260,26 280,8 Q300,2 320,18 Q340,28 360,12 Q380,0 400,20 Q420,28 440,10 Q460,2 480,22 Q500,28 520,14 Q540,4 560,18 Q580,26 600,8 Q620,2 640,20 Q660,28 680,12 Q700,2 720,18 Q740,26 760,10 Q780,2 800,16 L800,0 Z"
          fill="var(--cream)"
        />
      </svg>
    </div>
  );
}
