interface Props {
  onDone: () => void;
  onBack: () => void;
}

const MODULE_DESCRIPTIONS: { name: string; description: string }[] = [
  {
    name: "Number Sense",
    description: "Recognize and compare quantities at a glance.",
  },
  {
    name: "Arithmetic",
    description: "Step-by-step addition and subtraction with visual support.",
  },
  {
    name: "Money & Real Life",
    description: "Count coins, read receipts, and make change.",
  },
  {
    name: "Time & Scheduling",
    description: "Read clocks, navigate calendars, and track elapsed time.",
  },
  {
    name: "Counting & Sequences",
    description: "Fill in patterns and explore place value.",
  },
  {
    name: "Number Line",
    description: "Place numbers in space — a core skill for number sense.",
  },
  {
    name: "Estimation",
    description: "Judge quantities at a glance without counting every one.",
  },
  {
    name: "Step-by-Step Sequencing",
    description: "Break multi-step problems into clear, ordered actions.",
  },
  {
    name: "Fractions",
    description:
      "Understand halves, quarters, and eighths with visual fraction bars.",
  },
  {
    name: "Measurement",
    description:
      "Read rulers, scales, and measuring cups in everyday contexts.",
  },
  {
    name: "Breathe & Grow",
    description: "A short breathing exercise for when math feels overwhelming.",
  },
];

export default function OnboardingScreen({ onDone, onBack }: Props) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start px-5 py-10 md:py-16"
      style={{ backgroundColor: "oklch(0.99 0.01 60)" }}
    >
      <div className="w-full max-w-lg">
        {/* Back button */}
        <div className="mb-4">
          <button
            type="button"
            data-ocid="onboarding.back_button"
            onClick={onBack}
            className="text-sm px-3 py-1.5 rounded-md border transition-colors"
            style={{
              borderColor: "oklch(0.85 0.04 195)",
              color: "oklch(0.45 0.12 195)",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.94 0.05 195)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
            }}
          >
            ← Back
          </button>
        </div>

        {/* Logo / Title */}
        <div className="text-center mb-8">
          <h1
            className="text-4xl md:text-5xl font-medium tracking-tight mb-3"
            style={{
              fontFamily: "Fraunces, serif",
              color: "oklch(0.22 0.02 55)",
            }}
          >
            NumBuddy
          </h1>
          <div
            className="inline-block text-xs font-medium uppercase tracking-widest px-3 py-1 rounded-full mb-6"
            style={{
              backgroundColor: "oklch(0.94 0.05 195)",
              color: "oklch(0.45 0.12 195)",
            }}
          >
            Welcome
          </div>
        </div>

        {/* Intro card */}
        <div
          className="rounded-xl p-6 mb-6"
          style={{
            backgroundColor: "oklch(0.96 0.04 280)",
            border: "1px solid oklch(0.82 0.08 280)",
          }}
        >
          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ color: "oklch(0.30 0.04 280)" }}
          >
            NumBuddy helps you practice math at your own pace. It is designed
            for people whose brains work differently with numbers — and that is
            completely okay.
          </p>
        </div>

        {/* Module list */}
        <div className="mb-8">
          <h2
            className="text-sm font-medium uppercase tracking-wider mb-3"
            style={{ color: "oklch(0.50 0.02 60)" }}
          >
            What is inside
          </h2>
          <div className="flex flex-col gap-2">
            {MODULE_DESCRIPTIONS.map((mod) => (
              <div
                key={mod.name}
                className="flex items-start gap-3 rounded-lg px-4 py-3"
                style={{
                  backgroundColor: "oklch(1 0 0)",
                  border: "1px solid oklch(0.91 0.02 55)",
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.65 0.10 195)" }}
                />
                <div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.22 0.02 55)" }}
                  >
                    {mod.name}
                  </span>
                  <span
                    className="text-sm ml-2"
                    style={{ color: "oklch(0.55 0.02 60)" }}
                  >
                    — {mod.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            data-ocid="onboarding.primary_button"
            onClick={onDone}
            className="w-full py-4 rounded-xl text-base font-medium transition-colors"
            style={{
              backgroundColor: "oklch(0.35 0.10 195)",
              color: "oklch(0.97 0.01 195)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.30 0.12 195)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.35 0.10 195)";
            }}
          >
            Start exploring
          </button>
          <button
            type="button"
            data-ocid="onboarding.secondary_button"
            onClick={onDone}
            className="text-sm"
            style={{ color: "oklch(0.55 0.04 195)" }}
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
