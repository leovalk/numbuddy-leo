import { useEffect, useRef, useState } from "react";

interface Props {
  onEnter: () => void;
  onAssessment: () => void;
}

// ── Brand mark ────────────────────────────────────────────────────────────────
function NumBuddyMark({
  white = false,
  size = 36,
}: { white?: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="14"
        fill={white ? "rgba(255,255,255,0.25)" : "oklch(0.95 0.04 280)"}
      />
      <circle
        cx="16"
        cy="16"
        r="9"
        fill={white ? "rgba(255,255,255,0.5)" : "oklch(0.82 0.10 280)"}
      />
      <circle
        cx="20"
        cy="13"
        r="5"
        fill={white ? "rgba(255,255,255,0.95)" : "oklch(0.55 0.18 280)"}
      />
    </svg>
  );
}

// ── Demo cards ────────────────────────────────────────────────────────────────
const DEMO_CARDS = [
  {
    module: "Arithmetic",
    moduleColor: "oklch(0.52 0.15 160)",
    moduleBg: "oklch(0.94 0.04 160)",
    question: "What is 7 + 5?",
    choices: ["10", "12", "13", "11"],
    correct: 1,
  },
  {
    module: "Fractions",
    moduleColor: "oklch(0.52 0.15 130)",
    moduleBg: "oklch(0.94 0.04 130)",
    question: "Which fraction is bigger?",
    choices: ["1/4", "1/2", "1/3", "1/8"],
    correct: 1,
  },
  {
    module: "Money",
    moduleColor: "oklch(0.60 0.14 75)",
    moduleBg: "oklch(0.96 0.05 85)",
    question: "You have $1. You buy something for 65¢. How much change?",
    choices: ["25¢", "35¢", "45¢", "30¢"],
    correct: 1,
  },
  {
    module: "Number Line",
    moduleColor: "oklch(0.52 0.16 330)",
    moduleBg: "oklch(0.95 0.04 330)",
    question: "What number is halfway between 4 and 10?",
    choices: ["6", "7", "5", "8"],
    correct: 0,
  },
  {
    module: "Estimation",
    moduleColor: "oklch(0.55 0.14 195)",
    moduleBg: "oklch(0.94 0.05 195)",
    question: "About how many dots are there?",
    choices: ["5", "12", "20", "8"],
    correct: 3,
  },
];

