import type { Metadata } from "next";
import FaqSectionLTR from "@/components/FaqSectionLTR";
import ComparisonSection from "@/sections/pricing/ComparisonSection";
import FaqSection from "@/sections/pricing/FaqSection";
import HeroSection from "@/sections/pricing/HeroSection";
import PricingSection from "@/sections/pricing/PricingSection";

export const metadata: Metadata = {
  title: "Efforti Pricing: Scalable Plans for Leadership Clarity",
  description:
    "Choose the right plan for your execution journey. Transparent pricing for startups, growing teams, and enterprise organizations.",
  openGraph: {
    title: "Efforti Pricing: Scalable Plans for Leadership Clarity",
    description:
      "Choose the right plan for your execution journey. Transparent pricing for startups, growing teams, and enterprise organizations.",
    type: "website",
    url: "https://www.efforti.com/pricing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Efforti Pricing: Scalable Plans for Leadership Clarity",
    description:
      "Choose the right plan for your execution journey. Transparent pricing for startups, growing teams, and enterprise organizations.",
  },
};

export default function Home() {
  const faqs = [
    {
      question: "Do I need to replace my existing tools?",
      answer:
        "No. Efforti integrates with Jira, Slack, Teams, Google Workspace, Notion, and more.",
    },
    {
      question: "Is onboarding complex?",
      answer: "Not at all. Teams typically go live within 48 hours.",
    },
    {
      question: "Can I upgrade or change plans later?",
      answer: "Yes. Plans scale as your organization grows.",
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer:
        "Yes — volume and annual discounts are available for Growth and Enterprise.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Efforti follows ISO standards, SOC2-inspired controls, and GDPR compliance.",
    },
  ];
  return (
    <>
      <HeroSection />
      <PricingSection />
      <ComparisonSection />
      <FaqSectionLTR faqs={faqs} />
    </>
  );
}
