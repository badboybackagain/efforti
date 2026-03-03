import Image from "next/image";

type LearnItem = {
  image: string;
  title: string;
  description: string;
};

type LearnSectionContent = {
  badge: string;
  heading: string;
  headingEmphasis: string;
  items: LearnItem[];
};

const defaultContent: LearnSectionContent = {
  badge: "Why Book a demo",
  heading: "What you’ll learn in your",
  headingEmphasis: "30-minute session",
  items: [
    {
      image: "/images/features/ai-dashboard/daily-pulse.jpg",
      title: "Real-time visibility across teams",
      description:
        "See how Efforti surfaces workloads, blockers, priorities, and execution signals in one integrated dashboard.",
    },
    {
      image: "/images/features/ai-dashboard/effort-map.jpg",
      title: "Predictive & prescriptive execution intelligence",
      description:
        "Learn how Efforti identifies risks early and recommends proactive next steps.",
    },
    {
      image: "/images/features/ai-dashboard/meeting-insights.jpg",
      title: "Automated alignment workflows",
      description:
        "Experience how Efforti eliminates manual follow-ups, status chasing, and miscommunication.",
    },
  ],
};

export default function LearnSection({
  content = defaultContent,
}: {
  content?: LearnSectionContent;
}) {
  return (
    //      <!-- =========================
    // Feature section
    // ===========================-->
    <section className="pb-16 pt-16 md:pb-20 md:pt-20 lg:pb-[90px] lg:pt-[90px] xl:pb-[100px] xl:pt-[100px] bg-white ">
      <div className="main-container">
        <div className="text-center mb-12 md:mb-[70px]">
          <span
            className="badge mb-3.5 md:mb-5"
            data-ns-animate
            data-delay="0.2"
            style={{
              background: "#ffffff",
              border: "2px solid #343434",
              fontWeight: "500",
            }}
          >
            {content.badge}
          </span>
          <h2 data-ns-animate data-delay="0.3">
            {content.heading} <br />
            <span className="text-gradient-strong">
              {content.headingEmphasis}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-12 items-center gap-y-12 sm:gap-x-8">
          {content.items.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              data-ns-animate
              data-delay={(0.4 + index * 0.2).toFixed(1)}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
            >
              <figure className="mb-3">
                <Image
                  src={item.image}
                  alt={item.title}
                  className="w-full rounded-xl block"
                  width={4858}
                  height={3162}
                  sizes="(max-width: 1024px) 90vw, 360px"
                />
                <Image
                  src={item.image}
                  alt={item.title}
                  className="w-full rounded-xl hidden"
                  width={4858}
                  height={3162}
                  sizes="(max-width: 1024px) 90vw, 360px"
                />
              </figure>
              <h3 className="text-heading-6 md:text-heading-5 mb-1 font-normal">
                {item.title}
              </h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
