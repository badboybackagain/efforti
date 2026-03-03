"use client";
import type { SolutionsCategory } from "@/sections/solutions/SolutionsDetails";

const categoryCards = [
  {
    key: "industry",
    title: "Solutions by Industry",
    description:
      "Effort Intelligence tailored to the execution realities of each sector.",
    image: "/images/solutions/industry.jpg",
    alt: "Industry solutions overview",
  },
  {
    key: "team",
    title: "Solutions by Teams",
    description:
      "Designed for the alignment and execution challenges of product, PMO, and operations teams.",
    image: "/images/solutions/team.jpg",
    alt: "Team solutions overview",
  },
  {
    key: "company",
    title: "Solutions by Company Type",
    description:
      "Clarity and predictability for companies at every stage of growth and scale.",
    image: "/images/solutions/company.jpg",
    alt: "Company type solutions overview",
  },
] as const satisfies ReadonlyArray<{
  key: SolutionsCategory;
  title: string;
  description: string;
  image: string;
  alt: string;
}>;

type CategoryOverviewProps = {
  activeCategory: SolutionsCategory;
  onSelect: (category: SolutionsCategory) => void;
};

export default function CategoryOverview({
  activeCategory,
  onSelect,
}: CategoryOverviewProps) {
  const handleSelect = (category: SolutionsCategory) => {
    onSelect(category);
    const target = document.getElementById("solutions-details");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="xl:py-[100px] lg:py-[90px] md:py-20 py-16 bg-background-3">
      <div className="main-container md:space-y-[70px] space-y-10">
        <div className="space-y-5 text-center">
          <div className="space-y-3">
            <h2
              data-ns-animate
              data-delay="0.2"
              className="max-w-[674px] mx-auto"
            >
              Explore How Efforti Fits
              <span className="text-gradient-strong"> Your Organization</span>
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-12 lg:gap-8 gap-y-8 items-stretch">
          {categoryCards.map((card, index) => {
            const isActive = card.key === activeCategory;
            return (
              <div
                key={card.key}
                data-ns-animate
                data-delay={(0.4 + index * 0.1).toFixed(1)}
                className="col-span-12 lg:col-span-4"
              >
                <button
                  type="button"
                  onClick={() => handleSelect(card.key)}
                  aria-pressed={isActive}
                  className={[
                    "bg-background-1 cursor-pointer dark:bg-background-6 rounded-[20px] px-8 py-14 h-full w-full text-left flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1",
                    isActive
                      ? "shadow-xl -translate-y-1 border border-gray-300"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <figure className="max-w-[344px] min-h-[130px] mx-auto">
                    <img src={card.image} alt={card.alt} className="block" />
                  </figure>
                  <div className="w-full h-px my-8 bg-stroke-4 dark:bg-stroke-8"></div>
                  <div className="space-y-3">
                    <h3 className="text-heading-5 font-normal line-clamp-1">
                      {card.title}
                    </h3>
                    <p className="line-clamp-3">{card.description}</p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
