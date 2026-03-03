"use client";

import { useCallback, useMemo, useState, useEffect, useRef } from "react";
import Link from "next/link";

type ResourceItem = {
  id?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  category: string;
  href: string;
  timeLabel?: string;
  readLabel?: string;
  cardClassName?: string;
};

type AllResourcesProps = {
  tabs?: string[];
  items?: ResourceItem[];
  ctaHref?: string;
  ctaLabel?: string;
  initialTabId?: string;
};

const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="21"
    height="20"
    viewBox="0 0 21 20"
    fill="none"
  >
    <path
      d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
      className="stroke-secondary "
      strokeMiterlimit="10"
    />
    <path
      d="M10.5 5.625V10H14.875"
      className="stroke-secondary "
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const BookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="21"
    height="20"
    viewBox="0 0 21 20"
    fill="none"
  >
    <path
      d="M4.25 16.875C4.25 16.3777 4.44754 15.9008 4.79917 15.5492C5.15081 15.1975 5.62772 15 6.125 15H16.75V2.5H6.125C5.62772 2.5 5.15081 2.69754 4.79917 3.04917C4.44754 3.40081 4.25 3.87772 4.25 4.375V16.875Z"
      className="stroke-secondary "
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M4.25 16.875V17.5H15.5"
      className="stroke-secondary "
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const ResourceCard = ({ item }: { item: ResourceItem }) => (
  <Link href={item.href} className="group block h-full">
    <article
      className={`bg-white rounded-[20px] overflow-hidden border border-stroke-4 max-w-[500px] mx-auto md:mx-0 md:max-w-full transition-shadow duration-300 group-hover:shadow-lg ${
        item.cardClassName || ""
      }`}
    >
      <figure>
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover max-h-[225px]"
        />
      </figure>
      <div className="p-6 space-y-6">
        <div className="flex items-center xl:gap-6 gap-3.5">
          <span
            // data-ns-animate
            // data-delay="0.1"
            className="badge "
            style={{
              background: "#ffffff",
              border: "2px solid #343434",
              fontWeight: "500",
            }}
          >
            {item.category}
          </span>
          {item.timeLabel && (
            <span className="flex items-center gap-1">
              <ClockIcon />
              <span className="text-tagline-3 font-normal text-secondary  whitespace-nowrap">
                {item.timeLabel}
              </span>
            </span>
          )}
          {item.readLabel && (
            <span className="flex items-center gap-1">
              <BookIcon />
              <span className="text-tagline-3 font-normal text-secondary  whitespace-nowrap">
                {item.readLabel}
              </span>
            </span>
          )}
        </div>
        <div className="space-y-2">
          <p className="xl:text-heading-5 text-heading-6 text-secondary ">
            {item.title}
          </p>
          <p className="line-clamp-2">{item.description}</p>
        </div>
      </div>
    </article>
  </Link>
);

const buildTabs = (tabs: string[] | undefined, items: ResourceItem[]) => {
  const uniqueCategories = Array.from(
    new Set(items.map((item) => item.category).filter(Boolean)),
  );
  const baseTabs = tabs && tabs.length ? tabs : uniqueCategories;
  const hasAll = baseTabs.some((tab) => tab.toLowerCase() === "all");
  return hasAll ? baseTabs : ["All", ...baseTabs];
};

const normalizeTabValue = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-");

const getTabIndexFromParam = (tabs: string[], idParam: string | null) => {
  if (!idParam) {
    return 0;
  }
  const normalizedParam = normalizeTabValue(idParam);
  const matchIndex = tabs.findIndex(
    (tab) => normalizeTabValue(tab) === normalizedParam,
  );
  return matchIndex >= 0 ? matchIndex : 0;
};

