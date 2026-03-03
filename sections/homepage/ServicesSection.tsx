import GradientCtaButton from "@/components/GradientCtaButton";

type ServicesContent = {
  badge: string;
  heading: string;
  headingEmphasis: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  items: Array<{
    title: string;
    description: string;
    image: string;
    href: string;
  }>;
};

const defaultContent: ServicesContent = {
  badge: "Our Features",
  heading: "Product",
  headingEmphasis: "Overview",
  description:
    "Built for leadership and organizational clarity, Efforti combines predictive AI, prescriptive guidance, and automated comms into a single platform.",
  cta: {
    label: "Download Product Overview PDF",
    href: "#",
  },
  items: [
    {
      title: "AI Dashboards",
      description:
        "Leadership dashboards that outperform standard project tools and clarity products.",
      image: "/images/features/AI Dashboards.jpg",
      href: "/features/ai-dashboard",
    },
    {
      title: "AI Leadership Layer",
      description:
        "Your intelligent execution partner; no chasing, no manual tracking.",
      image: "/images/features/AI Leadership Layer.jpg",
      href: "/features/ai-leadership-layer",
    },
    {
      title: "AI WorkEngine",
      description:
        "Understands your workflows and eliminates operational drag.",
      image: "/images/features/AI WorkEngine.jpg",
      href: "/features/ai-workengine",
    },
    {
      title: "ConversationHub",
      description:
        "Modern AI assistance for project management, planning, and decision-making.",
      image: "/images/features/Conversation hub.jpg",
      href: "/features/ai-conversationhub",
    },
    {
      title: "KnowledgeHub",
      description:
        "Continuously absorbs, syncs, and updates your institutional knowledge.",
      image: "/images/features/Knowledge hub.jpg",
      href: "/features/knowledgehub",
    },
    {
      title: "AccessControl",
      description:
        "Governance layer for structured visibility, secure access, and clean hierarchy.",
      image: "/images/features/AccessControl.jpg",
      href: "/features/accesscontrol",
    },
  ],
};

const ServicesSection = ({
  content = defaultContent,
}: {
  content?: ServicesContent;
}) => {
  return (
    <>
      {/* <!-- =========================
      Services section
      ===========================--> */}
      <section className="py-14 mt-10 md:py-8 lg:py-8 xl:py-8 overflow-hidden">
        <div className="main-container">
          <div className="mb-11 lg:mb-9 text-center lg:max-w-[730px] lg:mx-auto">
            <span
              data-ns-animate
              data-delay="0.1"
              className="badge mb-5"
              style={{
                background: "#ffffff",
                border: "2px solid #343434",
                fontWeight: "500",
              }}
            >
              {content.badge}
            </span>
            <h2 data-ns-animate data-delay="0.2" className="md:mb-3 mb-1">
              {content.heading}
              <span className="text-gradient-strong">
                {" "}
                {content.headingEmphasis}
              </span>{" "}
            </h2>
            <p
              data-ns-animate
              data-delay="0.3"
              className="lg:max-w-[530px] lg:mx-auto"
            >
              {content.description}
            </p>
          </div>

          {/* <!-- services cards --> */}
          <div className="grid grid-cols-12 md:gap-6 gap-y-6">
            {/* <!-- service card 01 --> */}
            {content.items.map((data, index) => (
              <div
                key={index}
                className="col-span-12 group/card-img lg:col-span-6"
                data-ns-animate
                data-delay={(0.2 + index * 0.1).toFixed(1)}
                data-direction={index % 2 === 0 ? "left" : "right"}
              >
                <div className="bg-background-13 h-full rounded-3xl border border-background-12 p-5 md:p-8 grid grid-cols-12 md:gap-6 gap-y-6 md:gap-y-16">
                  <aside className="md:pt-14 col-span-12 flex flex-col justify-between space-y-5 md:col-span-6">
                    <blockquote className="space-y-2">
                      <h3 className="text-heading-5 md:text-heading-4">
                        {data.title}
                      </h3>
                      <p className="text-tagline-1 text-secondary/60">
                        {data.description}
                      </p>
                    </blockquote>

                    <a
                      href={data.href}
                      className="hover:bg-gradient-strong group btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 transition-all duration-500 ease-in-out ring-8 ring-white rounded-[40px] w-18 md:w-22 relative overflow-hidden flex items-center justify-center space-y-5 h-10 md:h-13 p-4 md:p-5"
                    >
                      <figure className="size-6 relative items-center justify-center overflow-hidden">
                        <img
                          src="/images/icons/new-arrow-white.svg"
                          alt="new-arrow"
                          className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                        />
                        <img
                          src="/images/icons/new-arrow-white.svg"
                          alt="new-arrow"
                          className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                        />
                      </figure>
                    </a>
                  </aside>
                  <figure className="h-[360px] md:h-full max-w-[905px] w-full mx-auto col-span-12 group-hover/card-img:scale-105 transition-transform duration-500 ease-in-out rounded-lg md:rounded-[20px] overflow-hidden md:col-span-6">
                    <img
                      src={data.image}
                      alt="services"
                      className="w-full h-full object-cover"
                    />
                  </figure>
                </div>
              </div>
            ))}
          </div>
          <div data-ns-animate data-delay="0.5" className="text-center mt-14">
            <GradientCtaButton
              href={content.cta.href}
              label={content.cta.label}
              className="{=$class}"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesSection;
