import { useContext, useEffect, useState } from "react";
import type { CatId } from "../App";
import { SoundContext } from "../context/SoundContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { MODULE_MAP } from "../utils/modules";
import { getAllProgressData, getSuggestedModule } from "../utils/progress";

interface Props {
  onStart: (catId: CatId) => void;
  onProgress: () => void;
  onAssessment: () => void;
  onDashboard: () => void;
}

const MODULES: {
  id: Exclude<CatId, "calm">;
  name: string;
  description: string;
  accent: string;
  bg: string;
  bgHover: string;
  border: string;
}[] = [
  {
    id: "number",
    name: "Number Sense",
    description:
      "A dot pattern appears briefly. How many did you see? Compare numbers and group them.",
    accent: "oklch(0.55 0.18 280)",
    bg: "oklch(0.95 0.04 280)",
    bgHover: "oklch(0.91 0.07 280)",
    border: "oklch(0.82 0.08 280)",
  },
  {
    id: "arith",
    name: "Arithmetic",
    description:
      "Solve addition and subtraction with step-by-step visual guides.",
    accent: "oklch(0.52 0.15 160)",
    bg: "oklch(0.94 0.04 160)",
    bgHover: "oklch(0.89 0.07 160)",
    border: "oklch(0.80 0.08 160)",
  },
  {
    id: "sequence",
    name: "Counting & Sequences",
    description:
      "Fill in missing numbers, spot patterns, and understand tens and ones.",
    accent: "oklch(0.58 0.15 55)",
    bg: "oklch(0.96 0.05 60)",
    bgHover: "oklch(0.91 0.09 60)",
    border: "oklch(0.84 0.10 58)",
  },
  {
    id: "money",
    name: "Money & Real Life",
    description:
      "Count coins and bills, read receipts, and solve everyday money problems.",
    accent: "oklch(0.60 0.14 75)",
    bg: "oklch(0.96 0.05 85)",
    bgHover: "oklch(0.91 0.09 85)",
    border: "oklch(0.84 0.10 80)",
  },
  {
    id: "time",
    name: "Time & Scheduling",
    description:
      "Read clocks, figure out dates, and calculate how much time has passed.",
    accent: "oklch(0.50 0.13 220)",
    bg: "oklch(0.94 0.04 220)",
    bgHover: "oklch(0.89 0.07 220)",
    border: "oklch(0.80 0.08 220)",
  },
  {
    id: "numberline",
    name: "Number Line",
    description:
      "Place numbers on a number line. Practice spatial number sense — one of the most effective exercises for dyscalculia.",
    accent: "oklch(0.52 0.16 330)",
    bg: "oklch(0.95 0.04 330)",
    bgHover: "oklch(0.90 0.08 330)",
    border: "oklch(0.82 0.08 330)",
  },
  {
    id: "estimation",
    name: "Estimation",
    description:
      "About how many? Practice judging quantities at a glance — a key skill for everyday number sense.",
    accent: "oklch(0.55 0.14 195)",
    bg: "oklch(0.94 0.05 195)",
    bgHover: "oklch(0.89 0.09 195)",
    border: "oklch(0.80 0.09 195)",
  },
  {
    id: "stepseq",
    name: "Step-by-Step Sequencing",
    description:
      "Everyday procedures broken into steps. Practice following sequences — one step at a time.",
    accent: "oklch(0.52 0.15 175)",
    bg: "oklch(0.94 0.05 175)",
    bgHover: "oklch(0.89 0.09 175)",
    border: "oklch(0.80 0.09 175)",
  },
  {
    id: "fractions",
    name: "Fractions",
    description:
      "Identify shaded fractions, compare them, and explore equivalents using visual fraction bars.",
    accent: "oklch(0.52 0.15 130)",
    bg: "oklch(0.94 0.04 130)",
    bgHover: "oklch(0.89 0.08 130)",
    border: "oklch(0.80 0.09 130)",
  },
  {
    id: "measurement",
    name: "Measurement",
    description:
      "Read rulers, compare lengths and weights, and measure liquid in cups — everyday measurement skills.",
    accent: "oklch(0.52 0.14 210)",
    bg: "oklch(0.94 0.04 210)",
    bgHover: "oklch(0.89 0.08 210)",
    border: "oklch(0.80 0.09 210)",
  },
];

function NumBuddyMark() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" fill="oklch(0.95 0.04 280)" />
      <circle cx="16" cy="16" r="9" fill="oklch(0.82 0.10 280)" />
      <circle cx="20" cy="13" r="5" fill="oklch(0.55 0.18 280)" />
    </svg>
  );
}

const SUGGEST_DISMISS_KEY = "numbuddy_suggest_dismissed";