function DemoCard() {
  const [cardIndex, setCardIndex] = useState(0);
  const [highlighted, setHighlighted] = useState(false);
  const [visible, setVisible] = useState(true);

  // biome-ignore lint/correctness/useExhaustiveDependencies: cardIndex drives the animation cycle
  useEffect(() => {
    const highlightTimer = setTimeout(() => setHighlighted(true), 1500);
    const fadeTimer = setTimeout(() => setVisible(false), 2200);
    const nextTimer = setTimeout(() => {
      setCardIndex((prev) => (prev + 1) % DEMO_CARDS.length);
      setHighlighted(false);
      setVisible(true);
    }, 2600);

    return () => {
      clearTimeout(highlightTimer);
      clearTimeout(fadeTimer);
      clearTimeout(nextTimer);
    };
  }, [cardIndex]);

  const card = DEMO_CARDS[cardIndex];

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-12px)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        backgroundColor: "oklch(1 0 0)",
        borderRadius: "1.25rem",
        padding: "1.5rem",
        boxShadow: "0 4px 24px rgba(80,40,120,0.10)",
        maxWidth: "380px",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "inline-block",
          backgroundColor: card.moduleBg,
          color: card.moduleColor,
          fontSize: "0.7rem",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "0.2rem 0.65rem",
          borderRadius: "999px",
          marginBottom: "0.85rem",
        }}
      >
        {card.module}
      </div>

      <p
        style={{
          fontFamily: "Fraunces, serif",
          fontSize: "1.05rem",
          fontWeight: 500,
          color: "oklch(0.22 0.02 55)",
          marginBottom: "1rem",
          lineHeight: 1.4,
        }}
      >
        {card.question}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0.5rem",
        }}
      >
        {card.choices.map((choice, i) => {
          const isCorrect = i === card.correct;
          const isHighlighted = highlighted && isCorrect;
          return (
            <div
              key={choice}
              style={{
                padding: "0.6rem 0.5rem",
                borderRadius: "0.75rem",
                textAlign: "center",
                fontSize: "0.9rem",
                fontWeight: 500,
                border: `1.5px solid ${
                  isHighlighted ? card.moduleColor : "oklch(0.90 0.03 280)"
                }`,
                backgroundColor: isHighlighted
                  ? card.moduleBg
                  : "oklch(0.98 0.01 60)",
                color: isHighlighted ? card.moduleColor : "oklch(0.35 0.03 55)",
                transition: "all 0.3s ease",
                transform: isHighlighted ? "scale(1.04)" : "scale(1)",
              }}
            >
              {choice}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Scroll dot nav — 3 dots ───────────────────────────────────────────────────
function DotNav({
  active,
  onDotClick,
}: { active: number; onDotClick: (i: number) => void }) {
  const labels = ["Hero section", "Features section", "Get started section"];
  return (
    <nav
      aria-label="Page sections"
      style={{
        position: "fixed",
        right: "1.25rem",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        gap: "0.6rem",
      }}
    >
      {[0, 1, 2].map((i) => (
        <button
          key={i}
          type="button"
          aria-label={labels[i]}
          data-ocid={`landing.dot_nav.${i + 1}`}
          onClick={() => onDotClick(i)}
          style={{
            width: active === i ? "10px" : "8px",
            height: active === i ? "10px" : "8px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            backgroundColor:
              active === i ? "oklch(0.55 0.18 280)" : "oklch(0.75 0.06 280)",
            opacity: active === i ? 1 : 0.55,
            padding: 0,
            transition: "all 0.25s ease",
          }}
        />
      ))}
    </nav>
  );
}

// ── Feature icons ─────────────────────────────────────────────────────────────
function IconConfidence() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 27 L16 9"
        stroke="oklch(0.65 0.15 160)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M9 16 L16 9 L23 16"
        stroke="oklch(0.65 0.15 160)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="24"
        cy="8"
        r="2.5"
        fill="oklch(0.65 0.15 160)"
        opacity="0.6"
      />
      <circle cx="24" cy="8" r="1.2" fill="oklch(0.65 0.15 160)" />
    </svg>
  );
}

function IconCalm() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 26 C16 26 6 19.5 6 12.5 C6 8.91 8.91 6 12.5 6 C14.2 6 15.7 6.7 16.8 7.8 C17.9 6.7 19.4 6 21.1 6 C24.69 6 27.6 8.91 27.6 12.5 C27.6 19.5 16 26 16 26 Z"
        stroke="oklch(0.65 0.14 330)"
        strokeWidth="2"
        fill="oklch(0.18 0.05 160)"
        strokeLinejoin="round"
      />
      <path
        d="M11 15 Q13.5 18.5 16 18.5 Q18.5 18.5 21 15"
        stroke="oklch(0.65 0.14 330)"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function IconTrack() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="19"
        width="6"
        height="8"
        rx="1.5"
        fill="oklch(0.72 0.15 75)"
      />
      <rect
        x="13"
        y="13"
        width="6"
        height="14"
        rx="1.5"
        fill="oklch(0.72 0.15 75)"
        opacity="0.7"
      />
      <rect
        x="22"
        y="7"
        width="6"
        height="20"
        rx="1.5"
        fill="oklch(0.72 0.15 75)"
        opacity="0.5"
      />
      <path
        d="M7 16 L16 10 L25 5"
        stroke="oklch(0.72 0.15 75)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="2.5 2"
      />
    </svg>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function LandingScreen({ onEnter, onAssessment }: Props) {
  const [activeSection, setActiveSection] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = [
    useRef<HTMLElement>(null),
    useRef<HTMLElement>(null),
    useRef<HTMLElement>(null),
  ];
  const year = new Date().getFullYear();

  // Track active section via IntersectionObserver
  // biome-ignore lint/correctness/useExhaustiveDependencies: sectionRefs are stable
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (let i = 0; i < sectionRefs.length; i++) {
      const ref = sectionRefs[i];
      if (!ref.current) continue;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(i);
        },
        { root: scrollRef.current, threshold: 0.6 },
      );
      obs.observe(ref.current);
      observers.push(obs);
    }
    return () => {
      for (const o of observers) o.disconnect();
    };
  }, []);

  const scrollToSection = (i: number) => {
    sectionRefs[i].current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: activeSection and scrollToSection are used inside
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        scrollToSection(Math.min(activeSection + 1, sectionRefs.length - 1));
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToSection(Math.max(activeSection - 1, 0));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeSection]);

  return (
    <>
      <DotNav active={activeSection} onDotClick={scrollToSection} />

      {/* Scroll container */}
      <div
        ref={scrollRef}
        style={{
          height: "100dvh",
          overflowY: "scroll",
          scrollSnapType: "y mandatory",
        }}
      >
        {/* ── Section 1: Hero ─────────────────────────────────────────────── */}
        <section
          ref={sectionRefs[0] as React.RefObject<HTMLElement>}
          style={{
            height: "100dvh",
            scrollSnapAlign: "start",
            overflow: "hidden",
            display: "flex",
            flexDirection: "row",
          }}
        >
          {/* Left pane */}
          <div
            className="landing-hero-left"
            style={{
              flex: "0 0 55%",
              backgroundColor: "oklch(0.99 0.005 60)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding:
                "clamp(2rem, 5vw, 4.5rem) clamp(2rem, 5vw, 4rem) clamp(2rem, 5vw, 4.5rem) clamp(2.5rem, 6vw, 5rem)",
            }}
          >
            {/* Brand */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.65rem",
                marginBottom: "0.35rem",
              }}
            >
              <NumBuddyMark size={40} />
              <div>
                <span
                  style={{
                    fontFamily: "Fraunces, serif",
                    fontSize: "clamp(1.4rem, 2.5vw, 1.85rem)",
                    fontWeight: 600,
                    color: "oklch(0.22 0.02 55)",
                    letterSpacing: "-0.01em",
                    display: "block",
                  }}
                >
                  NumBuddy
                </span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    color: "oklch(0.58 0.04 55)",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  by EdUnite
                </span>
              </div>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                fontWeight: 700,
                lineHeight: 1.12,
                color: "oklch(0.22 0.02 55)",
                marginBottom: "1rem",
                letterSpacing: "-0.02em",
                marginTop: "1.75rem",
              }}
            >
              Math practice that actually feels good
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
                lineHeight: 1.65,
                color: "oklch(0.42 0.04 55)",
                marginBottom: "2.25rem",
                maxWidth: "36ch",
              }}
            >
              Short, friendly sessions at your own pace. No timers. No pressure.
              Just you and the numbers.
            </p>

            {/* CTAs — stacked vertically */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                alignItems: "flex-start",
              }}
            >
              <button
                type="button"
                data-ocid="landing.assessment_button"
                onClick={onAssessment}
                style={{
                  minHeight: "52px",
                  padding: "0 2rem",
                  borderRadius: "0.875rem",
                  fontSize: "1rem",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: "oklch(0.55 0.18 280)",
                  color: "oklch(1 0 0)",
                  transition: "background-color 0.2s",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "oklch(0.45 0.20 280)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "oklch(0.55 0.18 280)";
                }}
              >
                Start the Assessment →
              </button>
              <button
                type="button"
                data-ocid="landing.start_button"
                onClick={onEnter}
                style={{
                  minHeight: "52px",
                  padding: "0 1.5rem",
                  borderRadius: "0.875rem",
                  fontSize: "1rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  backgroundColor: "transparent",
                  border: "1.5px solid oklch(0.75 0.08 280)",
                  color: "oklch(0.40 0.12 280)",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "oklch(0.95 0.04 280)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "transparent";
                }}
              >
                Explore modules
              </button>
            </div>
          </div>

          {/* Right pane — demo */}
          <div
            className="landing-hero-right"
            style={{
              flex: "0 0 45%",
              backgroundColor: "oklch(0.94 0.05 280)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Dot pattern */}
            <svg
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                opacity: 0.18,
              }}
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="dots-hero"
                  x="0"
                  y="0"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.5" fill="oklch(0.55 0.18 280)" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#dots-hero)" />
            </svg>

            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                maxWidth: "400px",
                padding: "2rem",
              }}
            >
              <p
                style={{
                  textAlign: "center",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "oklch(0.45 0.12 280)",
                  marginBottom: "1.25rem",
                }}
              >
                Live preview
              </p>
              <DemoCard />
            </div>
          </div>
        </section>

        {/* ── Section 2: Features ──────────────────────────────────────────── */}
        <section
          ref={sectionRefs[1] as React.RefObject<HTMLElement>}
          className="features-section"
          style={{
            height: "100dvh",
            scrollSnapAlign: "start",
            overflow: "hidden",
            backgroundColor: "oklch(0.22 0.06 160)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(2rem, 5vw, 4rem) clamp(1.5rem, 4vw, 3rem)",
          }}
        >
          <h2
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 600,
              color: "oklch(0.96 0.02 160)",
              marginBottom: "clamp(2rem, 4vw, 3rem)",
              textAlign: "center",
              letterSpacing: "-0.02em",
            }}
          >
            Everything a learner needs
          </h2>

          <div
            className="features-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.5rem",
              maxWidth: "1000px",
              width: "100%",
            }}
          >
            {[
              {
                Icon: IconConfidence,
                title: "Build real confidence",
                desc: "Short sessions build fluency without the stress. Progress feels earned.",
                accent: "oklch(0.65 0.15 160)",
                iconBg: "oklch(0.18 0.05 160)",
              },
              {
                Icon: IconCalm,
                title: "Stay calm and focused",
                desc: "Anxiety check-ins and breathing exercises keep every session feeling safe.",
                accent: "oklch(0.65 0.14 330)",
                iconBg: "oklch(0.18 0.05 160)",
              },
              {
                Icon: IconTrack,
                title: "Track what matters",
                desc: "See exactly which skills are growing and adjust difficulty as you go.",
                accent: "oklch(0.72 0.15 75)",
                iconBg: "oklch(0.18 0.05 160)",
              },
            ].map((f) => (
              <div
                key={f.title}
                style={{
                  backgroundColor: "oklch(0.28 0.06 160)",
                  borderRadius: "1.25rem",
                  padding: "2rem",
                  border: "1px solid oklch(0.35 0.06 160)",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "0.875rem",
                    backgroundColor: f.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.1rem",
                  }}
                >
                  <f.Icon />
                </div>
                <h3
                  style={{
                    fontFamily: "Fraunces, serif",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "oklch(0.94 0.02 160)",
                    marginBottom: "0.55rem",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                    color: "oklch(0.68 0.04 160)",
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Section 3: Final CTA ─────────────────────────────────────────── */}
        <section
          ref={sectionRefs[2] as React.RefObject<HTMLElement>}
          style={{
            height: "100dvh",
            scrollSnapAlign: "start",
            overflow: "hidden",
            backgroundColor: "oklch(0.55 0.18 280)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(2rem, 5vw, 4rem) clamp(1.5rem, 4vw, 3rem)",
            position: "relative",
          }}
        >
          <NumBuddyMark white size={52} />

          <h2
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              color: "oklch(1 0 0)",
              textAlign: "center",
              letterSpacing: "-0.025em",
              marginTop: "1.25rem",
              marginBottom: "1rem",
              maxWidth: "18ch",
              lineHeight: 1.2,
            }}
          >
            Ready to feel good about numbers?
          </h2>

          <p
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              color: "oklch(1 0 0 / 0.88)",
              textAlign: "center",
              maxWidth: "40ch",
              lineHeight: 1.65,
              marginBottom: "2.25rem",
            }}
          >
            Take a 2-minute assessment and we&apos;ll find the perfect starting
            point for you.
          </p>

          <button
            type="button"
            data-ocid="landing.final_assessment_button"
            onClick={onAssessment}
            style={{
              minHeight: "52px",
              padding: "0 2.5rem",
              borderRadius: "0.875rem",
              fontSize: "1.05rem",
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              backgroundColor: "oklch(1 0 0)",
              color: "oklch(0.40 0.16 280)",
              transition: "all 0.2s",
              boxShadow: "0 4px 24px rgba(50,20,100,0.20)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
            }}
          >
            Take the Free Assessment
          </button>

          {/* Footer */}
          <p
            style={{
              position: "absolute",
              bottom: "1.5rem",
              fontSize: "0.75rem",
              color: "oklch(1 0 0 / 0.45)",
              textAlign: "center",
            }}
          >
            &copy; {year} EdUnite &middot;{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              style={{
                color: "oklch(1 0 0 / 0.45)",
                textDecoration: "underline",
              }}
              target="_blank"
              rel="noreferrer"
            >
              Built with Caffeine.ai
            </a>
          </p>
        </section>
      </div>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 768px) {
          .landing-hero-left {
            flex: unset !important;
            width: 100% !important;
            padding: 2rem 1.5rem !important;
          }
          .landing-hero-right {
            display: none !important;
          }
          .features-grid {
            grid-template-columns: 1fr !important;
          }
          .features-section {
            overflow-y: auto !important;
            height: auto !important;
            min-height: 100dvh;
          }
        }
      `}</style>
    </>
  );
}
