import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "The Day I Realised Leadership Had Changed",
  description:
    "A reflection from DiSHA 2026 on visibility, delayed awareness, and how AI is reshaping leadership.",
  openGraph: {
    type: "article",
    url: "https://www.efforti.com/blog/the-day-i-realised-leadership-has-changed",
    title: "The Day I Realised Leadership Had Changed",
    description:
      "A reflection from DiSHA 2026 on visibility, delayed awareness, and how AI is reshaping leadership.",
    images: [
      {
        url: "https://www.efforti.com/assets/blog/the-day-i-realised-leadership-has-changed-og.jpg",
      },
    ],
    siteName: "Efforti",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Day I Realised Leadership Had Changed",
    description:
      "A reflection from DiSHA 2026 on visibility, delayed awareness, and how AI is reshaping leadership.",
    images: [
      "https://www.efforti.com/assets/blog/the-day-i-realised-leadership-has-changed-og.jpg",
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
              The Day I Realised Leadership Had Changed
            </h2>
            <div className="flex items-center gap-3">
              <div>
                <h3
                  data-ns-animate
                  data-delay="0.3"
                  className="text-tagline-1 font-medium"
                >
                  Rishabh Lalwani
                </h3>
                <time
                  dateTime="2026-02-14"
                  data-ns-animate
                  data-delay="0.4"
                  className="text-tagline-2 flex items-center gap-2 font-normal text-secondary/60 "
                >
                  Feb 14, 2026 <span>•</span> 6 min read
                </time>
              </div>
            </div>
          </header>

          <figure
            data-ns-animate
            data-delay="0.4"
            className="max-w-full rounded-lg md:rounded-4xl mb-20 overflow-hidden "
          >
            <Image
              src="/images/day-realised/thumbnail.jpg"
              className="w-full h-full object-cover object-center"
              alt="The Day I Realised Leadership Had Changed cover"
              width={2580}
              height={1440}
              sizes="100vw"
              priority
            />
          </figure>

          <main className="details-body">
            <p>
              It happened at DiSHA 2026, in the middle of a busy afternoon,
              between two sessions, when the noise of conversations briefly
              softened, and someone stood quietly at our booth, waiting to
              speak.
            </p>
            <p>
              He wasn’t there for a demo. He wasn’t curious about features. He
              wasn’t collecting brochures.
            </p>
            <p>“He just wanted to talk.”</p>
            <p>
              He said, “Last quarter, every report I had was positive. Every
              dashboard was green. Every manager said things were fine. Then,
              within two weeks, three major deliveries slipped, clients
              escalated, my board wanted explanations, and on top of that, my
              teams were exhausted. And I realised I had no clear answer to one
              simple question: when did this start going wrong?”
            </p>
            <p>
              He looked at me and added, “I didn’t lose control. I lost
              visibility.”
            </p>
            <p>That sentence stayed with me.</p>
            <p>
              Because it explains modern leadership better than any management
              book ever could.
            </p>
            <p>
              For years, leaders have been taught that good management is about
              staying informed. Attend reviews, read reports, track KPIs, hold
              meetings, follow processes and build governance.
            </p>
            <p>Most leaders today do all of this. Religiously.</p>
            <p>
              And yet, more organisations are struggling with delayed execution,
              hidden risks, and constant firefighting than ever before. Not
              because leaders are careless. Because the systems they rely on
              were built for a slower world.
            </p>
            <p>
              They were designed to report what happened yesterday. Not to warn
              what will happen tomorrow. So leaders end up driving while looking
              in the rear-view mirror. Everything looks fine until suddenly it
              isn’t.
            </p>

            <figure className="max-w-full rounded-lg md:rounded-4xl mb-20 overflow-hidden ">
              <Image
                src="/images/day-realised/Iinbw1.jpg"
                className="w-full h-full object-cover object-center"
                alt="Leaders reflecting on visibility and execution"
                width={1896}
                height={1000}
                sizes="100vw"
              />
            </figure>

            <p>
              At DiSHA 2026, I stood on stage and looked out at a room full of
              experienced project leaders, delivery heads, and business
              managers. Many of them had been managing complex programs for
              years. Some had led global teams. Some had scaled startups. Some
              had survived multiple transformations.
            </p>
            <p>
              And yet, before I even began speaking, I knew something important:
              almost everyone in that room was carrying the same silent
              frustration.
            </p>
            <p>
              They were working harder than ever.
              <br />
              And still feeling late.
            </p>
            <p>
              Late to risks.
              <br />
              Late to problems.
              <br />
              Late to difficult conversations.
              <br />
              Late to decisions that mattered.
            </p>
            <p>That realisation shaped everything I shared that day.</p>
            <p>
              During my session at DiSHA, there was a moment that captured this
              perfectly. I spoke about how “on track” has become the most
              dangerous phrase in project management. Not because it is wrong,
              but because it is overused. When everyone says “on track” by
              default, it stops being information and becomes a habit. It
              becomes a way of postponing uncomfortable conversations.
            </p>
            <p>You could see people nodding. They had lived this.</p>
            <p>
              Status meetings where nothing feels real. Reports that look
              perfect. Risks that appear only after damage is done.
            </p>
            <p>
              “It is not dishonesty. It is delayed.” And delay is expensive.
            </p>
            <p>
              This is where artificial intelligence enters the story, often
              misunderstood and often oversimplified.
            </p>
            <p>
              <strong>
                <em>
                  AI is not here to replace leadership. It is here to remove
                  blind spots.
                </em>
              </strong>
            </p>
            <p>
              Traditional systems depend on humans to notice problems and report
              them. AI systems observe patterns continuously. They notice when
              responses slow down. When dependencies stretch. When workloads
              pile up. When conversations become fragmented. When momentum
              weakens.
            </p>
            <p>
              Long before anyone raises a red flag. It is the difference between
              hearing bad news and seeing it coming. One reacts, and the other
              prepares.
            </p>

            <figure className="max-w-full rounded-lg md:rounded-4xl mb-20 overflow-hidden ">
              <Image
                src="/images/day-realised/Iinbw2.jpg"
                className="w-full h-full object-cover object-center"
                alt="A moment from DiSHA 2026"
                width={1896}
                height={1000}
                sizes="100vw"
              />
            </figure>

            <p>
              For most of my career, I believed that good leadership was about
              staying informed. If you attended the right meetings, reviewed the
              right reports, and tracked the right metrics, you could manage
              effectively. That belief was reinforced by every organisation I
              worked with. More dashboards meant more control. More tools meant
              better visibility. More meetings meant alignment.
            </p>
            <p>“It sounded logical, but it was wrong.”</p>
            <p>
              Over time, I began noticing a pattern. Projects were not failing
              because leaders lacked effort or intelligence. They were failing
              because leaders were discovering reality too late. By the time the
              dashboard turned red, the damage was already done. By the time an
              escalation happened, options were limited. By the time a risk was
              discussed openly, it had already become a cost.
            </p>
            <p>
              “We were not managing execution. We were managing explanations.”
            </p>
            <p>
              Later that day, a delivery head from a mid-sized technology
              company shared his experience with us. He told me that earlier, he
              spent most of his week chasing updates, calling people, following
              up, asking for clarifications, rechecking numbers and
              ,cross-verifying reports.
            </p>
            <p>He said, “I thought that was leadership.”</p>
            <p>
              Now, he sees execution health in real time. Not through more
              meetings. Through better signals. Through systems that connect
              scattered information into one coherent picture.
            </p>
            <p>
              He smiled and said, “My calendar is lighter. My decisions are
              faster. My stress is lower. Nothing magical changed. I just
              stopped managing in the dark.”
            </p>
            <p>That is the quiet transformation AI enables.</p>
            <p>
              What became clear at DiSHA was that leadership is quietly
              splitting into two paths.
            </p>
            <p>
              Some leaders are working harder every year. More meetings. More
              reviews. More pressure. More late nights. They carry the
              organisation on their shoulders, trying to compensate for weak
              systems with personal effort.
            </p>
            <p>
              Other leaders are building intelligent foundations. They invest in
              visibility. They integrate tools. They trust signals. They
              intervene early. They design flow instead of chasing chaos.
            </p>
            <p>“Same intelligence, same ambition, but different leverage.”</p>
            <p>
              Teams feel this difference long before financial reports show it.
            </p>
            <p>
              When leaders lack visibility, teams feel confused. Priorities keep
              shifting. Fire drills become normal. Stress becomes cultural.
              People stop trusting timelines.
            </p>
            <p>
              When leaders have clarity, work feels stable. Decisions make
              sense. Pressure reduces. Ownership strengthens. Energy rises.
            </p>
            <p>
              Several young managers told us at the event that what they want
              most is not more instructions, but fewer surprises. They want
              leaders who see problems forming, not exploding.
            </p>
            <p>AI-enabled leadership makes that possible.</p>
            <p>
              What DiSHA 2026 revealed most clearly is that this shift is
              already happening but quietly. Without headlines. Without slogans.
            </p>
            <p>
              Leadership is moving away from supervision and toward
              orchestration. Away from checking and toward guiding. Away from
              reacting and toward designing systems that think alongside humans.
            </p>
            <p>
              AI is becoming part of leadership infrastructure, like finance
              systems or communication platforms once were.
            </p>
            <p>Not optional but Foundational.</p>

            <p>
              The project leader who spoke to me in the morning returned in the
              evening.
            </p>
            <p>He looked thoughtful.</p>
            <p>
              He said, “I think I finally understand what went wrong. It wasn’t
              that my team failed. It was then that I found out too late.”
            </p>
            <p>
              That is the real leadership risk of our time. Delayed awareness.
            </p>
            <p>
              In a fast-moving world, knowing late is almost the same as not
              knowing at all.
            </p>
            <p>We often say that leadership is about having answers.</p>
            <p>
              In the age of AI, leadership is about building environments where
              answers appear early.
            </p>
            <p>Where signals are visible.</p>
            <p>Where reality is shared.</p>
            <p>Where decisions are timely.</p>
            <p>Where “on track” actually means something again.</p>
            <p>
              AI does not make leaders less important. It makes average
              leadership obsolete. The future belongs to leaders who combine
              human judgment with machine intelligence and turn complexity into
              clarity.
            </p>
            <p>
              <strong>
                <em>“Not someday, its Now.”</em>
              </strong>
            </p>
            <p className="font-semibold">
              Download our Leadership Clarity Index report, just made for
              leaders like you.
            </p>
          </main>
        </div>

        <section className="pt-12" aria-label="Leadership Clarity Index Report">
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
