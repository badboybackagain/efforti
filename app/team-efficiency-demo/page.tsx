import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import TeamEfficiencySnapshotForm from "@/components/team-efficiency-demo/TeamEfficiencySnapshotForm";

type Step = {
  title: string;
  description: string;
  icon: ReactNode;
};

const outcomeBullets = [
  "Instantly see where effort is misaligned",
  "Detect delivery risks before deadlines slip",
  "Reduce reporting time by up to 30%",
];

const problemBullets = [
  "Hours lost in status meetings",
  "Invisible workload imbalance",
  "Delays discovered too late",
  "Managers guessing instead of knowing",
];

const steps: Step[] = [
  {
    title: "Connect workspace tools",
    description:
      "Securely link project, calendar, and delivery systems in minutes.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-emerald-500"
      >
        <path
          d="M7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M5 12H9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M15 12H19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Efforti analyzes effort patterns",
    description:
      "Detects overload, risk, and misalignment with real-time signals.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-blue-500"
      >
        <path
          d="M4 19V9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M10 19V5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 19V12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M22 19V8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Get actionable insights",
    description:
      "Leadership-ready insights with clear next steps for managers.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-amber-500"
      >
        <path
          d="M12 4V14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M8 10L12 14L16 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect
          x="4"
          y="18"
          width="16"
          height="2"
          rx="1"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

function StepCard({ step }: { step: Step }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-slate-100">
          {step.icon}
        </div>
        <p className="text-sm font-semibold text-slate-900">{step.title}</p>
      </div>
      <p className="mt-4 text-sm text-slate-600">{step.description}</p>
    </div>
  );
}

export default function TeamEfficiencyDemoPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_10%_-10%,rgba(45,212,191,0.2),transparent_55%),radial-gradient(1000px_circle_at_80%_20%,rgba(59,130,246,0.18),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="main-container relative px-5 pt-28 pb-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80">
                Executive Visibility
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
                Get Real-Time Visibility Into Your Team&apos;s Work - Without More
                Meetings
              </h1>
              <p className="mt-5 text-lg text-slate-200">
                Efforti helps leadership teams detect overload, delivery risks,
                and hidden inefficiencies early - so projects stay on track and
                teams stay aligned.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {outcomeBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 size-2 rounded-full bg-emerald-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
                <Link
                  href="#final-cta"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:border-white/60 hover:text-white"
                >
                  View Full Snapshot Below
                </Link>
                <p className="text-xs text-slate-300">
                  No spam. No credit card. Instant access.
                </p>
              </div>

              <div className="mt-10">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                  <Image
                    src="/images/team-efficiency-demo/hero-dashboard.webp"
                    alt="Efforti executive dashboard showing capacity vs allocation, risk alerts, and workload distribution."
                    width={1600}
                    height={901}
                    priority
                    className="h-full w-full rounded-2xl object-cover"
                    sizes="(min-width: 1024px) 640px, 100vw"
                  />
                  <div className="absolute right-6 top-6 rounded-xl border border-amber-200/60 bg-white/90 px-4 py-3 text-xs text-slate-900 shadow">
                    <p className="font-semibold text-amber-600">Risk alert</p>
                    <p className="mt-1 font-medium">
                      Design team at 128% capacity
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <TeamEfficiencySnapshotForm id="ctaform" source="Hero form" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="main-container px-5">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Trusted by Modern Leadership Teams
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">
              Used by 50+ teams across tech and consulting
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 opacity-70 sm:grid-cols-3 lg:grid-cols-5">
            {[
              "/images/ns-client-logo-dark-1.svg",
              "/images/ns-client-logo-dark-2.svg",
              "/images/ns-client-logo-dark-3.svg",
              "/images/ns-client-logo-dark-4.svg",
              "/images/ns-client-logo-dark-5.svg",
            ].map((logo) => (
              <div
                key={logo}
                className="flex items-center justify-center rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <img
                  src={logo}
                  alt="Client logo"
                  loading="lazy"
                  className="h-6 w-auto grayscale"
                />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Outcome
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">
                    Efforti reduced our weekly reporting meetings by 40% and
                    improved delivery predictability within 60 days.
                  </p>
                  <p className="mt-4 text-sm text-slate-500">
                    Director of Operations
                  </p>
                </div>
                <div className="flex shrink-0 items-center justify-center rounded-2xl bg-white px-6 py-8 text-5xl font-semibold text-slate-900 shadow">
                  40%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="main-container px-5">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-semibold text-slate-900">
                Your Team Is Busy. But Is It Productive?
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                {problemBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 size-2 rounded-full bg-red-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                      Workload Imbalance
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      Risk signals rising across teams
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-500">
                    <span className="size-2 rounded-full bg-red-500" />
                    High Risk
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {[72, 88, 64].map((value, index) => (
                    <div key={`${value}-${index}`} className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Team {index + 1}</span>
                        <span>{value}% capacity</span>
                      </div>
                      <div className="relative h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="absolute left-0 top-0 h-full rounded-full bg-slate-300"
                          style={{ width: `${value}%` }}
                        />
                        <div
                          className="absolute top-0 h-full rounded-full bg-red-400"
                          style={{ left: `${Math.min(value, 92)}%`, width: "8%" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="main-container px-5">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              How It Works
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              A leadership-ready view in three steps
            </h2>
          </div>

          <div className="mt-10 hidden md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-start md:gap-6">
            <StepCard step={steps[0]} />
            <div className="mt-10 h-px w-12 bg-slate-200" aria-hidden="true" />
            <StepCard step={steps[1]} />
            <div className="mt-10 h-px w-12 bg-slate-200" aria-hidden="true" />
            <StepCard step={steps[2]} />
          </div>

          <div className="mt-10 space-y-6 md:hidden">
            {steps.map((step) => (
              <StepCard key={step.title} step={step} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="final-cta"
        className="relative overflow-hidden bg-slate-950 py-16 text-white"
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_20%_-10%,rgba(59,130,246,0.22),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(45,212,191,0.2),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="main-container relative px-5">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Final Snapshot
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-white">
                Ready to See What&apos;s Really Happening Inside Your Team?
              </h2>
              <p className="mt-4 text-sm text-slate-200">
                Efforti delivers a leadership-ready snapshot with risk alerts,
                capacity signals, and alignment insights - no extra meetings
                required.
              </p>

              <div className="mt-8">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                  <Image
                    src="/images/team-efficiency-demo/hero-dashboard.webp"
                    alt="Zoomed dashboard insight showing team capacity and delivery risks."
                    width={1600}
                    height={901}
                    className="h-60 w-full rounded-2xl object-cover object-right"
                    sizes="(min-width: 1024px) 520px, 100vw"
                  />
                  <div className="absolute bottom-6 left-6 rounded-xl border border-white/20 bg-slate-950/80 px-4 py-3 text-xs text-white">
                    <p className="font-semibold text-emerald-300">
                      Alignment insight
                    </p>
                    <p className="mt-1 font-medium">
                      3 teams drifting from priority roadmap
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <TeamEfficiencySnapshotForm
                source="Final CTA"
                content={{
                  subtitle:
                    "Get the executive snapshot sent directly to your inbox.",
                  submitLabel: "Get My Team Snapshot",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
