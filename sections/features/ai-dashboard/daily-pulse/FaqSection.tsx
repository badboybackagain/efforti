// export default function FaqSection() {
//   const faqs = [
//     {
//       question:
//         "What is Daily Pulse and how does this AI dashboard help leaders?",
//       answer:
//         "Daily Pulse is Efforti’s AI dashboard that gives leaders real-time visibility into progress, effort, risks, and alignment without chasing updates or holding status meetings.",
//     },
//     {
//       question:
//         "How does Daily Pulse improve daily project management visibility?",
//       answer:
//         "Daily Pulse collects signals across tools to show real-time progress, blockers, and effort distribution, giving project managers instant clarity without manual reporting.",
//     },
//     {
//       question: "What makes Daily Pulse different from traditional dashboards?",
//       answer:
//         "Some static dashboards that rely on updates, Daily Pulse uses AI to interpret work patterns, detect drift early, and create a dynamic daily brief leaders can trust.",
//     },
//     {
//       question:
//         "Can Daily Pulse help leaders detect blockers or delays earlier?",
//       answer:
//         "Yes. Daily Pulse surfaces early risk indicators, slowdowns, and misalignment, helping leaders prevent delays and act before issues impact timelines or deliverables.",
//     },
//     {
//       question:
//         "Who benefits from a real-time leadership Daily Pulse dashboard?",
//       answer:
//         "CEOs, senior managers, delivery owners, and project managers use Daily Pulse to track progress, alignment, and team focus in real time without chasing manual updates.",
//     },
//   ];
//   return (
//     <>
//       {/* <!-- =========================
// FAQ section
// ===========================--> */}
//       <section className="pt-16 md:pt-20 lg:pt-[90px] xl:pt-[100px] pb-16 md:pb-20 lg:pb-[90px] xl:pb-[100px]">
//         <div className="main-container">
//           <div className="text-center space-y-5 max-w-[620px] mx-auto mb-[70px]">
//             {/* <span data-ns-animate data-delay="0.2" className="badge badge-cyan">
//               FAQ
//             </span> */}
//             <div className="space-y-3">
//               <h2 data-ns-animate data-delay="0.3" className="">
//                 Commonly asked
//                 <span className="text-gradient-strong"> Questions</span>
//               </h2>
//               {/* <p data-ns-animate data-delay="0.4">
//                 By offering concise and informative responses, this section
//                 helps users find solutions without the need to contact customer
//                 support, saving time
//               </p> */}
//             </div>
//           </div>
//           <div
//             data-ns-animate
//             data-delay="0.5"
//             className="accordion max-w-[770px] mx-auto space-y-4"
//           >
//             {faqs.map((faq, idx) => (
//               <div
//                 key={faq.question}
//                 className={`accordion-item ${
//                   idx === 0 ? "active-accordion" : ""
//                 } bg-background-1  rounded-[20px] px-6 md:px-8`}
//               >
//                 <button className="accordion-action flex items-center cursor-pointer justify-between py-6 md:py-8 w-full">
//                   <span className="flex-1 text-left lg:text-heading-6 text-tagline-1 font-normal text-secondary ">
//                     {faq.question}
//                   </span>
//                   {/* <!-- =========================
// Accordian Icon
// ===========================--> */}
//                   <span className="sm:ml-auto ml-2.5 block accordion-arrow">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                       width="16"
//                       height="16"
//                     >
//                       <path
//                         strokeOpacity="0.8"
//                         strokeWidth="1.5"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="m19.5 8.25-7.5 7.5-7.5-7.5"
//                         className="stroke-secondary "
//                       />
//                     </svg>
//                   </span>
//                 </button>
//                 <div className="accordion-content">
//                   <div className="border-t border-t-stroke-2  pt-6 pb-8">
//                     <p>{faq.answer}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
