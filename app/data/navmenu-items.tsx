import type { ReactNode } from "react";

const defaultIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    id="Layer_1"
    data-name="Layer 1"
    width="16"
    height="16"
    viewBox="0 0 24 24"
  >
    <path
      stroke="#254670"
      d="M19.333,2.94l1.27,.449,.423,1.269c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.419,1.257-1.256,.393c-.205,.064-.347,.252-.351,.468s.13,.409,.333,.48Z"
    />
    <path
      stroke="#254670"
      d="M23.686,19.036l-2.658-1.063-1.063-2.658c-.15-.38-.777-.38-.928,0l-1.062,2.653-2.651,1.003c-.191,.073-.319,.254-.323,.458s.117,.391,.306,.47l2.665,1.123,1.065,2.663c.075,.19,.26,.314,.464,.314s.389-.125,.464-.314l1.063-2.658,2.658-1.063c.19-.076,.314-.26,.314-.464s-.124-.388-.314-.464Zm-3.229,1.143c-.127,.051-.228,.152-.278,.279l-.679,1.696-.679-1.696c-.049-.124-.146-.223-.27-.275l-1.705-.719,1.688-.639c.131-.05,.235-.152,.287-.282l.679-1.696,.679,1.696c.051,.127,.151,.228,.278,.279l1.696,.679-1.696,.679Z"
    />
    <path
      stroke="#254670"
      d="M18.935,12.459c.647-.207,1.065-.78,1.065-1.459s-.418-1.252-1.077-1.463l-5.767-1.692-1.678-5.759c-.198-.65-.766-1.076-1.445-1.085-.666,.028-1.257,.402-1.479,1.063l-1.709,5.78-5.76,1.679c-.65,.198-1.076,.766-1.085,1.445-.009,.679,.402,1.257,1.063,1.479l5.782,1.709,1.696,5.78c.207,.647,.78,1.065,1.459,1.065s1.252-.418,1.463-1.077l1.693-5.767,5.767-1.692,.012-.004Zm-.3-.954l-6.022,1.768c-.164,.048-.291,.176-.339,.339l-1.766,6.018c-.11,.343-.416,.37-.507,.37-.091,0-.397-.027-.503-.358l-1.77-6.029c-.048-.163-.175-.291-.338-.339l-6.025-1.781c-.342-.114-.364-.421-.363-.512,.001-.091,.032-.397,.371-.5l6.017-1.753c.164-.047,.292-.175,.34-.338l1.781-6.025c.112-.334,.407-.363,.505-.363h.006c.091,.001,.397,.032,.5,.371l1.753,6.016c.048,.164,.175,.292,.339,.34l6.018,1.766c.344,.11,.37,.416,.37,.507,0,.091-.026,.394-.365,.505Z"
    />
  </svg>
);

export type MenuItem = {
  title: string;
  description: string;
  icon: ReactNode;
  path: string;
};

export type MenuSection = {
  title: string;
  description?: string;
  items: MenuItem[];
  path?: string;
};

export type HeaderMenuItem = {
  title: string;
  className?: string;
  hasMenu: boolean;
  path: string;
  menu?: MenuSection[];
  items?: MenuItem[];
};

export type ResourceMenuCard = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export const resourceMenuCards: ResourceMenuCard[] = [
  {
    title: "Blogs",
    description: "Insights, tips, and product updates",
    image: "/images/navimages/blogs.jpg",
    href: "/resources?id=blogs",
  },
  {
    title: "Whitepapers",
    description: "In Depth Reports",
    image: "/images/navimages/whitepapers.jpg",
    href: "/resources?id=whitepapers",
  },
  {
    title: "News & Events",
    description: "Day to day news about Efforti",
    image: "/images/navimages/news-and-events.jpg",
    href: "/resources?id=news-and-events",
  },
  {
    title: "Brochures",
    description: "Deeper research and technical briefs",
    image: "/images/navimages/brochure.jpg",
    href: "/resources?id=all",
  },
];

