import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "5 Critical Project Leadership Questions from DiSHA 2026",
  description:
    "Discover the 5 fundamental questions shaping project leadership in 2026. Learn how to spot risks early and lead without micromanaging.",
  openGraph: {
    type: "article",
    url: "https://www.efforti.com/blog/keep-teams-aligned-without-meetings",
    title: "5 Critical Project Leadership Questions from DiSHA 2026",
    description:
      "Why alignment doesn’t come from more meetings—and how leaders build shared context that scales.",
    images: [
      {
        url: "https://www.efforti.com/assets/blog/aligned-without-meetings-og.jpg",
      },
    ],
    siteName: "Efforti",
  },
  twitter: {
    card: "summary_large_image",
    title: "5 Critical Project Leadership Questions from DiSHA 2026",
    description:
      "A leadership perspective on building alignment without meeting overload.",
    images: [
      "https://www.efforti.com/assets/blog/aligned-without-meetings-og.jpg",
    ],
  },
};

export default function Home() {
  return (
    <>
      <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[200px] xl:pt-[180px] md:pt-42 sm:pt-36 pt-32">
        <div className="main-container">
          <header className="blog-head">
            <h2 className="max-w-[884px]">
              Five Questions Every Project Leader Is Asking Today: Insights from
              DiSHA 2026
            </h2>
            <div className="flex items-center gap-3">
              <div>
                <h3
                  data-ns-animate
                  data-delay="0.3"
                  className="text-tagline-1 font-medium"
                >
                  Team Efforti
                </h3>
                <time
                  dateTime="2014-03-13"
                  data-ns-animate
                  data-delay="0.4"
                  className="text-tagline-2 flex items-center gap-2 font-normal text-secondary/60 "
                >
                  Feb 9, 2026 <span>•</span> 5 min read
                </time>
              </div>
            </div>
          </header>
          <figure
            data-ns-animate
            data-delay="0.4"
            className="max-w-full rounded-lg md:rounded-4xl my-10 md:my-[70px] overflow-hidden"
          >
            <Image
              src="/images/news/disha2026/_DSC0165.jpg"
              className="w-full h-full object-cover object-center"
              alt="How leaders keep teams aligned without meetings"
              width={2580}
              height={1440}
              sizes="100vw"
              priority
            />
          </figure>
          <main className="details-body">
            <p>
              DiSHA 2026 offered more than a gathering of project professionals.
              It offered a clear view into how leadership is evolving in an age
              where complexity is rising faster than traditional management
              systems can adapt.
            </p>
            <p>
              As a Gold Partner, Efforti had the opportunity to engage closely
              with project leaders, delivery heads, and business managers across
              industries. Through conversations at our booth, discussions during
              sessions, and informal exchanges between events, a consistent
              pattern emerged. Leaders were not questioning their teams’
              commitment or capability. Instead, they were questioning whether
              they were seeing the full reality of execution early enough to
              act.
            </p>
            <p>
              Beneath different words and contexts, the same concerns surfaced
              repeatedly. They reflected deeper shifts in how work is organised,
              how risks develop, and how decisions are made in modern
              organisations.
            </p>
            <p>
              These conversations revealed five fundamental questions that are
              shaping leadership today.
            </p>
            <figure className="max-w-full rounded-lg md:rounded-3xl overflow-hidden">
              <Image
                src="/images/news/disha2026/1.jpg"
                className="w-full h-full object-cover object-center"
                alt="Project leadership panel at DiSHA 2026"
                width={2580}
                height={1440}
                sizes="100vw"
              />
            </figure>

            <h3>1. How Do I Know If “On Track” Is Actually Real?</h3>
            <p>
              One of the most common concerns raised at DiSHA 2026 was the
              reliability of project status.
            </p>
            <p>
              Many leaders shared experiences of initiatives that appeared
              stable for months before unravelling rapidly. Reports were
              positive, dashboards were green, and review meetings offered
              reassurance. Yet when delivery pressure increased, hidden
              dependencies and unresolved risks surfaced all at once.
            </p>
            <p>
              This pattern is becoming more common because most reporting
              systems are designed to summarise past activity rather than detect
              emerging fragility. Leaders are often presented with polished
              snapshots of progress instead of dynamic views of execution
              health. As a result, “on track” becomes a comforting phrase that
              masks early warning signs.
            </p>
            <p>
              Project leaders today are seeking deeper visibility rather than
              more frequent updates. They want to understand how work is
              progressing beneath the surface, where momentum is weakening, and
              where small delays are accumulating into larger risks. This shift
              from summaries to signals is becoming a defining feature of modern
              leadership.
            </p>

            <h3>2. How Do I Reduce Follow-Ups Without Losing Control?</h3>
            <p>Another recurring concern was operational overload.</p>
            <p>
              Many leaders admitted that a significant portion of their time is
              spent following up on updates, clarifying responsibilities, and
              reconciling information from multiple systems. These activities
              are rarely strategic, yet they consume enormous energy.
            </p>
            <p>
              This behaviour is not driven by a desire to micromanage. It is
              driven by uncertainty. When information is fragmented and
              inconsistent, leaders compensate by increasing personal
              involvement. Over time, this creates fatigue for both managers and
              teams.
            </p>
            <p>
              At DiSHA, leaders expressed a growing desire for systems that
              embed accountability and transparency into daily workflows. When
              progress is visible and ownership is clear, trust increases
              naturally. Follow-ups become the exception rather than the rule,
              allowing leaders to focus on higher-value work such as planning,
              mentoring, and innovation.
            </p>

            <h3>3. How Do I Spot Risks Before They Become Escalations?</h3>
            <p>
              Risk management was one of the most discussed topics at the event.
            </p>
            <p>
              Many participants reflected on how major issues rarely emerge
              suddenly. Instead, they develop gradually through delayed
              responses, small misalignments, overloaded individuals, and weak
              communication channels. These early indicators are rarely visible
              in traditional project reports.
            </p>
            <p>
              By the time a risk becomes a formal escalation, leaders often have
              limited room to manoeuvre. Budgets are committed, timelines are
              compressed, and stakeholder expectations are fixed. At that stage,
              solutions tend to be reactive and costly.
            </p>
            <p>
              Project leaders increasingly recognise the importance of
              identifying risks while they are still manageable. AI-enabled
              execution systems play a critical role by analysing work patterns
              continuously and highlighting subtle changes in behaviour and
              performance. This enables earlier intervention and more
              sustainable outcomes.
            </p>
            <figure className="max-w-full rounded-lg md:rounded-3xl overflow-hidden">
              <Image
                src="/images/news/disha2026/2.jpg"
                className="w-full h-full object-cover object-center"
                alt="Efforti team engaging with attendees at DiSHA 2026"
                width={2580}
                height={1440}
                sizes="100vw"
              />
            </figure>

            <h3>4. How Do I Lead Without Micromanaging?</h3>
            <p>
              Many conversations at DiSHA 2026 touched on the challenge of
              maintaining effective leadership without excessive oversight.
            </p>
            <p>
              As organisations become more distributed and cross-functional,
              direct supervision becomes less practical. At the same time,
              leaders remain accountable for delivery outcomes. This creates a
              delicate balance.
            </p>
            <p>
              Some leaders respond by increasing control through additional
              reviews and checkpoints. Others disengage and hope for the best.
              Neither approach works well at scale.
            </p>
            <p>
              What leaders increasingly value are transparent execution
              environments where progress, obstacles, and dependencies are
              visible without constant inquiry. When systems provide reliable,
              real-time insight, leaders can focus on enabling performance
              rather than monitoring activity. In this context, technology
              becomes a foundation for trust rather than control.
            </p>

            <figure
              data-ns-animate
              data-delay="0.4"
              className="max-w-full rounded-lg md:rounded-4xl overflow-hidden"
            >
              <iframe
                src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7427660406204133376?compact=1"
                className="w-full h-[700px] md:h-[800px]"
                frameBorder={0}
                allowFullScreen
                loading="lazy"
                title="LinkedIn post: Efforti at DiSHA 2026"
              />
            </figure>

            <h3>5. How Do I Make Better Decisions Without More Meetings?</h3>
            <p>
              Decision fatigue was another strong theme throughout the event.
            </p>
            <p>
              Many leaders described spending long hours in review meetings that
              generated extensive discussion but limited clarity. Information
              was scattered across presentations, spreadsheets, and messaging
              platforms. Context was often missing, and conclusions were
              tentative.
            </p>
            <p>
              This environment leads to delayed decisions or decisions based
              primarily on intuition. While experience remains invaluable,
              relying solely on judgment in complex systems increases risk.
            </p>
            <p>
              Leaders expressed a strong interest in tools that synthesise
              execution data into coherent narratives. AI-powered analysis and
              summarisation help transform raw activity into actionable insight.
              This does not eliminate the need for discussion, but it makes
              those discussions more focused and productive.
            </p>
            <p>The goal is not fewer meetings, but better decisions.</p>

            <h3>What These Questions Tell Us About Modern Leadership</h3>
            <p>
              Taken together, these five questions reveal a fundamental shift in
              leadership priorities.
            </p>
            <p>
              Leadership is no longer primarily about managing tasks or
              enforcing processes. It is about building reliable visibility into
              how work actually unfolds.
            </p>
            <p>
              It requires the ability to interpret signals, anticipate
              disruptions, and act before momentum is lost. It requires systems
              that support human judgment rather than replace it.
            </p>
            <p>
              At DiSHA 2026, leaders demonstrated a growing awareness that
              execution intelligence is becoming a core leadership capability
              rather than a supporting function.
            </p>

            <h3>How These Insights Shape Our Work at Efforti</h3>
            <p>
              As Gold Partner at DiSHA 2026, our primary objective was to
              listen.
            </p>
            <p>
              Every conversation, question, and feedback point reinforced our
              belief that organisations need an execution layer that connects
              tools, captures real work patterns, and applies intelligence to
              surface meaningful insights.
            </p>
            <p>
              These interactions continue to inform how we evolve our platform,
              our partnerships, and our approach to leadership enablement. Our
              focus remains on helping leaders see clearly, decide confidently,
              and execute predictably.
            </p>
            <p>In today’s environment, clarity is not a luxury.</p>
            <p>It is a responsibility.</p>

            <h3>Looking Ahead</h3>
            <p>
              DiSHA 2026 provided more than exposure. It offered perspective.
            </p>
            <p>
              It demonstrated that leaders across industries are grappling with
              similar challenges and searching for more intelligent ways to
              navigate complexity. The future of leadership lies at the
              intersection of human experience and machine intelligence, where
              intuition is strengthened by evidence and complexity is
              transformed into understanding.
            </p>
            <p>
              The questions raised at DiSHA are not temporary. They are shaping
              how organisations will execute, compete, and grow in the years
              ahead.
            </p>
            <p>
              Those who learn to answer them well will define the next
              generation of leadership.
            </p>
          </main>
        </div>
        <section className="pt-12" aria-label="Use Case Overview">
          <div className="2xl:max-w-[1440px] xl:max-w-[1260px] lg:max-w-[980px] mx-auto xl:px-0 px-5">
            <div
              data-ns-animate
              data-delay="0.1"
              className="xl:py-[70px] md:py-14 py-10 relative xl:px-20 md:px-10 px-6 bg-secondary  rounded-[20px] grid grid-cols-12 xl:gap-[100px] md:gap-y-14 gap-y-10 items-center overflow-hidden"
            >
              <div
                data-ns-animate
                data-delay="0.1"
                data-offset="200"
                className="absolute -z-0 left-27 -top-50 -translate-x-1/2 w-[600px] h-[600px] rotate-[205deg] select-none pointer-events-none"
              >
                <figure>
                  <img
                    className="size-full object-cover object-top"
                    src="/images/ns-img-493.png"
                    alt="Decorative gradient background"
                  />
                </figure>
              </div>
              <div
                data-ns-animate
                data-delay="0.1"
                data-offset="200"
                className="absolute -z-0 -right-60 -bottom-50 w-[600px] h-[600px] rotate-[-305deg] select-none pointer-events-none"
              >
                <figure>
                  <img
                    className="size-full object-cover object-top"
                    src="/images/ns-img-493.png"
                    alt="Decorative gradient background"
                  />
                </figure>
              </div>
              <div className="col-span-12 xl:col-span-6 relative z-10 order-1 md:order-none">
                <div className="mx-auto xl:ml-auto">
                  <div className="relative md:h-[360px]">
                    {/* Mobile/tablet stack */}
                    <div className="flex flex-col gap-4 md:hidden">
                      <figure className="aspect-[4/3] rounded-lg overflow-hidden hidden md:block shadow-md">
                        <img
                          src="/images/sb/playbook/2.jpg"
                          alt="Team collaborating"
                          className="w-full h-full object-cover"
                        />
                      </figure>
                      <figure className="aspect-[3/4] rounded-lg overflow-hidden hidden md:block shadow-md">
                        <img
                          src="/images/sb/playbook/1.jpg"
                          alt="Smiling person on phone"
                          className="w-full h-full object-cover"
                        />
                      </figure>
                      <figure className="aspect-[4/3] rounded-lg overflow-hidden shadow-md">
                        <img
                          src="/images/sb/playbook/3.jpg"
                          alt="Person using phone outdoors"
                          className="w-full h-full object-cover"
                        />
                      </figure>
                    </div>

                    {/* Desktop clustered layout */}
                    <div className="hidden md:flex gap-4">
                      <div
                        data-ns-animate
                        data-delay="0.2"
                        className="space-y-3"
                      >
                        <figure className="mt-28 h-[200px] w-[160px] rounded-lg overflow-hidden shadow-lg">
                          <img
                            src="/images/sb/playbook/1.jpg"
                            alt="Smiling person on phone"
                            className="w-full h-full object-cover"
                          />
                        </figure>
                      </div>
                      <div>
                        <div
                          data-ns-animate
                          data-delay="0.2"
                          className="space-y-3"
                        >
                          <figure className="rounded-lg w-[300px] overflow-hidden shadow-lg">
                            <img
                              src="/images/sb/playbook/2.jpg"
                              alt="Team collaborating"
                              className="w-full h-full object-cover"
                            />
                          </figure>
                        </div>
                        <div
                          data-ns-animate
                          data-delay="0.2"
                          className="space-y-3"
                        >
                          <figure className="mt-5 rounded-lg w-[240px] overflow-hidden shadow-lg">
                            <img
                              src="/images/sb/playbook/3.jpg"
                              alt="Person using phone outdoors"
                              className="w-full h-full object-cover"
                            />
                          </figure>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-12 xl:col-span-6 relative z-10 order-2 md:order-none">
                <div className="space-y-5 xl:max-w-full max-w-[500px] mx-auto xl:mx-0 text-center xl:text-left">
                  <div data-ns-animate data-delay="0.2" className="space-y-3">
                    <h2
                      data-ns-animate
                      data-delay="0.3"
                      className="text-accent"
                    >
                      Download our Leadership Clarity Index Report
                    </h2>
                    <p data-ns-animate data-delay="0.2" className="text-white">
                      Just made for leaders like you
                    </p>

                    <div className="flex md:flex-row flex-col gap-y-3 md:gap-y-0 items-center gap-x-4 w-full md:w-auto mt-7">
                      <div
                        data-ns-animate
                        data-delay="0.4"
                        data-direction="left"
                        data-offset="50"
                        data-instant
                        className="w-[90%] md:w-auto"
                      >
                        <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                          <a
                            href="/resources/whitepapers/leadership-clarity-index-report"
                            className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-lg-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2  text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                          >
                            <span className="capitalize inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                              Download Now
                            </span>

                            <div className="relative overflow-hidden size-6">
                              <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M11 5H13V7H11V5Z" />
                                  <path d="M5 5H7V7H5V5Z" />
                                  <path d="M14 8H16V10H14V8Z" />
                                  <path d="M8 8H10V10H8V8Z" />
                                  <path d="M17 11H19V13H17V11Z" />
                                  <path d="M11 11H13V13H11V11Z" />
                                  <path d="M14 14H16V16H14V14Z" />
                                  <path d="M8 14H10V16H8V14Z" />
                                  <path d="M11 17H13V19H11V17Z" />
                                  <path d="M5 17H7V19H5V17Z" />
                                </svg>
                              </span>

                              <span className="group-hover/btn-v2:translate-x-6 absolute -translate-x-2 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M11 5H13V7H11V5Z" />
                                  <path d="M5 5H7V7H5V5Z" />
                                  <path d="M14 8H16V10H14V8Z" />
                                  <path d="M8 8H10V10H8V8Z" />
                                  <path d="M17 11H19V13H17V11Z" />
                                  <path d="M11 11H13V13H11V11Z" />
                                  <path d="M14 14H16V16H14V14Z" />
                                  <path d="M8 14H10V16H8V14Z" />
                                  <path d="M11 17H13V19H11V17Z" />
                                  <path d="M5 17H7V19H5V17Z" />
                                </svg>
                              </span>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
