import Image from "next/image";

type ContactChannelCard = {
  image: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  buttonTargetBlank?: boolean;
  footerText: string;
};

type ContactChannelsContent = {
  heading: string;
  description: string;
  cards: ContactChannelCard[];
};

const defaultContent: ContactChannelsContent = {
  heading: "Prefer a quicker channel?",
  description: "Let's connect and get you the answers you need.",
  cards: [
    {
      image: "/images/contact/1.jpg",
      title: "Email Support",
      description: "Best for technical, billing or detailed questions",
      buttonLabel: "Email Support",
      buttonHref:
        "mailto:contactsales@remotedesk.com?subject=Email%20Support&body=Hi%20Efforti%20team%2C%0AI%E2%80%99d%20like%20to%20learn%20more%20about%20Efforti%20and%20how%20it%20can%20help%20with%20productivity%20and%20accountability.%20Please%20get%20in%20touch.",
      footerText: "Response within 24 hours",
    },
    {
      image: "/images/contact/2.jpg",
      title: "Chat",
      description: "Get instant answers, 24/7 - no waiting",
      buttonLabel: "Start Chat",
      buttonHref:
        "https://wa.me/917447447800?text=Hi%20%F0%9F%91%8B%20I%E2%80%99m%20visiting%20the%20Efforti%20website%20and%20would%20like%20to%20know%20more%20about%20how%20Efforti%20works.",
      buttonTargetBlank: true,
      footerText: "Fastest Response",
    },
    {
      image: "/images/contact/3.jpg",
      title: "For Partnerships",
      description: "For collaborations or enterprise enquiries.",
      buttonLabel: "Contact Partnerships",
      buttonHref:
        "mailto:contactsales@remotedesk.com?subject=Email%20Support&body=Hi%20Efforti%20team%2C%0AI%E2%80%99d%20like%20to%20learn%20more%20about%20Efforti%20and%20how%20it%20can%20help%20with%20productivity%20and%20accountability.%20Please%20get%20in%20touch.",
      footerText: "We will route you to the right team",
    },
  ],
};

export function ContactChannelsSection({
  content = defaultContent,
}: {
  content?: ContactChannelsContent;
}) {
  return (
    <section
      className="py-16 md:py-[90px] lg:py-[100px]"
      aria-label="Mortgage Features"
    >
      <div className="main-container">
        <div className="space-y-10 md:space-y-[70px]">
          <div className="max-w-[774px] mx-auto text-center space-y-3">
            <h2 id="features-heading" data-ns-animate data-delay="0.2">
              {content.heading}
            </h2>
            <p data-ns-animate data-delay="0.3">
              {content.description}
            </p>
          </div>

          <div className="grid grid-cols-12 items-center justify-center gap-y-8 md:gap-x-8">
            {content.cards.map((card, index) => {
              const delay = (0.4 + index * 0.1).toFixed(1);
              const colSpan =
                index === 2
                  ? "col-span-12 md:col-span-6 md:col-start-4 lg:col-span-4"
                  : "col-span-12 md:col-span-6 lg:col-span-4";
              return (
                <div
                  key={`${card.title}-${index}`}
                  data-ns-animate
                  data-delay={delay}
                  className={`border text-center border-gray-200 shadow-sm p-6 sm:p-8 bg-white  rounded-[20px] space-y-6 ${colSpan}`}
                >
                  <figure className="mx-auto max-w-[340px] w-full rounded-2xl">
                    <Image
                      src={card.image}
                      className="size-full object-cover rounded-[14px]"
                      alt={`${card.title} illustration`}
                      width={5000}
                      height={5000}
                      sizes="(max-width: 768px) 90vw, 340px"
                    />
                    <Image
                      src={card.image}
                      className="size-full object-cover hidden rounded-[14px]"
                      alt={`${card.title} illustration`}
                      width={5000}
                      height={5000}
                      sizes="(max-width: 768px) 90vw, 340px"
                    />
                  </figure>
                  <div className="space-y-1">
                    <h3 className="text-heading-6 md:text-heading-5">
                      {card.title}
                    </h3>
                    <p>{card.description}</p>
                  </div>

                  <div
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="50"
                    data-instant
                    className="w-[90%] md:w-auto mb-3"
                  >
                    <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                      <a
                        href={card.buttonHref}
                        target={card.buttonTargetBlank ? "_blank" : undefined}
                        rel={
                          card.buttonTargetBlank ? "noreferrer" : undefined
                        }
                        className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                      >
                        <span className="capitalize inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                          {card.buttonLabel}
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
                  <p>{card.footerText}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
