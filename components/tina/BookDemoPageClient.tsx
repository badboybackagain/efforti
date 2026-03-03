"use client";

import { useTina } from "tinacms/dist/react";
import DashboardSection from "@/components/DashboardSection";
import FaqSectionLTR from "@/components/FaqSectionLTR";
import BookDemo from "@/sections/contact/book-demo/BookDemo";
import LearnSection from "@/sections/contact/book-demo/LearnSection";
import UseCasesSection2 from "@/sections/features/ai-dashboard/UseCaseSection2";

type BookDemoPageClientProps = {
  data: Record<string, any>;
  query: string;
  variables: Record<string, any>;
};

export default function BookDemoPageClient({
  data,
  query,
  variables,
}: BookDemoPageClientProps) {
  const tina = useTina({ data, query, variables });
  const bookDemo = (tina.data as { bookDemo: any }).bookDemo;

  const hubIcons = [
    {
      delay: 0.3,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/clock-up-arrow.svg"
          alt="meeting"
        />
      ),
      position: "top-0 left-0 -translate-x-4 -translate-y-4",
    },
    {
      delay: 0.4,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/snail.svg"
          alt="meeting"
        />
      ),
      position: "top-0 right-0 translate-x-14 -translate-y-14",
    },
    {
      delay: 0.5,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/shipping-fast.svg"
          alt="meeting"
        />
      ),
      position: "bottom-0 left-0 -translate-x-4 -translate-y-6",
    },
    {
      delay: 0.5,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/department.svg"
          alt="meeting"
        />
      ),
      position: "bottom-0 right-0 translate-x-15 -translate-y-16",
    },
  ];

  return (
    <>
      <BookDemo content={bookDemo.form} />
      <LearnSection content={bookDemo.learn} />
      <UseCasesSection2
        peopleList={bookDemo.useCases.people}
        heading={bookDemo.useCases.heading}
        gradientHeading={bookDemo.useCases.gradientHeading}
        description={bookDemo.useCases.description}
      />
      <DashboardSection
        heading={bookDemo.dashboard.heading}
        gradientHeading={bookDemo.dashboard.gradientHeading}
        description={bookDemo.dashboard.description}
        statPointers={bookDemo.dashboard.statPointers.map((item: any) => ({
          delay: 0.3,
          text: item.text,
          value: item.value,
          suffix: item.suffix,
        }))}
        hubIcons={hubIcons}
      />
      <FaqSectionLTR faqs={bookDemo.faqs} />
    </>
  );
}