export default function AllResources({
  tabs,
  items = [],
  // ctaHref = "./ai-application-blog.html",
  // ctaLabel = "Read more",
  initialTabId,
}: AllResourcesProps) {
  const resolvedTabs = useMemo(() => buildTabs(tabs, items), [tabs, items]);
  const [activeTab, setActiveTab] = useState(
    getTabIndexFromParam(resolvedTabs, initialTabId ?? null),
  );

  const syncTabFromSearch = useCallback(
    (search: string) => {
      const params = new URLSearchParams(search);
      const selectedParam = params.get("id");
      setActiveTab(getTabIndexFromParam(resolvedTabs, selectedParam));
    },
    [resolvedTabs],
  );

  useEffect(() => {
    syncTabFromSearch(window.location.search);
    const handlePopState = () => {
      syncTabFromSearch(window.location.search);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [syncTabFromSearch]);

  const [tabStyle, setTabStyle] = useState({});
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const activeBtn = tabsRef.current[activeTab];
    if (activeBtn) {
      setTabStyle({
        transform: `translateX(${activeBtn.offsetLeft}px)`,
        width: `${activeBtn.offsetWidth}px`,
      });
    }
  }, [activeTab, resolvedTabs]);

  const activeTabLabel = resolvedTabs[activeTab] || resolvedTabs[0] || "All";
  const updateTabParam = (tabLabel: string) => {
    setActiveTab(getTabIndexFromParam(resolvedTabs, tabLabel));
    const params = new URLSearchParams(window.location.search);
    if (tabLabel.toLowerCase() === "all") {
      params.delete("id");
    } else {
      params.set("id", normalizeTabValue(tabLabel));
    }
    const nextQuery = params.toString();
    const nextUrl = nextQuery
      ? `${window.location.pathname}?${nextQuery}`
      : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  };
  const filteredItems = useMemo(() => {
    if (activeTabLabel.toLowerCase() === "all") {
      return items;
    }
    return items.filter(
      (item) =>
        normalizeTabValue(item.category) === normalizeTabValue(activeTabLabel),
    );
  }, [items, activeTabLabel]);
  const showEmptyState = filteredItems.length === 0;

  return (
    //               <!-- =========================
    // Blog section
    // ===========================-->
    <section
      data-ns-animate
      data-delay="0.1"
      className="bg-background-2  py-14 md:py-[100px]"
    >
      <div className="main-container">
        <div className="text-center space-y-5 my-[70px]">
          <div className="space-y-3">
            <h2
              data-ns-animate
              data-delay="0.3"
              className="max-w-[878px] mx-auto"
            >
              Our <span className="text-gradient-strong">ResourceHub</span>
            </h2>
            <p
              data-ns-animate
              data-delay="0.4"
              className="max-w-[700px] mx-auto"
            >
              Explore leadership insights, frameworks, and action-oriented
              content.
            </p>
          </div>
        </div>
        {/* <!-- show after md devices  --> */}
        <div
          role="tablist"
          className="section-reveal tab-bar-react hidden md:flex justify-center items-center border-b border-stroke-2 relative"
        >
          {/* <!-- active-tab-bar  --> */}
          <div
            className="absolute bottom-0 left-0 h-[2px] bg-primary-500 transition-all duration-300 ease-in-out"
            style={tabStyle}
          />

          {resolvedTabs.map((tab, index) => {
            const isActive = index === activeTab;
            return (
              <button
                key={tab}
                ref={(el) => {
                  tabsRef.current[index] = el;
                }}
                type="button"
                className={`py-3 cursor-pointer focus-visible:outline-0 px-10 -mb-px transition-colors duration-300 ${
                  isActive ? "text-secondary font-medium" : "text-secondary/60"
                }`}
                onClick={() => updateTabParam(tab)}
              >
                <span className="text-tagline-1">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* <!-- mobile  --> */}
        <div className="section-reveal flex items-center flex-wrap md:hidden gap-4">
          {resolvedTabs.map((tab, index) => {
            const isActive = index === activeTab;
            return (
              <button
                key={tab}
                type="button"
                className={`px-3.5 py-2 min-w-16 cursor-pointer text-tagline-2 font-medium border rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#000000] text-white border-[#5a19be] scale-105"
                    : "text-secondary/60 border-stroke-2"
                }`}
                onClick={() => updateTabParam(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-12 sm:gap-5 md:gap-8 gap-y-6 mt-20">
          {filteredItems.map((item) => (
            <div
              key={item.id || item.title}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
            >
              <ResourceCard item={item} />
            </div>
          ))}
        </div>
        <div
          className={`tab-empty-state mt-12 text-center text-tagline-1 text-secondary/60  ${
            showEmptyState ? "" : "hidden"
          }`}
          aria-live="polite"
          aria-hidden={showEmptyState ? "false" : "true"}
        >
          {`No items in ${activeTabLabel} Currently`}
        </div>
      </div>
    </section>
  );
}

export type { ResourceItem, AllResourcesProps };