function SuggestionBanner({
  catId,
  onGo,
}: {
  catId: string;
  onGo: () => void;
}) {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(SUGGEST_DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const moduleName = MODULE_MAP[catId]?.label ?? catId;

  function handleDismiss() {
    try {
      sessionStorage.setItem(SUGGEST_DISMISS_KEY, "1");
    } catch {
      // ignore
    }
    setDismissed(true);
  }

  return (
    <section
      data-ocid="home.panel"
      aria-label={`Suggestion: practise ${moduleName}`}
      className="max-w-2xl md:max-w-3xl mx-auto w-full px-4 mb-2"
    >
      <div
        className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm"
        style={{
          backgroundColor: "oklch(0.96 0.03 70)",
          color: "oklch(0.40 0.05 60)",
          border: "1px solid oklch(0.88 0.06 70)",
        }}
      >
        <p className="flex-1">
          Based on your practice,{" "}
          <strong style={{ color: "oklch(0.35 0.07 60)" }}>{moduleName}</strong>{" "}
          could use some attention.
        </p>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            data-ocid="home.primary_button"
            onClick={onGo}
            className="text-xs font-medium px-2.5 py-1 rounded-full transition-colors min-h-[32px]"
            style={{
              backgroundColor: "oklch(0.88 0.08 70)",
              color: "oklch(0.35 0.07 60)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.82 0.11 70)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.88 0.08 70)";
            }}
          >
            Practise →
          </button>
          <button
            type="button"
            data-ocid="home.close_button"
            onClick={handleDismiss}
            aria-label="Dismiss suggestion"
            className="w-7 h-7 flex items-center justify-center rounded-full transition-colors ml-0.5"
            style={{ color: "oklch(0.55 0.04 60)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.88 0.06 70)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2l8 8M10 2l-8 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default function HomeScreen({
  onStart,
  onProgress,
  onAssessment,
  onDashboard,
}: Props) {
  const year = new Date().getFullYear();
  const { muted, toggleMute } = useContext(SoundContext);
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();
  const principal = isAuthenticated ? identity.getPrincipal().toString() : null;
  const shortPrincipal = principal ? `${principal.slice(0, 5)}...` : null;

  // Suggestion banner: compute once on mount
  const [suggestedCatId, setSuggestedCatId] = useState<string | null>(null);
  useEffect(() => {
    const data = getAllProgressData();
    const totalSessions = Object.values(data).reduce(
      (sum, s) => sum + s.length,
      0,
    );
    if (totalSessions >= 3) {
      setSuggestedCatId(getSuggestedModule());
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="pt-10 pb-6 px-6 text-center">
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <NumBuddyMark />
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            NumBuddy
          </h1>
        </div>
        <p
          className="text-base md:text-lg mb-5"
          style={{ color: "oklch(0.50 0.02 60)" }}
        >
          Practice at your own pace
        </p>

        {/* Assessment — primary CTA */}
        <div className="flex flex-col items-center mb-3">
          <button
            type="button"
            data-ocid="home.assessment_button"
            onClick={onAssessment}
            className="text-sm px-5 py-2 rounded-full border-2 font-medium transition-colors"
            style={{
              borderColor: "oklch(0.65 0.12 280)",
              color: "oklch(0.38 0.14 280)",
              backgroundColor: "oklch(0.96 0.03 280)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.91 0.06 280)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.96 0.03 280)";
            }}
          >
            Take the assessment
          </button>
          <p className="text-xs mt-1" style={{ color: "oklch(0.60 0.05 280)" }}>
            Recommended first step
          </p>
        </div>

        {/* Utility buttons — demoted visually */}
        <div className="flex gap-1.5 justify-center flex-wrap">
          <button
            type="button"
            data-ocid="home.progress_button"
            onClick={onProgress}
            className="text-xs px-3 py-1 rounded-full transition-colors"
            style={{
              color: "oklch(0.55 0.04 55)",
              backgroundColor: "oklch(0.93 0.02 55)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.88 0.04 55)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.93 0.02 55)";
            }}
          >
            Your progress
          </button>
          <button
            type="button"
            data-ocid="home.dashboard_button"
            onClick={onDashboard}
            className="text-xs px-3 py-1 rounded-full transition-colors"
            style={{
              color: "oklch(0.45 0.10 175)",
              backgroundColor: "oklch(0.93 0.03 175)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.88 0.06 175)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.93 0.03 175)";
            }}
          >
            Parent &amp; Teacher View
          </button>
          <button
            type="button"
            data-ocid="home.sound_toggle"
            onClick={toggleMute}
            className="text-xs px-3 py-1 rounded-full transition-colors"
            style={{
              color: muted ? "oklch(0.60 0.01 60)" : "oklch(0.48 0.10 75)",
              backgroundColor: muted
                ? "oklch(0.93 0.01 60)"
                : "oklch(0.94 0.04 75)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                muted ? "oklch(0.88 0.02 60)" : "oklch(0.89 0.07 75)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                muted ? "oklch(0.93 0.01 60)" : "oklch(0.94 0.04 75)";
            }}
          >
            {muted ? "Sound off" : "Sound on"}
          </button>

          {/* Sign in / Sign out pill */}
          {isAuthenticated ? (
            <button
              type="button"
              data-ocid="home.signout_button"
              onClick={clear}
              className="text-xs px-3 py-1 rounded-full transition-colors"
              style={{
                color: "oklch(0.38 0.10 250)",
                backgroundColor: "oklch(0.93 0.04 250)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "oklch(0.87 0.07 250)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "oklch(0.93 0.04 250)";
              }}
            >
              {shortPrincipal} · Sign out
            </button>
          ) : (
            <button
              type="button"
              data-ocid="home.signin_button"
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              className="text-xs px-3 py-1 rounded-full transition-colors disabled:opacity-50"
              style={{
                color: "oklch(0.95 0.02 250)",
                backgroundColor: "oklch(0.45 0.12 250)",
              }}
              onMouseEnter={(e) => {
                if (!isLoggingIn && !isInitializing) {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "oklch(0.38 0.13 250)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "oklch(0.45 0.12 250)";
              }}
            >
              {isLoggingIn ? "Signing in\u2026" : "Sign in"}
            </button>
          )}
        </div>
      </header>

      {/* Suggestion banner — only when we have enough data */}
      {suggestedCatId && (
        <SuggestionBanner
          catId={suggestedCatId}
          onGo={() => onStart(suggestedCatId as CatId)}
        />
      )}

      <main
        id="main-content"
        className="flex-1 max-w-2xl md:max-w-3xl mx-auto w-full px-4 pb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          {MODULES.map((mod) => (
            <button
              type="button"
              key={mod.id}
              data-ocid={`home.${mod.id}_button`}
              onClick={() => onStart(mod.id)}
              aria-label={`${mod.name}: ${mod.description}`}
              className="text-left rounded-lg p-5 md:p-6 border transition-colors cursor-pointer min-h-[100px] md:min-h-[120px]"
              style={{
                borderColor: mod.border,
                backgroundColor: mod.bg,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  mod.bgHover;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  mod.bg;
              }}
            >
              <div
                className="text-xs font-medium uppercase tracking-wider mb-2 px-2 py-0.5 rounded-full inline-block"
                style={{
                  backgroundColor: "oklch(1 0 0 / 0.6)",
                  color: mod.accent,
                }}
              >
                5 questions
              </div>
              <h2
                className="text-lg md:text-xl font-semibold mb-1"
                style={{ color: "oklch(0.22 0.02 55)" }}
              >
                {mod.name}
              </h2>
              <p
                className="text-sm md:text-base leading-relaxed"
                style={{ color: "oklch(0.45 0.03 60)" }}
              >
                {mod.description}
              </p>
            </button>
          ))}
        </div>

        {/* Breathe & Grow — distinct treatment */}
        <button
          type="button"
          data-ocid="home.calm_button"
          onClick={() => onStart("calm")}
          className="w-full text-left rounded-xl p-6 border transition-colors cursor-pointer"
          style={{
            borderColor: "oklch(0.83 0.09 5)",
            backgroundColor: "oklch(0.96 0.04 5)",
            borderStyle: "dashed",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "oklch(0.92 0.07 5)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "oklch(0.96 0.04 5)";
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-10 h-10 rounded-full flex-shrink-0 mt-0.5"
              style={{ backgroundColor: "oklch(0.90 0.08 5)" }}
            />
            <div>
              <div
                className="text-xs font-medium uppercase tracking-wider mb-1"
                style={{ color: "oklch(0.58 0.18 0)" }}
              >
                Breathing exercise
              </div>
              <h2
                className="text-lg md:text-xl font-semibold mb-1"
                style={{ color: "oklch(0.22 0.02 55)" }}
              >
                Breathe &amp; Grow
              </h2>
              <p
                className="text-sm md:text-base leading-relaxed"
                style={{ color: "oklch(0.45 0.03 60)" }}
              >
                A gentle box-breathing exercise with affirmations for math
                anxiety. No quiz, no score.
              </p>
            </div>
          </div>
        </button>
      </main>

      <footer
        className="text-center py-6 text-xs"
        style={{ color: "oklch(0.65 0.01 60)" }}
      >
        <span>
          &copy; {year} EdUnite. Making maths accessible for every learner.
        </span>
        <span className="mx-2">&middot;</span>
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          className="underline underline-offset-2"
          style={{ color: "oklch(0.65 0.01 60)" }}
          target="_blank"
          rel="noreferrer"
        >
          Built with Caffeine.ai
        </a>
      </footer>
    </div>
  );
}
