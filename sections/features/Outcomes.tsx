const Outcomes = () => {
  const outcomesPointer = [
    {
      point: "Faster execution",
      subpoint: "Shorter cycles with fewer handoffs and delays.",
      icon: (
        <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
          <path
            d="M12 3a9 9 0 1 0 9 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 7v5l3 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 3v6h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      point: "Stronger alignment",
      subpoint: "Everyone executes on the same priorities and outcomes.",
      icon: (
        <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
          <path
            d="M7 7h10M7 12h7M7 17h10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18 12l2 2 3-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      point: "Earlier risk detection",
      subpoint: "Blockers and drift show up before they become fires.",
      icon: (
        <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
          <path
            d="M12 3l9 16H3l9-16Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 9v4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 16h.01"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      point: "Lower operational overhead",
      subpoint: "Less status chasing, reporting, and manual coordination.",
      icon: (
        <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
          <path
            d="M5 7h14M7 12h10M9 17h6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M19 7l2-2M19 12l2-2M19 17l2-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      point: "Clear accountability",
      subpoint: "Ownership is explicit, visible, and followed through.",
      icon: (
        <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
          <path
            d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M20 21a8 8 0 0 0-16 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M17 10l2 2 3-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      point: "Real-time visibility",
      subpoint: "Live signals across teams, priorities, and blockers.",
      icon: (
        <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
          <path
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 15a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      ),
    },
  ];
  return (
    //           <!-- =========================
    // Services section
    // ===========================-->
    <section className="pt-16 md:pt-20 lg:pt-[90px] xl:pt-[100px] pb-16 md:pb-20 lg:pb-[90px] xl:pb-[100px] bg-[url('/images/ns-img-169-4.png')] bg-no-repeat bg-cover bg-top">
      <div className="main-container">
        <div className="text-center space-y-5 max-w-[750px] mx-auto mb-14">
          <span
            data-ns-animate
            data-delay="0.2"
            className="badge"
            style={{
              background: "#ffffff",
              border: "2px solid #343434",
              fontWeight: "500",
            }}
          >
            Reasons to select us
          </span>
          <div>
            <h2 data-ns-animate data-delay="0.3" className="mb-3">
              Platform <span className="text-gradient-strong">Outcomes</span>
            </h2>
            <p
              data-ns-animate
              data-delay="0.4"
              className="max-w-[600px] mx-auto"
            >
              Efforti enables teams to deliver predictable results with:
            </p>
          </div>
        </div>
        {/* <!-- feature Items --> */}
        <div className="grid grid-cols-12 space-y-8 md:space-y-0 md:gap-8 mb-10 lg:mb-18 max-w-[1010px] mx-auto">
          <div
            data-ns-animate
            data-delay="0.5"
            className="col-span-12 md:col-span-6 lg:col-span-7 p-8 rounded-[20px] bg-white  space-y-6 sm:min-h-[208px]"
          >
            <div className="w-full">
              <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
                <path
                  d="M12 3a9 9 0 1 0 9 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 7v5l3 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 3v6h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="space-y-2">
              <h5 className="max-sm:text-heading-6">Faster execution</h5>
              <p className="max-w-[430px]">
                Shorter cycles with fewer handoffs and delays.
              </p>
            </div>
          </div>
          <div
            data-ns-animate
            data-delay="0.4"
            className="col-span-12 md:col-span-6 lg:col-span-5 p-8 rounded-[20px] bg-white  space-y-6 sm:min-h-[208px]"
          >
            <div className="w-full">
              <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
                <path
                  d="M7 7h10M7 12h7M7 17h10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M18 12l2 2 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="space-y-2">
              <h5 className="max-sm:text-heading-6">Stronger alignment</h5>
              <p className=" ">
                Everyone executes on the same priorities and outcomes.
              </p>
            </div>
          </div>
          <div
            data-ns-animate
            data-delay="0.5"
            className="col-span-12 md:col-span-6 lg:col-span-5 p-8 rounded-[20px] bg-white  space-y-6 sm:min-h-[208px]"
          >
            <div className="w-full">
              <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
                <path
                  d="M12 3l9 16H3l9-16Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 9v4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 16h.01"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="space-y-2">
              <h5 className="max-sm:text-heading-6">Earlier risk detection</h5>
              <p className="max-w-[430px]">
                Blockers and drift show up before they become fires.
              </p>
            </div>
          </div>
          <div
            data-ns-animate
            data-delay="0.6"
            className="col-span-12 md:col-span-6 lg:col-span-7 p-8 rounded-[20px] bg-white  space-y-6 sm:min-h-[208px]"
          >
            <div className="w-full">
              <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
                <path
                  d="M5 7h14M7 12h10M9 17h6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M19 7l2-2M19 12l2-2M19 17l2-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="space-y-2">
              <h5 className="max-sm:text-heading-6">
                Lower operational overhead
              </h5>
              <p className="max-w-[430px]">
                Less status chasing, reporting, and manual coordination.
              </p>
            </div>
          </div>
          <div
            data-ns-animate
            data-delay="0.7"
            className="col-span-12 md:col-span-6 lg:col-span-7 p-8 rounded-[20px] bg-white  space-y-6 sm:min-h-[208px]"
          >
            <div className="w-full">
              <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
                <path
                  d="M12 3a9 9 0 1 0 9 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 7v5l3 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 3v6h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="space-y-2">
              <h5 className="max-sm:text-heading-6">Clear accountability</h5>
              <p className="max-w-[430px]">
                Ownership is explicit, visible, and followed through.
              </p>
            </div>
          </div>
          <div
            data-ns-animate
            data-delay="0.8"
            className="col-span-12 md:col-span-6 lg:col-span-5 p-8 rounded-[20px] bg-white  space-y-6 sm:min-h-[208px]"
          >
            <div className="w-full">
              <svg viewBox="0 0 24 24" className="size-10" aria-hidden>
                <path
                  d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 15a3 3 0 1 0-3-3 3 3 0 0 0 3 3Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </div>

            <div className="space-y-2">
              <h5 className="max-sm:text-heading-6">Real-time visibility</h5>
              <p className=" ">
                Live signals across teams, priorities, and blockers.
              </p>
            </div>
          </div>
        </div>
        {/* <div
          data-ns-animate
          data-delay="0.7"
          className="flex items-center justify-center"
        >
          <a
            href="./ai-agency-contact.html"
            className="btn btn-secondary hover:btn-primary   btn-md w-[85%] md:w-auto mx-auto"
          >
            <span>Talk to an expert</span>
          </a>
        </div> */}
      </div>
    </section>

    //       <!-- =========================
    // Services section
    // ===========================-->
    // <section className="md:pt-[60px]  sm:pt-[60px] py-[50px] bg-background-3 ">
    //   <div className="space-y-5 text-center mb-16">
    //     <span
    //       data-ns-animate
    //       data-delay="0.1"
    //       className="badge"
    //       style={{
    //         background: "#ffffff",
    //         border: "2px solid #343434",
    //         fontWeight: "500",
    //       }}
    //     >
    //       Reasons to select us
    //     </span>
    //     <div className="space-y-3 w-full">
    //       <h2 data-ns-animate data-delay="0.2" className="">
    //         Platform Outcomes
    //         <span className="text-gradient-strong"> (Clear & Simple)</span>
    //       </h2>
    //       <p data-ns-animate data-delay="0.3">
    //         Efforti enables teams to deliver predictable results with:
    //       </p>
    //     </div>
    //   </div>
    //   <div data-ns-animate data-delay="0.1" className="cards-marquee-container">
    //     <div className="flex items-center justify-center gap-8 mb-14">
    //       {/* <!-- results  Item 1--> */}
    //       {outcomesPointer.map((data, index) => (
    //         <div
    //           key={index}
    //           className="min-w-[360px] min-h-[200px] bg-background-2 hover:bg-secondary  hover: rounded-[20px] relative p-8 flex flex-col gap-y-8 z-0 overflow-hidden justify-between group transition-all duration-700 ease-in-out ml-8"
    //         >
    //           <figure className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 rotate-[-78deg] -right-[160%] -top-[210%] transition-all duration-1000 ease-in-out transform group-hover:scale-110 select-none pointer-events-none">
    //             <img
    //               src="./images/ns-img-516.png"
    //               alt="review-bg"
    //               className="w-full h-full object-cover"
    //             />
    //           </figure>
    //           <div className="space-y-4 transition-all duration-700 ease-in-out transform group-hover:translate-y-[4px]">
    //             <div className=" items-center m-0">
    //               <span className="inline-flex size-15 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/25 to-primary/10 text-primary shadow-[0_18px_45px_-32px_rgba(0,0,0,0.55)] ring-1 ring-primary/30 transition-all duration-700 ease-in-out group-hover:from-white/15 group-hover:to-white/5 group-hover:text-white group-hover:shadow-[0_26px_60px_-40px_rgba(0,0,0,0.75)] group-hover:ring-white/25">
    //                 {data.icon}
    //               </span>
    //               <h5 className="mt-4 group-hover:text-ns-yellow text-secondary  transition-colors duration-700 ease-in-out">
    //                 {data.point}
    //               </h5>
    //             </div>
    //             <p className="group-hover:text-white/80 text-secondary/70 /70 leading-relaxed transition-colors duration-700 ease-in-out">
    //               {data.subpoint}
    //             </p>
    //           </div>
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </section>
  );
};
export default Outcomes;
