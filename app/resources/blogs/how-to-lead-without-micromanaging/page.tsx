import FaqSectionLTR from "@/components/FaqSectionLTR";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How Business Owners Can Lead Without Micromanaging in 2026",
  description:
    "Learn how business owners can lead without micromanaging in 2026 using execution visibility, async updates, ownership clarity, and early risk signals.",
  openGraph: {
    type: "article",
    url: "https://www.efforti.com/blog/lead-without-micromanaging-2026",
    title: "How Business Owners Can Lead Without Micromanaging in 2026",
    description:
      "Learn how business owners can lead without micromanaging in 2026 using execution visibility, async updates, ownership clarity, and early risk signals.",
    images: [
      {
        url: "https://www.efforti.com/assets/blog/lead-without-micromanaging-2026-og.jpg",
      },
    ],
    siteName: "Efforti",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Business Owners Can Lead Without Micromanaging in 2026",
    description:
      "A practical 2026 guide for business owners to lead without micromanaging using async updates, execution visibility, and early risk signals.",
    images: [
      "https://www.efforti.com/assets/blog/lead-without-micromanaging-2026-og.jpg",
    ],
  },
};

export default function Home() {
  const faqs = [
    {
      question: "What does leading without micromanaging actually mean?",
      answer:
        "Leading without micromanaging means staying informed about execution without constantly checking in on people. Instead of asking for frequent updates, leaders rely on clear ownership, async progress signals, and early risk indicators. The focus shifts from monitoring activity to guiding outcomes and stepping in only when attention is truly needed.",
    },

    {
      question:
        "Why do business owners micromanage even when they trust their teams?",
      answer:
        "Most micromanagement is driven by lack of visibility, not lack of trust. When progress, risks, and ownership are unclear, leaders compensate by asking more questions and following up frequently.Better execution clarity naturally reduces the urge to micromanage.",
    },

    {
      question: "How do async updates reduce the need for constant followups?",
      answer:
        "Async updates reduce follow-ups by providing context upfront. Instead of simply stating progress, effective async updates explain what changed, why it matters, and whether timelines or outcomes are impacted. When leaders get this context early, they don’t need to ask clarifying questions later.",
    },

    {
      question:
        "What are execution signals and why are they important for leaders?",
      answer:
        "Execution signals are real-time indicators that show how work is progressing. These include ownership status, task movement, dependency delays, and blocker patterns. They help leaders understand execution health without meetings, making it easier to intervene early and avoid last-minute surprises.",
    },

    {
      question: "How can leaders stay informed without daily status meetings?",
      answer:
        "Leaders can stay informed by using centralized execution views that combine async updates, ownership tracking, and risk signals.When information is always visible and up to date, daily status meetings become unnecessary, and leaders can focus on decisions rather than data collection.",
    },

    {
      question: "What is exception-based leadership?",
      answer:
        "Exception-based leadership means leaders focus only on deviations from plan instead of monitoring everything. Leaders are alerted when tasks stall, deadlines slip, or risks increase. This approach reduces unnecessary involvement while ensuring critical issues receive timely attention.",
    },

    {
      question: "How does predictive risk visibility help business owners?",
      answer:
        "Predictive risk visibility helps leaders identify problems before they impact delivery. By tracking patterns like slowing progress or repeated delays, leaders can act early instead of reacting after deadlines are missed. This leads to smoother execution and less firefighting.",
    },

    {
      question: "Why is ownership clarity more important than tracking tasks?",
      answer:
        "Tracking tasks shows activity, but ownership clarity shows accountability. When every task has a clearly visible owner, leaders know exactly who is responsible for outcomes. This reduces confusion, speeds up decisions, and eliminates the need for repeated follow-ups.",
    },

    {
      question: "How do modern leaders measure progress without micromanaging?",
      answer:
        "Modern leaders measure progress using momentum indicators rather than task volume.These include completion trends, blocker resolution speed, and decision turnaround time. Momentum metrics show whether work is moving forward, without requiring constant oversight.",
    },

    {
      question: "What tools do leaders use to avoid micromanagement in 2026?",
      answer:
        "In 2026, leaders rely on execution intelligence platforms that centralize updates, ownership, risks, and progress signals. These systems act as a leadership layer across teams, helping business owners stay informed and proactive without interrupting daily work.",
    },

    {
      question: "How does Effort Intelligence support hands off leadership?",
      answer:
        "Effort Intelligence focuses on turning daily work signals into leadership-ready insights. It surfaces ownership gaps, execution risks, and momentum trends early, allowing leaders to guide outcomes without chasing updates. The result is clarity without control and confidence without micromanagement.",
    },

    {
      question: "Can small and mid-sized businesses really lead this way?",
      answer:
        "Yes. SMBs benefit even more because leaders are closer to execution. With async updates and centralized visibility, SMB owners can scale without becoming bottlenecks, enabling teams to move faster while leadership stays informed.",
    },
  ];

  return (
    <>
      <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[120px] xl:pt-[180px] md:pt-42 sm:pt-36 pt-32">
        <div className="main-container">
          <header className="blog-head">
            <h2 className="max-w-[884px]">
              How Business Owners Can Lead Without Micromanaging in 2026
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
                  Jan 1, 2026 <span>•</span> 5 min read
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
              src="/images/blogs-big/how_business_owners_can.jpg"
              className="w-full h-full object-cover object-center"
              alt="How business owners can lead without micromanaging"
              width={2580}
              height={1440}
              sizes="100vw"
              priority
            />
          </figure>
          <main className="details-body">
            <p>
              Leading without micromanaging is becoming a critical leadership
              skill for business owners in 2026. Micromanagement isn’t a
              leadership style; it’s often a symptom of poor execution
              visibility.
            </p>

            <p>
              When business owners don’t know what’s really happening, they step
              in more than needed asking for updates, chasing follow-ups, and
              sitting through status meetings that add little value.
            </p>

            <p>
              By 2026, this approach will be unsustainable. Modern leaders are
              learning how to lead without micromanaging by shifting toward
              asynchronous execution visibility, real-time signals, and early
              risk awareness. They stay informed without interrupting teams and
              step in only when it truly matters.
            </p>

            <h3>
              Below are eight practical ways business owners can lead
              confidently without micromanaging in 2026.
            </h3>
            <h5>1. How live execution visibility replaces status meetings</h5>

            <p>
              Most business owners rely on weekly or daily status meetings to
              understand progress. These meetings summarize work that has
              already happened and often miss what’s quietly going wrong.
            </p>

            <p>
              The result? Leaders still feel unsure, so they ask more questions
              later.
            </p>
            <p>
              <b>What works better in 2026</b>
            </p>
            <p>These signals often encompass:</p>

            <h4>Tasks that are advancing versus those that are stuck.</h4>

            <h4>Dependencies that are awaiting resolution from others.</h4>

            <h4>Work that is veering off course.</h4>
            <br />
            <p>
              <b>Why does it matter?</b>
            </p>
            <p>
              Studies indicate that managers devote as much as 65% of their time
              gathering updates, rather than making decisions. Meetings, while
              time-consuming, often fail to clarify.
            </p>
            <p>
              <b>The impact on leadership</b>
            </p>
            <p>
              When progress is consistently visible, leaders don't need to rely
              on meetings to stay updated. They already have a clear picture of
              the situation.
            </p>

            <h5>2. Why ownership clarity reduces micromanagement</h5>

            <p>
              Micromanagement tends to increase when ownership is ambiguous.
              Leaders ask questions primarily to determine who is accountable.
              Teams remain occupied, but accountability becomes less defined.
            </p>
            <p>
              <b>What works better in 2026</b>
            </p>

            <p>
              High-performing organizations are already focusing on ownership
              signals, not just activity.
            </p>

            <h4>Here's what clear ownership looks like:</h4>

            <h4>A single, accountable owner for each task.</h4>

            <h4>Ownership is transparent to all.</h4>

            <h4>Changes in responsibility are clearly defined.</h4>
            <br />
            <p>
              <b>Why does it matter?</b>
            </p>

            <p>
              Teams with strong accountability are twice as likely to meet their
              deadlines and commitments.
            </p>

            <p>
              <b>The impact on leadership</b>
            </p>

            <p>
              When ownership is clear, leaders don't have to constantly chase
              updates. They can trust the system and the people within it.
            </p>

            <h5>3. How async updates reduce micromanagement and follow-ups</h5>

            <p>
              Updates often sound like this: "On track," "In progress," or
              "Almost done." These updates, as they stand, often leave leaders
              with more questions than answers.
            </p>

            <p>
              <b>What works better in 2026</b>
            </p>

            <p>
              {" "}
              Async updates are built to address leadership's needs from the
              start.
            </p>

            <p>Effective async updates should cover:</p>

            <h4>What's changed since the last update.</h4>

            <h4>The significance of that change.</h4>

            <h4>Any impact on timelines, costs, or results.</h4>
            <br />
            <p>
              <b>Why does it matter?</b>
            </p>

            <p>
              Almost 70% of obstacles emerge informally in chats, calls, or
              casual conversations and never get to leadership in a timely
              manner.
            </p>

            <p>
              <b>The impact on leadership</b>
            </p>

            <p>
              When updates clarify the impact, leaders don't need to seek
              further explanation. Decisions are made more quickly, and
              interruptions are significantly reduced.
            </p>

            <h5>4. What exception-based leadership looks like in practice</h5>

            <p>
              Without clear risk indicators, leaders are forced to keep a close
              eye on everything, leading to constant oversight and frequent
              interference.
            </p>

            <p>
              <b>What works better in 2026</b>
            </p>

            <p>
              Leaders embrace exception-based leadership, focusing their
              attention only on what strays from the plan.
            </p>

            <p>Common exception signals include:</p>

            <h4>Tasks that are delayed beyond a predetermined threshold.</h4>

            <h4>Repeated dependency issues.</h4>

            <h4>Owners taking on too much work simultaneously.</h4>
            <br />
            <p>
              <b>Why does it matter?</b>
            </p>

            <p>
              Exception-based systems cut down on unnecessary leadership
              involvement by 30–40%, and simultaneously improve outcomes.
            </p>

            <p>
              <b>The impact on leadership</b>
            </p>

            <p>
              Leaders intervene less frequently, but with much greater
              precision.
            </p>

            <h5>
              5. How early risk signals help leaders avoid micromanagement
            </h5>

            <p>
              Leaders often learn of issues only when deadlines are missed or
              clients voice their dissatisfaction. Consequently, follow-ups
              become a scramble to put out fires.
            </p>

            <p>
              <b>What works better in 2026</b>
            </p>

            <p>
              Contemporary teams leverage early warning signs to anticipate
              problems before they escalate.
            </p>

            <p>These indicators encompass:</p>

            <h4>Diminished response times</h4>

            <h4>A rise in rework</h4>

            <h4>Frequent deadline revisions</h4>
            <br />
            <p>
              <b>Why does it matter?</b>
            </p>

            <p>
              42% of leaders acknowledge that they uncover execution problems
              too late to mitigate their impact.
            </p>

            <p>
              <b>The impact on leadership</b>
            </p>

            <p>
              Predictive signals allow leadership to transition from a reactive
              stance to a proactive one, thereby reducing stress and minimizing
              last minute crises.
            </p>
            <h5>6. Measure momentum, not busyness</h5>

            <p>
              Teams seem occupied, yet leaders find it hard to gauge genuine
              advancement. Activity often gets confused with actual
              productivity.
            </p>

            <p>
              <b>What works better in 2026</b>
            </p>

            <p>
              Leaders prioritize momentum metrics, rather than just the sheer
              number of tasks.
            </p>

            <h4>Momentum signals encompass:</h4>

            <h4>Planned versus completed work, tracked over time</h4>

            <h4>The speed at which decisions are made</h4>

            <h4>The time it takes to clear obstacles</h4>
            <br />
            <p>
              <b>Why does it matter?</b>
            </p>

            <p>
              Teams that are assessed based on outcomes complete work 20–25%
              faster than those evaluated solely on activity.
            </p>

            <p>
              <b>The impact on leadership</b>
            </p>

            <p>
              Leaders have confidence in execution because progress is both
              visible and quantifiable.
            </p>
            <h5>7. Centralize execution signals in one place</h5>
            <p>
              Information is dispersed across various tools, emails, chats, and
              meetings. Leaders often find themselves grappling with a lack of
              clarity.
            </p>

            <p>
              <b>What works better in 2026</b>
            </p>

            <p>
              Execution intelligence is consolidated into a unified leadership
              perspective.
            </p>

            <p>This perspective encompasses:</p>

            <h4>Asynchronous updates</h4>
            <h4>Accountability and advancement</h4>
            <h4>Potential pitfalls and interdependencies</h4>
            <br />
            <p>
              <b>Why does it matter?</b>
            </p>

            <p>
              When information is scattered, leaders tend to micromanage,
              whether they intend to or not. Centralization rebuilds trust.
            </p>

            <p>
              <b>The impact on leadership</b>
            </p>

            <p>
              Leaders can avoid constant interruptions because clarity is
              readily accessible.
            </p>
            <h5>8. Redefine leadership presence without being "always on"</h5>
            <p>
              Many leaders mistakenly believe that being present means being
              constantly involved. This approach often results in burnout, both
              for leaders and their teams.
            </p>

            <p>
              <b>What works better in 2026</b>
            </p>

            <p>Leadership presence is characterized by:</p>

            <h4>Providing clear direction from the outset.</h4>
            <h4>Making swift, well-informed decisions.</h4>
            <h4>Stepping in promptly when necessary.</h4>
            <br />
            <p>
              <b>Why does this matter?</b>
            </p>

            <p>
              Leadership that minimizes interruptions fosters greater autonomy,
              boosts morale, and accelerates execution.
            </p>

            <p>
              <b>The impact on leadership</b>
            </p>

            <p>
              Teams feel trusted. Leaders can concentrate on growth, rather than
              micromanaging.
            </p>
            <h5>The key takeaway</h5>
            <p>
              Micromanagement is a systemic issue, not a failure of
              leadership.Leadership in 2026 will prioritize designing how work
              reports itself, rather than simply observing it.
            </p>

            <p>
              Business owners who scale successfully won’t rely on memory,
              meetings, or manual follow-ups to stay aligned. They’ll operate
              with systems that surface progress, ownership, and risk
              automatically, allowing leadership attention to stay focused on
              decisions that move the business forward.
            </p>

            <p>
              This is the role of Effort Intelligence: creating a leadership
              layer where execution is continuously visible, not constantly
              explained. When clarity is built into how teams operate, trust
              replaces oversight, speed replaces friction, and leaders can guide
              outcomes without standing in the way.That’s how modern
              organizations grow calmly, confidently, and without
              micromanagement.
            </p>

            <p>
              <b>Note for leaders</b>
            </p>

            <p>
              Many of the patterns discussed in this blog clear ownership,
              delayed risk visibility, and leadership overload are measurable.
              In our Leadership Clarity Index report, we analyze how growing
              organizations score on execution visibility and what separates
              teams that scale calmly from those that rely on constant
              oversight. The findings reinforce one shift clearly: as work
              becomes more complex, leadership clarity must be designed, not
              managed.
            </p>

            <div className="mt-10 group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
              <Link
                href="#"
                className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
              >
                <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                  Download Report
                </span>

                <div className="relative overflow-hidden size-6">
                  {/* <!-- one  --> */}
                  <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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

                  {/* <!-- two  --> */}
                  <span className="group-hover/btn-v2:translate-x-6 absolute -translate-x-2 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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
              </Link>
            </div>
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
      <FaqSectionLTR faqs={faqs} />
    </>
  );
}
