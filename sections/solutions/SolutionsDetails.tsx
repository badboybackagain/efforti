export type SolutionsCategory = "industry" | "team" | "company";

const industryItems = [
  {
    title: "IT Services",
    image: "/images/solutions/cards/industry-it-services.svg",
    href: "/solutions/industry/it",
  },
  {
    title: "Consulting Firms",
    image: "/images/solutions/cards/industry-consulting-firms.svg",
    href: "/solutions/industry/consulting",
  },
  {
    title: "Finance & FinTech",
    image: "/images/solutions/cards/industry-finance-fintech.svg",
    href: "/solutions/industry/finance-fintech",
  },
  {
    title: "Ecommerce & Retail",
    image: "/images/solutions/cards/industry-ecommerce-retail.svg",
    href: "/solutions/industry/ecommerce",
  },
  {
    title: "Agencies & Creative Teams",
    image: "/images/solutions/cards/industry-agencies-creative.svg",
    href: "/solutions/industry/agencies",
  },
  {
    title: "SaaS Startups",
    image: "/images/solutions/cards/industry-startups-hv.svg",
    href: "/solutions/industry/saas-startups",
  },
];

const teamItems = [
  {
    title: "Product",
    image: "/images/solutions/cards/team-product.svg",
    href: "/solutions/team/product",
  },
  {
    title: "PMO",
    image: "/images/solutions/cards/team-pmo.svg",
    href: "/solutions/team/pmo",
  },
  {
    title: "Operations",
    image: "/images/solutions/cards/team-operations.svg",
    href: "/solutions/team/operations",
  },
];

const companyTypeItems = [
  {
    title: "SMBs",
    image: "/images/solutions/cards/company-smbs.svg",
    href: "/solutions/company/smbs",
  },
  {
    title: "Startups",
    image: "/images/solutions/cards/company-startups.svg",
    href: "/solutions/company/startups",
  },
];

const categoryContent: Record<
  SolutionsCategory,
  {
    id: string;
    title: string;
    description: string;
    items: Array<{ title: string; image: string; href: string }>;
    viewAllHref: string;
    viewAllLabel: string;
  }
> = {
  industry: {
    id: "solutions-industry",
    title: "Solutions by Industry",
    description:
      "Efforti adapts intelligently to the unique execution challenges across different industries.",
    items: industryItems,
    viewAllHref: "/solutions/industry",
    viewAllLabel: "View All Industries",
  },
  team: {
    id: "solutions-team",
    title: "Solutions by Team",
    description:
      "Purpose-built clarity, alignment, and orchestration for leadership-critical teams.",
    items: teamItems,
    viewAllHref: "/solutions/team",
    viewAllLabel: "View Team Solutions",
  },
  company: {
    id: "solutions-company-type",
    title: "Solutions by Company Type",
    description:
      "Execution intelligence designed for scale — whether you're expanding, stabilizing, or accelerating growth.",
    items: companyTypeItems,
    viewAllHref: "/solutions/company",
    viewAllLabel: "View Company Type Solutions",
  },
};

type SolutionsDetailsProps = {
  activeCategory?: SolutionsCategory;
};

export default function SolutionsDetails({
  activeCategory = "industry",
}: SolutionsDetailsProps) {
  const content = categoryContent[activeCategory];
  const titleId = `${content.id}-title`;
  return (
    <section
      id="solutions-details"
      className="py-16 md:py-20 lg:py-[90px] xl:py-[100px] bg-background-3 scroll-mt-24"
      aria-label="Solutions details"
    >
      <div className="main-container">
        <div
          id={content.id}
          className="space-y-6 scroll-mt-24"
          aria-labelledby={titleId}
        >
          <div className="space-y-3 max-w-[760px]">
            <h2 id={titleId} className="text-heading-4 md:text-heading-3">
              {content.title}
            </h2>
            <p>{content.description}</p>
          </div>
          <div className="grid grid-cols-12 gap-4">
            {content.items.map((item) => (
              <div
                key={item.title}
                className="col-span-12 sm:col-span-6 lg:col-span-4"
              >
                <a
                  href={item.href}
                  className="bg-background-1 dark:bg-background-6 rounded-[16px] p-4 h-full flex flex-col gap-4 transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1"
                >
                  <figure className="rounded-[12px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                  </figure>
                  <p className="text-heading-6 font-normal">{item.title}</p>
                </a>
              </div>
            ))}
          </div>
          <a
            href={content.viewAllHref}
            className="inline-flex items-center gap-2 text-secondary dark:text-accent font-medium"
          >
            {content.viewAllLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
