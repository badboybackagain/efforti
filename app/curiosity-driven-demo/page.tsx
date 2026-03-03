import Link from "next/link";
import TeamEfficiencySnapshotForm from "@/components/team-efficiency-demo/TeamEfficiencySnapshotForm";

const supportBullets = [
  "Identify hidden inefficiencies",
  "See capacity gaps before they escalate",
  "Make confident execution decisions",
];

const valueBlocks = [
  {
    title: "Visibility",
    description:
      "Instantly surface where work is drifting from priorities across teams.",
  },
  {
    title: "Risk Detection",
    description:
      "Spot overload, delivery risk, and bottlenecks before they compound.",
  },
  {
    title: "Decision Support",
    description:
      "Replace instinct with data-backed actions leadership can trust.",
  },
];

function DiagnosticScorecard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] ${
        compact ? "" : "lg:p-8"
      }`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Team Efficiency Score
          </p>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-full border border-emerald-400/60 bg-emerald-400/10 text-2xl font-semibold text-emerald-200">
              72
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Balanced</p>
              <p className="text-xs text-white/60">
                8% above last month
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Overload Risk
          </p>
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>Risk level</span>
              <span className="text-amber-200">Elevated</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-amber-400" />
            </div>
            <p className="mt-3 text-xs text-white/60">
              2 teams nearing capacity
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Alignment Score
          </p>
          <span className="text-xs font-semibold text-emerald-200">81%</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 text-xs text-white/70">
          {[
            { label: "Goals", value: "86%" },
            { label: "Resources", value: "79%" },
            { label: "Timeline", value: "77%" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-white/5 p-3 text-center"
            >
              <p className="text-xs text-white/60">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ValueCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="mt-3 text-sm text-slate-600">{description}</p>
    </div>
  );
}

export default function CuriosityDrivenDemoPage() {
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
                Diagnostic Hook
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
                What&apos;s Slowing Your Team Down? Find Out in Minutes.
              </h1>
              <p className="mt-5 text-lg text-slate-200">
                Efforti gives leaders an instant diagnostic view of workload,
                bottlenecks, and execution risks - without disrupting the team.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {supportBullets.map((bullet) => (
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
                  See The Full Diagnostic
                </Link>
                <p className="text-xs text-slate-300">
                  Takes less than 60 seconds. No obligation.
                </p>
              </div>

              <div className="mt-10">
                <DiagnosticScorecard />
              </div>
            </div>

            <div className="lg:col-span-5">
              <TeamEfficiencySnapshotForm
                id="ctaform"
                source="Hero form"
                content={{
                  title: "Run Your Free Team Efficiency Check",
                  subtitle:
                    "Get a diagnostic view of workload, bottlenecks, and risk.",
                  submitLabel: "Run My Free Check",
                  note: "Takes less than 60 seconds. No obligation.",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="main-container px-5">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-semibold text-slate-900">
                Most Execution Problems Don&apos;t Announce Themselves
              </h2>
              <p className="mt-4 text-sm text-slate-600">
                They appear as small uncertainties leaders live with - until
                delivery slows and meetings multiply.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Before
                  </p>
                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    Unclear workload signals
                  </p>
                  <div className="mt-4 space-y-3">
                    {[45, 62, 39].map((value, index) => (
                      <div key={`${value}-${index}`}>
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>Team {index + 1}</span>
                          <span>{value}%</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-slate-400"
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
                    After
                  </p>
                  <p className="mt-3 text-sm font-semibold text-emerald-800">
                    Optimized workload clarity
                  </p>
                  <div className="mt-4 space-y-3">
                    {[72, 81, 67].map((value, index) => (
                      <div key={`${value}-${index}`}>
                        <div className="flex items-center justify-between text-xs text-emerald-600">
                          <span>Team {index + 1}</span>
                          <span>{value}%</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-emerald-100">
                          <div
                            className="h-full rounded-full bg-emerald-400"
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="main-container px-5">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Value Blocks
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              What the diagnostic reveals for leadership
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {valueBlocks.map((block) => (
              <ValueCard key={block.title} {...block} />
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
                Final Diagnostic
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-white">
                Stop Guessing. Start Leading With Data.
              </h2>
              <p className="mt-4 text-sm text-slate-200">
                Get a leadership-ready report with efficiency scores, risk
                signals, and clear next steps.
              </p>

              <div className="mt-8">
                <DiagnosticScorecard compact />
              </div>
            </div>

            <div className="lg:col-span-6">
              <TeamEfficiencySnapshotForm
                source="Final CTA"
                content={{
                  title: "Run Your Free Team Efficiency Check",
                  subtitle: "Get the diagnostic report delivered to your inbox.",
                  submitLabel: "Get My Team Report",
                  note: "Takes less than 60 seconds. No obligation.",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