export const headerMenu: HeaderMenuItem[] = [
  {
    title: "Product",
    className: "lg:w-[1290px]",
    hasMenu: true,
    path: "#",
    menu: [
      {
        title: "AI Dashboards",
        path: "/features/ai-dashboard",
        description: "Key signals and radar views for daily insight",
        items: [
          {
            title: "Daily Pulse",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-dashboard/daily-pulse",
          },
          {
            title: "Effort Map",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-dashboard/effort-map",
          },
          {
            title: "Blocker Radar",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-dashboard/blocker-radar",
          },
          {
            title: "Meeting Insights",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-dashboard/meeting-insights",
          },
        ],
      },
      {
        title: "AI Leadership Layer",
        path: "/features/ai-leadership-layer",
        description: "Manager copilots, check-ins, and follow-ups",
        items: [
          {
            title: "Checkin Agents",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-leadership-layer/checkin-agents",
          },
          {
            title: "Conversation-Based Checkins",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-leadership-layer/conversation-based",
          },
          {
            title: "Smart Followups",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-leadership-layer/smart-followups",
          },
          {
            title: "Response Review",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-leadership-layer/response-review",
          },
        ],
      },
      {
        title: "AI WorkEngine",
        path: "/features/ai-workengine",
        description: "Analysis, alerts, and AI-generated summaries",
        items: [
          {
            title: "Data Understanding",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-workengine/data-understanding",
          },
          {
            title: "Gap Analysis",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-workengine/gap-analysis",
          },
          {
            title: "Auto Reminder",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-workengine/auto-reminder",
          },
          {
            title: "AI Summaries",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-workengine/smart-summaries",
          },
        ],
      },
      {
        title: "AI ConversationHub",
        path: "/features/ai-conversationhub",
        description: "Conversational AI tools for teams and assistants",
        items: [
          {
            title: "AI Agent Builder",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-conversationhub/agent-creation",
          },
          {
            title: "Chat-to-Insight",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-conversationhub/chat-to-insight",
          },
          {
            title: "Manager Chat",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-conversationhub/manager-chat",
          },
          {
            title: "AI Employee Assistant",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/ai-conversationhub/employee-assistant",
          },
        ],
      },

      {
        title: "Knowledgehub",
        path: "/features/knowledgehub",
        description: "Conversational AI tools for teams and assistants",
        items: [
          {
            title: "Document Inventory",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/knowledgehub/document-uploads",
          },
          {
            title: "Auto Extraction",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/knowledgehub/auto-extraction",
          },
          {
            title: "Continuous Refresh",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/knowledgehub/continuous-refresh",
          },
          {
            title: "Onboarding Process",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/knowledgehub/onboarding-process",
          },
        ],
      },

      {
        title: "AccessControl",
        path: "/features/accesscontrol",
        description: "Conversational AI tools for teams and assistants",
        items: [
          {
            title: "Org Chart Setup",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/accesscontrol/org-chart-setup",
          },
          {
            title: "Role Controls",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/accesscontrol/role-controls",
          },
          {
            title: "Admin Console",
            description: "See how others are using Efforti",
            icon: defaultIcon,
            path: "/features/accesscontrol/admin-console ",
          },
        ],
      },
    ],
  },
  // {
  //   title: "Solutions",
  //   className: "lg:w-[1290px]",
  //   hasMenu: true,
  //   path: "#",
  //   menu: [
  //     {
  //       title: "Industry",
  //       items: [
  //         {
  //           title: "IT",
  //           description: "Check IT",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "Consulting",
  //           description: "Check Consulting",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "Ecommerce",
  //           description: "Check Ecommerce",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "Agencies",
  //           description: "Check Agencies",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Teams",
  //       items: [
  //         {
  //           title: "Product",
  //           description: "Check Product",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "PMO",
  //           description: "Check PMO",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "Operations",
  //           description: "Check Operations",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Company Types",
  //       items: [
  //         {
  //           title: "SMBs",
  //           description: "Check Startups",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "Startups",
  //           description: "Check Startups",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //       ],
  //     },
  //   ],
  // },
  {
    title: "Resources",
    className: "lg:w-[1290px]",
    hasMenu: true,
    path: "#",
    menu: [
      {
        title: "",
        items: [
          {
            title: "Blogs",
            description: "Check our Blogs",
            icon: defaultIcon,
            path: "/resources?id=blogs",
          },
          // {
          //   title: "Case Studies",
          //   description: "Check our Studies",
          //   icon: defaultIcon,
          //   path: "",
          // },
          {
            title: "Whitepapers",
            description: "Check our Whitepapers",
            icon: defaultIcon,
            path: "/resources?id=whitepapers",
          },
          {
            title: "News & Events",
            description: "Check our News",
            icon: defaultIcon,
            path: "/resources?id=news-and-events",
          },
          {
            title: "Brochures",
            description: "Check our Brochures",
            icon: defaultIcon,
            path: "/resources?id=all",
          },
          // {
          //   title: "News & Events",
          //   description: "Check our News",
          //   icon: defaultIcon,
          //   path: "",
          // },
          // {
          //   title: "Checklists",
          //   description: "Check our Checklists",
          //   icon: defaultIcon,
          //   path: "",
          // },
        ],
      },
    ],
  },
  { title: "Pricing", hasMenu: false, path: "/pricing", items: [] },
  // { title: "About", hasMenu: false, path: "/about", items: [] },
  // { title: "Contact Sales", hasMenu: false, path: "/contact", items: [] },
  // {
  //   title: "Legal",
  //   className: "lg:w-[300px] ml-60",
  //   hasMenu: true,
  //   path: "#",
  //   menu: [
  //     {
  //       title: "",
  //       items: [
  //         {
  //           title: "Privacy Policy",
  //           description: "Check our Policy",
  //           icon: defaultIcon,
  //           path: "",
  //         },

  //         {
  //           title: "Terms of Service",
  //           description: "Check our Terms",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "Cookie Policy",
  //           description: "Check our Brochures",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //         {
  //           title: "Sitemap XML",
  //           description: "Check our Sitemap",
  //           icon: defaultIcon,
  //           path: "",
  //         },
  //       ],
  //     },
  //   ],
  // },
];
