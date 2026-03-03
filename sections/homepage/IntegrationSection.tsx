type IntegrationContent = {
  heading: string;
  headingEmphasis: string;
  description: string;
  items: Array<{
    name: string;
    type: string;
    image: string;
    href?: string;
  }>;
};

const defaultContent: IntegrationContent = {
  heading: "Integrate with your",
  headingEmphasis: "favorite tools.",
  description: "Efforti integrates with your entire project management software ecosystem.",
  items: [
    {
      name: "Slack",
      type: "Communication",
      image: "/images/integrate/slack.png",
      href: "/contact",
    },
    {
      name: "Notion",
      type: "Documentation App",
      image: "/images/integrate/notion.png",
      href: "/contact",
    },
    {
      name: "Microsoft 365",
      type: "Documentation",
      image: "/images/integrate/microsoft.png",
      href: "/contact",
    },
    {
      name: "Asana",
      type: "Team Management",
      image: "/images/integrate/asana.png",
      href: "/contact",
    },
    {
      name: "Microsoft Teams",
      type: "Communication",
      image: "/images/integrate/teams.png",
      href: "/contact",
    },
    {
      name: "Google",
      type: "Search Engine",
      image: "/images/integrate/google.png",
      href: "/contact",
    },
  ],
};

const IntegrationSection = ({
  content = defaultContent,
}: {
  content?: IntegrationContent;
}) => {
  const integrationPoints = content.items;
  return (
    <>
      {/* <!-- =========================
      Integration section
      ===========================--> */}
      <section className=" py-14">
        <div className="w-[95%] 2xl:max-w-[1440px] mx-auto p-5 sm:p-10 2xl:px-[100px] 2xl:py-[100px] bg-secondary rounded-4xl relative overflow-hidden z-0 max-[426px]:rounded-2xl max-[426px]:w-[90%] max-[426px]:py-8 max-[426px]:px-5">
          <div className="absolute inset-0 w-full h-full -z-10">
            <img
              src="/images/ns-img-24-2.png"
              alt=" about bg"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-[850px] mx-auto">
            <div className="flex flex-col items-center text-center gap-y-4 mb-[112px] max-[426px]:mb-10">
              {/* <span
                data-ns-animate
                data-delay="0.1"
                style={{ background: "#a7d0ff", color: "black" }}
                className="badge badge-blur max-[426px]:mb-3"
              >
                Integration
              </span> */}
              <h2
                data-ns-animate
                data-delay="0.2"
                className="mt-10 max-w-[750px] mx-auto text-accent max-[426px]:text-heading-6"
              >
                {content.heading}
                <span className="text-gradient-strong-light">
                  {" "}
                  {content.headingEmphasis}
                </span>
              </h2>
              <p
                data-ns-animate
                data-delay="0.3"
                className="max-w-[510px] text-accent max-[426px]:text-tagline-2"
              >
                {content.description}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-4 md:gap-8 mb-14 max-[426px]:mb-10 max-[426px]:gap-4">
              {integrationPoints.map((data, index) => (
                <div
                  data-ns-animate
                  data-delay={(0.4 + index * 0.1).toFixed(1)}
                  className="group"
                  key={index}
                >
                  <a
                    href={data.href ?? "/contact"}
                    className="flex justify-between rounded-[20px] bg-white/14 p-4 md:p-4 lg:p-8 group-hover:scale-[102%] group-hover:shadow-1 transition-all duration-500 ease-in-out max-[426px]:rounded-xl max-[426px]:p-3.5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="grow-0 shrink-0 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-[103%]">
                        <img src={data.image} alt="avatar" />
                      </div>
                      <div className="transform transition-transform duration-500 group-hover:translate-x-1.5">
                        <h5 className="text-accent max-[426px]:text-heading-6">
                          {data.name}
                        </h5>
                        <p className="text-accent/60 max-[426px]:text-tagline-2">
                          {data.type}
                        </p>
                      </div>
                    </div>
                    <div
                      className="size-14 max-[426px]:size-12 relative overflow-hidden rounded-full flex items-center justify-center transition-all duration-[600ms] ease-in-out group-hover:shadow-1"
                      style={{
                        background: "#ffffff",
                        border: "2px solid #343434",
                        fontWeight: "500",
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="absolute transition-all duration-[600ms] ease-in-out -translate-x-11 group-hover:translate-x-0 opacity-0 group-hover:opacity-100"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3.75 12H20.25"
                          stroke="black"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M13.5 5.25L20.25 12L13.5 18.75"
                          stroke="black"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="absolute transition-all duration-[600ms] ease-in-out translate-x-0 group-hover:translate-x-10 opacity-100 group-hover:opacity-0"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3.75 12H20.25"
                          stroke="black"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M13.5 5.25L20.25 12L13.5 18.75"
                          stroke="black"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </a>
                </div>
              ))}
              {/* <div data-ns-animate data-delay="0.4" className="group">
                <a
                  href="./ai-software-integration.html"
                  className="flex justify-between rounded-[20px] bg-white/14 p-4 md:p-4 lg:p-8 group-hover:scale-[102%] group-hover:shadow-1 transition-all duration-500 ease-in-out max-[426px]:rounded-xl max-[426px]:p-3.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="grow-0 shrink-0 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-[103%]">
                      <img src="/images/integrate/notion.png" alt="avatar" />
                    </div>
                    <div className="transform transition-transform duration-500 group-hover:translate-x-1.5">
                      <h5 className="text-accent max-[426px]:text-heading-6">
                        Notion
                      </h5>
                      <p className="text-accent/60 max-[426px]:text-tagline-2">
                        Documentation App
                      </p>
                    </div>
                  </div>
                  <div
                    className="size-14 max-[426px]:size-12 relative overflow-hidden rounded-full flex items-center justify-center transition-all duration-[600ms] ease-in-out group-hover:shadow-1"
                    style={{ background: "#ffffff",border:"1px solid #252525" }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out -translate-x-11 group-hover:translate-x-0 opacity-0 group-hover:opacity-100"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out translate-x-0 group-hover:translate-x-10 opacity-100 group-hover:opacity-0"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </a>
              </div>

              <div data-ns-animate data-delay="0.5" className="group">
                <a
                  href="./ai-software-integration.html"
                  className="flex justify-between rounded-[20px] bg-white/14 p-4 md:p-4 lg:p-8 group-hover:scale-[102%] group-hover:shadow-1 transition-all duration-500 ease-in-out max-[426px]:rounded-xl max-[426px]:p-3.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="grow-0 shrink-0 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-[103%]">
                      <img
                        src="/images/integrate/microsoft.png"
                        alt="avatar"
                      />
                    </div>
                    <div className="transform transition-transform duration-500 group-hover:translate-x-1.5">
                      <h5 className="text-accent max-[426px]:text-heading-6">
                        Microsoft 365
                      </h5>
                      <p className="text-accent/60 max-[426px]:text-tagline-2">
                        Documentation
                      </p>
                    </div>
                  </div>
                  <div
                    className="size-14 max-[426px]:size-12 relative overflow-hidden rounded-full flex items-center justify-center transition-all duration-[600ms] ease-in-out group-hover:shadow-1"
                    style={{ background: "#ffffff",border:"1px solid #252525" }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out -translate-x-11 group-hover:translate-x-0 opacity-0 group-hover:opacity-100"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out translate-x-0 group-hover:translate-x-10 opacity-100 group-hover:opacity-0"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </a>
              </div>

              <div data-ns-animate data-delay="0.5" className="group">
                <a
                  href="./ai-software-integration.html"
                  className="flex justify-between rounded-[20px] bg-white/14 p-4 md:p-4 lg:p-8 group-hover:scale-[102%] group-hover:shadow-1 transition-all duration-500 ease-in-out max-[426px]:rounded-xl max-[426px]:p-3.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="grow-0 siz-14 bg-white py-1 px-3.5 max-[426px]:py-0.5 max-[426px]:px-2 rounded-lg shrink-0 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-[103%]">
                      <img src="/images/integrate/asana.png" alt="avatar" />
                    </div>
                    <div className="transform transition-transform duration-500 group-hover:translate-x-1.5">
                      <h5 className="text-accent max-[426px]:text-heading-6">
                        Asana
                      </h5>
                      <p className="text-accent/60 max-[426px]:text-tagline-2">
                        Team Management
                      </p>
                    </div>
                  </div>
                  <div
                    className="size-14 max-[426px]:size-12 relative overflow-hidden rounded-full flex items-center justify-center transition-all duration-[600ms] ease-in-out group-hover:shadow-1"
                    style={{ background: " #a7d0ff" }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out -translate-x-11 group-hover:translate-x-0 opacity-0 group-hover:opacity-100"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out translate-x-0 group-hover:translate-x-10 opacity-100 group-hover:opacity-0"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </a>
              </div>

              <div data-ns-animate data-delay="0.6" className="group">
                <a
                  href="./ai-software-integration.html"
                  className="flex justify-between rounded-[20px] bg-white/14 p-4 md:p-4 lg:p-8 group-hover:scale-[102%] group-hover:shadow-1 transition-all duration-500 ease-in-out max-[426px]:rounded-xl max-[426px]:p-3.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="grow-0 shrink-0 bg-white rounded-lg p-1 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-[103%]">
                      <img src="/images/integrate/teams.png" alt="avatar" />
                    </div>
                    <div className="transform transition-transform duration-500 group-hover:translate-x-1.5">
                      <h5 className="text-accent max-[426px]:text-heading-6">
                        Microsoft Teams
                      </h5>
                      <p className="text-accent/60 max-[426px]:text-tagline-2">
                        Communication
                      </p>
                    </div>
                  </div>
                  <div
                    className="size-14 max-[426px]:size-12 relative overflow-hidden rounded-full flex items-center justify-center transition-all duration-[600ms] ease-in-out group-hover:shadow-1"
                    style={{ background: "#ffffff",border:"1px solid #252525" }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out -translate-x-11 group-hover:translate-x-0 opacity-0 group-hover:opacity-100"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out translate-x-0 group-hover:translate-x-10 opacity-100 group-hover:opacity-0"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </a>
              </div>

              <div data-ns-animate data-delay="0.6" className="group">
                <a
                  href="./ai-software-integration.html"
                  className="flex justify-between rounded-[20px] bg-white/14 p-4 md:p-4 lg:p-8 group-hover:scale-[102%] group-hover:shadow-1 transition-all duration-500 ease-in-out max-[426px]:rounded-xl max-[426px]:p-3.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="grow-0 shrink-0 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-[103%]">
                      <img src="/images/integrate/google.png" alt="avatar" />
                    </div>
                    <div className="transform transition-transform duration-500 group-hover:translate-x-1.5">
                      <h5 className="text-accent max-[426px]:text-heading-6">
                        Google
                      </h5>
                      <p className="text-accent/60 max-[426px]:text-tagline-2">
                        Search Engine
                      </p>
                    </div>
                  </div>
                  <div
                    className="size-14 max-[426px]:size-12 relative overflow-hidden rounded-full flex items-center justify-center transition-all duration-[600ms] ease-in-out group-hover:shadow-1"
                    style={{ background: "#ffffff",border:"1px solid #252525" }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out -translate-x-11 group-hover:translate-x-0 opacity-0 group-hover:opacity-100"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute transition-all duration-[600ms] ease-in-out translate-x-0 group-hover:translate-x-10 opacity-100 group-hover:opacity-0"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.75 12H20.25"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.5 5.25L20.25 12L13.5 18.75"
                        stroke="black"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </a>
              </div> */}
            </div>
            <div data-ns-animate data-delay="0.7" className="text-center">
              <a
                href="./ai-software-integration.html"
                className="btn btn-xl w-fit justify-center mx-auto capitalize flex btn-white  hover:btn-white-dark  max-[526px]:btn-md max-[526px]:w-full"
              >
                <svg
                  width="16px"
                  height="16px"
                  viewBox="0 0 24 24"
                  className="mt-1 mr-1"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 15C3 17.8284 3 19.2426 3.87868 20.1213C4.75736 21 6.17157 21 9 21H15C17.8284 21 19.2426 21 20.1213 20.1213C21 19.2426 21 17.8284 21 15"
                    stroke="#000000"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 3V16M12 16L16 11.625M12 16L8 11.625"
                    stroke="#000000"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Integration Guide PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default IntegrationSection;
