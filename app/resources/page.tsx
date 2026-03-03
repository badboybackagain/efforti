import type { Metadata } from "next";
import AllResources, {
  type ResourceItem,
} from "@/sections/resources/AllResources";

export const metadata: Metadata = {
  title: "Efforti Resource Hub: Leadership Playbooks & Insights",
  description:
    "Access guides, whitepapers, and playbooks. Your central library for execution intelligence and AI leadership resources.",
  openGraph: {
    title: "Efforti Resource Hub: Leadership Playbooks & Insights",
    description:
      "Access guides, whitepapers, and playbooks. Your central library for execution intelligence and AI leadership resources.",
    type: "website",
    url: "https://www.efforti.com/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Efforti Resource Hub: Leadership Playbooks & Insights",
    description:
      "Access guides, whitepapers, and playbooks. Your central library for execution intelligence and AI leadership resources.",
  },
};

const resourceTabs = ["All", "Blogs", "Whitepapers", "News & Events"];

const resourceItems: ResourceItem[] = [
  {
    id: "leadership-2026-execution-visibility",
    title: "Leadership 2026: Execution Visibility Whitepaper",
    description:
      "Where execution slows, why follow-ups increase, and how AI supports clearer decision-making.",
    imageSrc: "/whitepaper/leadership-2026/1.png",
    imageAlt: "leadership-2026-execution-visibility",
    category: "Whitepapers",
    href: "/resources/whitepapers/leadership-2026-execution-visibility",
    timeLabel: "18.02.2026",
    readLabel: "5 mins",
  },
  {
    id: "project-managers-2026-execution-visibility",
    title: "Project Managers 2026: Execution Visibility Whitepaper",
    description:
      "Why project drift begins, how visibility reduces coordination load, and where AI helps.",
    imageSrc: "/whitepaper/project-manage-2026/1.jpg",
    imageAlt: "project-managers-2026-execution-visibility",
    category: "Whitepapers",
    href: "/resources/whitepapers/project-managers-2026-execution-visibility",
    timeLabel: "18.02.2026",
    readLabel: "5 mins",
  },
  {
    id: "realised-leadership-changed",
    title: "The Day I Realised Leadership Had Changed",
    description:
      "It happened at DiSHA 2026, in the middle of a busy afternoon, between two sessions when the noise of conversations briefly softened",
    imageSrc: "/images/day-realised/thumbnail.jpg",
    imageAlt: "realised-leadership-changed",
    category: "Blogs",
    href: "/resources/blogs/the-day-i-realised-leadership-has-changed",
    timeLabel: "14.02.2026",
    readLabel: "5 mins",
  },
  {
    id: "disha-2026-2",
    title: "5 Critical Project Leadership Questions from DiSHA 2026",
    description:
      "Discover the 5 fundamental questions shaping project leadership in 2026. Learn how to spot risks early and lead without micromanaging.",
    imageSrc: "/images/news/disha2026/_DSC0165.jpg",
    imageAlt: "Disha-2026-event",
    category: "Blogs",
    href: "/resources/blogs/project-leadership-insights-disha-2026",
    timeLabel: "09.02.2026",
    readLabel: "5 mins",
  },
  {
    id: "disha-2026",
    title: "Efforti at DiSHA 2026",
    description: "Driving the Future of Intelligent Project Execution",
    imageSrc: "/images/news/disha2026/131141 (1).jpeg",
    imageAlt: "Disha-2026-event",
    category: "News & Events",
    href: "/resources/news-and-events/efforti-at-disha-2026",
    timeLabel: "03.02.2026",
    readLabel: "5 mins",
  },
  {
    id: "leadership-clarity-index-report",
    title: "Leadership Clarity Index Report",
    description: "Leadership Clarity Index Report",
    imageSrc: "/images/whitepapers/leadership-clarity-index-report.jpg",
    imageAlt: "leadership-clarity-index-report",
    category: "Whitepapers",
    href: "/resources/whitepapers/leadership-clarity-index-report",
    timeLabel: "11.01.2026",
    readLabel: "5 mins",
  },
  {
    id: "how_leaders_keep_aligned",
    title: "How Leaders Keep Everyone Aligned ",
    description: "How Leaders Keep Everyone Aligned ",
    imageSrc: "/images/blogs-big/how_leaders_keep_aligned.jpg",
    imageAlt: "how_leaders_keep_aligned",
    category: "Blogs",
    href: "/resources/blogs/keep-teams-aligned-without-meetings",
    timeLabel: "09.01.2026",
    readLabel: "5 mins",
  },
  {
    id: "micromanagement_to_momentum",
    title: "From Micromanagement to Momentum",
    description: "From Micromanagement to Momentum",
    imageSrc: "/images/blogs-big/micromanagement_to_momentum.jpg",
    imageAlt: "micromanagement_to_momentum",
    category: "Blogs",
    href: "/resources/blogs/from-micromanagement-to-momentum",
    timeLabel: "07.01.2026",
    readLabel: "5 mins",
  },
  {
    id: "hidden_cost_of_ambiguity",
    title: "The Hidden Cost of Ambiguity Leaders Rarely See",
    description: "The Hidden Cost of Ambiguity Leaders Rarely See...",
    imageSrc: "/images/blogs-big/hidden_cost_of_ambiguity.jpg",
    imageAlt: "hidden_cost_of_ambiguity",
    category: "Blogs",
    href: "/resources/blogs/hidden-cost-of-ambiguity-leadership",
    timeLabel: "05.01.2026",
    readLabel: "5 mins",
  },
  {
    id: "why_business_owners_stay",
    title: "Why Business Owners Stay Busy but Still Don’t Feel in Control",
    description:
      "Why Business Owners Stay Busy but Still Don’t Feel in Control",
    imageSrc: "/images/blogs-big/why_business_owners_stay.jpg",
    imageAlt: "why_business_owners_stay",
    category: "Blogs",
    href: "/resources/blogs/business-owners-busy-not-in-control",
    timeLabel: "03.01.2026",
    readLabel: "5 mins",
  },
  {
    id: "how_business_owners_can",
    title: "How Business Owners Can Lead Without Micromanaging in 2026",
    description:
      "Leading without micromanaging is becoming a critical leadership skill for business owners in..",
    imageSrc: "/images/blogs-big/how_business_owners_can.jpg",
    imageAlt: "how_business_owners_can",
    category: "Blogs",
    href: "/resources/blogs/how-to-lead-without-micromanaging",
    timeLabel: "01.01.2026",
    readLabel: "5 mins",
  },
];

export default function Home() {
  return (
    <>
      <AllResources tabs={resourceTabs} items={resourceItems} />
    </>
  );
}
