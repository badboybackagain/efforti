type SpecificSolutionItem = {
  title: string;
  href: string;
  image: string;
};

type SpecificSolutionSectionProps = {
  heading?: string;
  gradientHeading?: string;
  listItems?: SpecificSolutionItem[];
};

export default function SpecificSolutionSection({
  heading = "Explore Industry-Specific",
  gradientHeading = "Solutions",
  listItems = [],
}: SpecificSolutionSectionProps) {
  return (
    <>
      <section className="xl:py-[100px] lg:py-[90px] md:py-20 py-16 bg-background-3">
        <div className="main-container md:space-y-[70px] space-y-10">
          <div className="space-y-5 text-center">
            <div className="space-y-3">
              <h2
                data-ns-animate
                data-delay="0.2"
                className="max-w-[674px] mx-auto"
              >
                {heading}
                <span className="text-gradient-strong"> {gradientHeading}</span>
              </h2>
            </div>
          </div>
          {/*  */}

          <div className="grid grid-cols-12 gap-4">
            {listItems.map((item) => (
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
        </div>
      </section>
    </>
  );
}
