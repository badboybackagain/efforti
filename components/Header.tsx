"use client";

import { headerMenu, resourceMenuCards } from "@/app/data/navmenu-items";
import type { MenuSection } from "@/app/data/navmenu-items";
import {
  BadgeDollarSign,
  BookOpen,
  CalendarCheck,
  Compass,
  Home,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";

const Header = () => {
  const router = useRouter();
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTopNavHidden, setIsTopNavHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileMenuId, setOpenMobileMenuId] = useState<string | null>(null);
  const [activeProductSection, setActiveProductSection] = useState<string | null>(
    null,
  );
  const hoverIntentTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const sidebarRef = useRef<HTMLElement | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const handleNavigate = (path?: string | null) => {
    if (!path) return;
    window.location.href = path;
  };

  const topNavCookieHidden = () => {
    if (typeof document === "undefined") return false;
    return document.cookie
      .split("; ")
      .some((c) => c.startsWith("top-nav-top-green-nav-hidden=true"));
  };

  const clearHoverIntent = () => {
    if (hoverIntentTimeoutRef.current) {
      clearTimeout(hoverIntentTimeoutRef.current);
      hoverIntentTimeoutRef.current = null;
    }
  };

  const mobileMenuIcons = {
    Home,
    Product: Sparkles,
    Solutions: Compass,
    Resources: BookOpen,
    Pricing: BadgeDollarSign,
    "Contact Sales": PhoneCall,
    "Book Demo": CalendarCheck,
  } as const;

  const MobileMenuIcon = ({ name }: { name: string }) => {
    const Icon = mobileMenuIcons[name as keyof typeof mobileMenuIcons];
    if (!Icon) return null;
    return <Icon className="size-4 text-secondary/70" strokeWidth={1.8} />;
  };

  useEffect(() => {
    const onMenuHide = (event: Event) => {
      const detail = (event as CustomEvent | undefined)?.detail as
        | { menu?: HTMLElement | null }
        | undefined;
      const menu = detail?.menu;

      if (menu?.id === "Product") {
        clearHoverIntent();

        const activeEl = document.activeElement;
        if (activeEl instanceof HTMLElement && menu.contains(activeEl)) {
          activeEl.blur();
        }
      }
    };

    document.addEventListener("menu:hide", onMenuHide);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      setIsTopNavHidden(topNavCookieHidden());
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      document.removeEventListener("menu:hide", onMenuHide);
      window.removeEventListener("scroll", handleScroll);
      clearHoverIntent();
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.classList.remove("overflow-hidden");
      setOpenMobileMenuId(null);
      setActiveProductSection(null);
      return;
    }

    document.body.classList.add("overflow-hidden");
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (sidebarRef.current?.contains(target)) return;
      if (hamburgerRef.current?.contains(target)) return;
      if (closeRef.current?.contains(target)) return;
      setIsMobileMenuOpen(false);
    };

    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.body.classList.remove("overflow-hidden");
    };
  }, [isMobileMenuOpen]);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  const handleMobileMenuLinkClick = (
    event: ReactMouseEvent<HTMLElement>,
  ) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a");
    if (!link) return;
    setIsMobileMenuOpen(false);
  };

  const handleMobileMenuSectionToggle = (menuId: string) => {
    setActiveProductSection(null);
    setOpenMobileMenuId((prev) => (prev === menuId ? null : menuId));
  };
  return (
    <>
      {/* <!-- =========================
      Header
      ===========================--> */}
      <header>
        <div
          className={`header-one opacity-0 rounded-full lp:!max-w-[1290px] xl:max-w-[1140px] lg:max-w-[960px] md:max-w-[720px] sm:max-w-[540px] min-[500px]:max-w-[450px] min-[425px]:max-w-[375px] max-w-[350px] mx-auto w-full fixed left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-2.5 xl:py-0 py-2.5 backdrop-blur-[25px] top-5 has-top-nav shadow-[0_10px_30px_rgba(15,23,42,0.08)] ring-1 ring-black/5  {=$class} ${
            !isScrolled && !isTopNavHidden ? "is-cookie-true" : ""
          } ${
            isScrolled
              ? "bg-[#050404] text-white shadow-[0_10px_40px_rgba(0,0,0,0.25)] ring-1 ring-black/30"
              : "bg-white  text-secondary"
          }`}
          data-ns-animate
          data-direction="up"
          data-offset="100"
        >
          <div className="flex">
            <div className="mr-4">
              <Link href="/">
                <span className="sr-only">Home</span>
                <figure className="lg:block hidden w-[100px] max-w-[100px]">
                  <img
                    src={
                      isScrolled
                        ? "/logo/efforti-white.svg"
                        : "/logo/efforti-black.svg"
                    }
                    alt="efforti"
                    className="w-full"
                  />
                </figure>
                <figure className="max-w-[75px] lg:hidden block">
                  <img
                    src={
                      isScrolled
                        ? "/logo/efforti-white.svg"
                        : "/logo/efforti-black.svg"
                    }
                    alt="Efforti"
                    className="w-full"
                  />
                </figure>
              </Link>
            </div>
            <nav className="hidden xl:flex items-center">
              <ul className="flex items-center">
                {headerMenu.map((data, index) => {
                  const isFeaturesMenu = data.title === "Product";
                  const menuItems = (data.menu || []) as MenuSection[];
                  const activeFeature =
                    isFeaturesMenu && menuItems.length > 0
                      ? menuItems[
                          Math.min(activeFeatureIndex, menuItems.length - 1)
                        ]
                      : null;
                  const activeFeaturePath =
                    isFeaturesMenu && menuItems.length > 0
                      ? menuItems[
                          Math.min(activeFeatureIndex, menuItems.length - 1)
                        ]?.path || "#"
                      : "#";

                  const bigMenu =
                    data.title === "Product" ||
                    data.title === "Solutions" ||
                    data.title === "Resources";

                  return (
                    <li
                      key={index}
                      className="relative nav-item cursor-pointer py-2.5"
                      data-menu={data.hasMenu ? data.title : ""}
                      onMouseEnter={() => {
                        if (isFeaturesMenu) setActiveFeatureIndex(0);
                      }}
                    >
                      <Link
                        href={data.hasMenu ? "#" : data.path}
                        className={`flex items-center gap-1 px-4 py-2 hover:border rounded-full text-tagline-1 font-normal transition-all duration-200 ${
                          isScrolled
                            ? "text-white/80 hover:text-white border-white/10 hover:border-white/30"
                            : "text-secondary/60 hover:text-secondary  border-transparent hover:border-stroke-2 "
                        }`}
                      >
                        <span>{data.title}</span>
                        {data.hasMenu && (
                          <span className="nav-arrow block origin-center transition-all duration-300 translate-y-px">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth="1.5"
                              stroke="currentColor"
                              className="size-4"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m19.5 8.25-7.5 7.5-7.5-7.5"
                              />
                            </svg>
                          </span>
                        )}
                      </Link>
                      {data.hasMenu && (
                        <div>
                          <div
                            className={`dropdown-menu-bridge fixed left-1/2 -translate-x-1/2 top-full h-3 z-40 ${data.className} pointer-events-none bg-transparent opacity-0`}
                          ></div>
                          <div
                            id={data.hasMenu ? data.title : ""}
                            className={`shadow dropdown-menu fixed ${
                              bigMenu && "left-1/2 -translate-x-1/2"
                            } top-full mt-2 pointer-events-none transition-all duration-300 opacity-0 ${
                              data.className
                            } bg-white  z-50 rounded-[20px] p-4 `}
                            onMouseLeave={() => {
                              if (isFeaturesMenu) clearHoverIntent();
                            }}
                          >
                            {isFeaturesMenu && activeFeature ? (
                              <div className="grid grid-cols-12 items-stretch gap-4 md:gap-6 w-full">
                                <div className="col-span-12 md:col-span-6 lg:col-span-6 md:border-r md:border-stroke-1 border-gray-200  md:pr-2 flex flex-col h-full">
                                  <p className="text-tagline-2 font-medium text-secondary/60 px-3 pb-1">
                                    Features
                                  </p>
                                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1 content-start">
                                    {menuItems.map((mx, idx) => {
                                      const isActive =
                                        activeFeatureIndex === idx;
                                      // console.log("mx", mx);
                                      return (
                                        <li key={idx}>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleNavigate(mx.path)
                                            }
                                            // setActiveFeatureIndex(idx)
                                            // }
                                            onMouseEnter={() => {
                                              clearHoverIntent();
                                              hoverIntentTimeoutRef.current =
                                                setTimeout(() => {
                                                  setActiveFeatureIndex(idx);
                                                }, 180);
                                            }}
                                            onMouseLeave={clearHoverIntent}
                                            className={`cursor-pointer w-full text-left px-3 py-2 rounded-xl border transition-all duration-200 text-tagline-1 font-normal text-secondary ${
                                              isActive
                                                ? "bg-background-3  border-stroke-1  text-secondary  shadow-sm"
                                                : "border-transparent text-secondary/70 /70 hover:bg-background-3/60 "
                                            }`}
                                          >
                                            <span className="block">
                                              {mx.title}
                                            </span>
                                            {mx.description && (
                                              <span className="block text-tagline-2 font-normal text-secondary/60">
                                                {mx.description}
                                              </span>
                                            )}
                                          </button>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                  <div>
                                    <a
                                      href={"/features"}
                                      className="text-[13px] bg-secondary text-white group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12  rounded-full w-fit relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                    >
                                      View all features
                                      <figure className="size-4 relative items-center justify-center overflow-hidden">
                                        <img
                                          src="/images/icons/new-arrow-white.svg"
                                          alt="new-arrow"
                                          className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                        />
                                        <img
                                          src="/images/icons/new-arrow-white.svg"
                                          alt="new-arrow"
                                          className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                        />
                                      </figure>
                                    </a>
                                  </div>
                                </div>
                                <div className="col-span-12 md:col-span-6 lg:col-span-6">
                                  <div className="grid md:grid-cols-12 md:items-stretch md:gap-4">
                                    <div className="md:col-span-6 lg:col-span-6 flex flex-col h-full">
                                      <div className="space-y-1">
                                        <p className="text-tagline-2 font-medium text-secondary/60">
                                          {activeFeature.title}
                                        </p>
                                        {activeFeature.description && (
                                          <p className="text-tagline-2 font-normal text-secondary/60">
                                            {activeFeature.description}
                                          </p>
                                        )}
                                      </div>
                                      <div className="grid grid-cols-1 gap-2 md:gap-1 mt-1 flex-1 content-start">
                                        {activeFeature.items.map((item, id) => (
                                          <a
                                            key={
                                              item.path || `${item.title}-${id}`
                                            }
                                            href={item.path}
                                            className="flex items-start gap-2 py-2 px-2 relative group rounded-[10px] transition-colors duration-200 hover:bg-background-3/60 "
                                          >
                                            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-background-3  opacity-0 group-hover:opacity-100 rounded-[10px] z-0 transition-all duration-400 {=$class}"></div>

                                            <div className="mt-1 size-7 shrink-0 rounded-lg p-1 bg-blue-50  flex items-center justify-center relative z-10">
                                              {item.icon}
                                            </div>
                                            <div className="relative z-10">
                                              <p className="text-tagline-1 font-normal text-[#254670] ">
                                                {item.title}
                                              </p>
                                              <p className="text-tagline-2 font-normal text-secondary/60">
                                                {item.description}
                                              </p>
                                            </div>
                                          </a>
                                        ))}
                                      </div>
                                      <div className="mt-4">
                                        <div>
                                          <a
                                            href={activeFeaturePath}
                                            className="text-[13px] bg-secondary text-white group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12  rounded-full w-fit relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                          >
                                            View more
                                            <figure className="size-4 relative items-center justify-center overflow-hidden">
                                              <img
                                                src="/images/icons/new-arrow-white.svg"
                                                alt="new-arrow"
                                                className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                              />
                                              <img
                                                src="/images/icons/new-arrow-white.svg"
                                                alt="new-arrow"
                                                className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                              />
                                            </figure>
                                          </a>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="md:col-span-6 lg:col-span-6 w-full flex-shrink-0">
                                      <div className="col-span-12 xl:col-span-6">
                                        <div className="block">
                                          <article className="p-3 border border-stroke-1 rounded-2xl space-y-3 group">
                                            <figure className="rounded-lg overflow-hidden">
                                              <img
                                                src="/whitepaper/1.png"
                                                alt="Featured"
                                                className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                              />
                                            </figure>
                                            <div className="space-y-6">
                                              <div>
                                                {/* <p className="text-heading-6 font-normal text-secondary ">
                                                  Leadership report
                                                </p> */}
                                                <p className="text-tagline-1 font-normal text-black">
                                                  Get The Leadership Clarity
                                                  Index Report
                                                </p>
                                              </div>
                                              <div>
                                                <a
                                                  href="/resources/whitepapers/leadership-clarity-index-report"
                                                  className="bg-secondary group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12  rounded-full w-16 relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                                >
                                                  <figure className="size-6 relative items-center justify-center overflow-hidden">
                                                    <img
                                                      src="/images/icons/new-arrow-white.svg"
                                                      alt="new-arrow"
                                                      className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                                    />
                                                    <img
                                                      src="/images/icons/new-arrow-white.svg"
                                                      alt="new-arrow"
                                                      className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                                    />
                                                  </figure>
                                                </a>
                                              </div>
                                            </div>
                                          </article>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <>
                                {data.title === "Resources" ? (
                                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 w-full">
                                    {resourceMenuCards.map((card) => (
                                      <a
                                        href={card.href}
                                        key={card.title}
                                        className="block"
                                      >
                                        <article
                                          // onClick={() => router.push(card.href)}
                                          className="p-3 border border-stroke-1 rounded-2xl space-y-3 group h-full"
                                        >
                                          <figure className="rounded-lg overflow-hidden">
                                            <img
                                              src={card.image}
                                              alt={`${card.title} featured`}
                                              className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                            />
                                          </figure>
                                          <div className="space-y-6">
                                            <div>
                                              <p className="text-heading-6 font-normal text-secondary ">
                                                {card.title}
                                              </p>
                                              <p className="text-tagline-1 font-normal text-secondary/60">
                                                {card.description}
                                              </p>
                                            </div>
                                            {/* <div>
                                              <a
                                                href={card.href}
                                                className="bg-secondary group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12  rounded-full w-16 relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                              >
                                                <figure className="size-6 relative items-center justify-center overflow-hidden">
                                                  <img
                                                    src="/images/icons/new-arrow-white.svg"
                                                    alt="new-arrow"
                                                    className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                                  />
                                                  <img
                                                    src="/images/icons/new-arrow-white.svg"
                                                    alt="new-arrow"
                                                    className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                                  />
                                                </figure>
                                              </a>
                                            </div> */}
                                          </div>
                                        </article>
                                      </a>
                                    ))}
                                  </div>
                                ) : (
                                  <>
                                    <div
                                      className={`flex items-start gap-y-6 w-full ${
                                        data.title === "Solutions"
                                          ? "justify-center md:gap-x-16 gap-x-8 max-w-[1600px] mx-auto"
                                          : "md:gap-x-6"
                                      }`}
                                    >
                                      {data &&
                                        data.menu &&
                                        data.menu.length > 0 &&
                                        data.menu.map((mx, idx) => (
                                          <div
                                            key={idx}
                                            className={`space-y-3 ${
                                              data.title === "Solutions"
                                                ? "w-[260px]"
                                                : "flex-1"
                                            }`}
                                          >
                                            <p className="text-tagline-2 font-medium text-secondary/60 ml-4">
                                              {mx.title}
                                            </p>
                                            <ul className="space-y-2">
                                              {mx.items.map((item, id) => (
                                                <li
                                                  key={
                                                    item.path ||
                                                    `${item.title}-${id}`
                                                  }
                                                >
                                                  <a
                                                    href={item.path}
                                                    className="flex items-start gap-2 p-3 relative group rounded-[10px]"
                                                  >
                                                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-background-3  opacity-0 group-hover:opacity-100 rounded-[10px] z-0 transition-all duration-400 {=$class}"></div>

                                                    <div className="mt-1 size-7 shrink-0 rounded-lg p-1 bg-blue-50  flex items-center justify-center relative z-10">
                                                      {item.icon}
                                                    </div>
                                                    <div className="relative z-10">
                                                      <p className="text-tagline-1 font-normal text-[#254670] ">
                                                        {item.title}
                                                      </p>
                                                      <p className="text-tagline-2 font-normal text-secondary/60">
                                                        {item.description}
                                                      </p>
                                                    </div>
                                                  </a>
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                        ))}
                                      {data.title === "Solutions" && (
                                        <div className="space-y-3 w-[420px]">
                                          <div className="block">
                                            <article className="p-3 border border-stroke-1 rounded-2xl space-y-3 group">
                                              <figure className="rounded-lg overflow-hidden">
                                                <img
                                                  src="/whitepaper/1.png"
                                                  alt="Featured"
                                                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                                />
                                              </figure>
                                              <div className="space-y-6">
                                                <div>
                                                  {/* <p className="text-heading-6 font-normal text-secondary ">
                                                    Leadership report
                                                  </p> */}
                                                  <p className="text-tagline-1 font-normal text-black">
                                                    Get The Leadership Clarity
                                                    Index Report
                                                  </p>
                                                </div>
                                                <div>
                                                  <a
                                                    href="/resources/whitepapers/leadership-clarity-index-report"
                                                    className="bg-secondary group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12  rounded-full w-16 relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                                  >
                                                    <figure className="size-6 relative items-center justify-center overflow-hidden">
                                                      <img
                                                        src="/images/icons/new-arrow-white.svg"
                                                        alt="new-arrow"
                                                        className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                                      />
                                                      <img
                                                        src="/images/icons/new-arrow-white.svg"
                                                        alt="new-arrow"
                                                        className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                                      />
                                                    </figure>
                                                  </a>
                                                </div>
                                              </div>
                                            </article>
                                          </div>
                                        </div>
                                      )}
                                    </div>

                                    {data.title === "Solutions" && (
                                      <div className="flex">
                                        <a
                                          href="/solutions"
                                          className="text-[13px] bg-secondary text-white group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12  rounded-full w-fit relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                                        >
                                          View more
                                          <figure className="size-4 relative items-center justify-center overflow-hidden">
                                            <img
                                              src="/images/icons/new-arrow-white.svg"
                                              alt="new-arrow"
                                              className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                                            />
                                            <img
                                              src="/images/icons/new-arrow-white.svg"
                                              alt="new-arrow"
                                              className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                                            />
                                          </figure>
                                        </a>
                                      </div>
                                    )}
                                  </>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="xl:flex hidden items-center justify-center gap-4">
            <Link
              href="/contact"
              className={`text-tagline-1 font-normal transition-colors duration-200 ${
                isScrolled
                  ? "text-white/80 hover:text-white"
                  : "text-secondary/60 hover:text-secondary /70 "
              }`}
            >
              Contact Sales
            </Link>
            <span aria-hidden="true" className="h-6 w-px bg-stroke-2" />
            <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
              <Link
                href="/contact/book-demo"
                className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
              >
                <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                  Try Efforti for free
                </span>

                <div className="relative overflow-hidden size-6">
                  {/* <!-- one  --> */}
                  <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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

                  {/* <!-- two  --> */}
                  <span className="group-hover/btn-v2:translate-x-6 absolute -translate-x-2 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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
              </Link>
            </div>
          </div>
          <div className="xl:hidden block">
            <button
              ref={hamburgerRef}
              className="flex flex-col gap-[5px] size-12 bg-background-4  rounded-full items-center justify-center cursor-pointer"
              onClick={handleMobileMenuToggle}
            >
              <span className="sr-only">Menu</span>
              <span className="block w-6 h-0.5 bg-stroke-9 "></span>
              <span className="block w-6 h-0.5 bg-stroke-9 "></span>
              <span className="block w-6 h-0.5 bg-stroke-9 "></span>
            </button>
          </div>
        </div>
        {/* <!-- =========================
      Mobile Menu
      ===========================--> */}

        <aside
          ref={sidebarRef}
          className={`fixed top-0 right-0 w-full sm:w-1/2 translate-x-full transition-all duration-300 h-screen bg-white  rounded-l-3xl xl:hidden z-[9999] scroll-bar ${
            isMobileMenuOpen ? "show-sidebar" : ""
          }`}
          onClick={handleMobileMenuLinkClick}
        >
          <div className="lg:p-9 sm:p-8 p-5 space-y-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div></div>
              {/* <Link href="/">
                <span className="sr-only">Home</span>
                <figure className="max-w-[44px]">
                  <img
                    src="/images/shared/logo.svg"
                    alt="Efforti"
                    className="w-full  block"
                  />
                  <img
                    src="/images/shared/logo-dark.svg"
                    alt="Efforti"
                    className="w-full  hidden"
                  />
                </figure>
              </Link> */}
              <button
                ref={closeRef}
                className="flex flex-col gap-1.5 size-10 bg-background-4  rounded-full items-center justify-center cursor-pointer relative"
                onClick={handleMobileMenuClose}
              >
                <span className="sr-only">Close Menu</span>
                <span className="block w-4 h-0.5 bg-stroke-9/60  rotate-45 absolute"></span>
                <span className="block w-4 h-0.5 bg-stroke-9/60  -rotate-45 absolute"></span>
              </button>
            </div>
            <div className="mt-6 h-[85vh] w-full overflow-hidden pb-4">
              {/* <p className="text-secondary  font-normal text-tagline-1 block before:content-[''] before:w-full before:-right-16 before:top-1/2 before:-translate-y-1/2 before:h-px before:bg-stroke-4  before:absolute relative mb-2">
                Menu
              </p> */}
              <div className="h-full flex flex-col">
                <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-bar">
                  <ul className="space-y-2">
                    <li
                      className={`space-y-2 ${
                        activeProductSection ? "hidden" : ""
                      }`}
                    >
                      <Link
                        href="/"
                        className="text-tagline-1 font-normal text-secondary transition-all duration-200 py-2.5 text-left flex items-center gap-2"
                      >
                        <MobileMenuIcon name="Home" />
                        <span>Home</span>
                      </Link>
                    </li>
                    {headerMenu.map((menuItem, menuIndex) => {
                      const menuId =
                        menuItem.title
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)+/g, "") || `menu-${menuIndex}`;

                      const isProductMenu = menuItem.title === "Product";
                      const isMenuOpen = openMobileMenuId === menuId;
                      const isProductDrilldown =
                        isProductMenu && Boolean(activeProductSection);

                      if (menuItem.hasMenu && menuItem.menu?.length) {
                        return (
                          <li
                            key={menuItem.title}
                            className={`space-y-2 ${
                              activeProductSection && !isProductMenu
                                ? "hidden"
                                : ""
                            }`}
                          >
                            <button
                              className={`flex items-center justify-between w-full py-2.5 cursor-pointer ${
                                isProductDrilldown ? "hidden" : ""
                              }`}
                              onClick={() => handleMobileMenuSectionToggle(menuId)}
                            >
                              <span className="flex items-center gap-2 text-secondary font-normal text-tagline-1">
                                <MobileMenuIcon name={menuItem.title} />
                                <span>{menuItem.title}</span>
                              </span>

                              <span
                                className={`transition-transform duration-300 ${
                                  isMenuOpen ? "rotate-90" : ""
                                }`}
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="20"
                                  height="20"
                                  viewBox="0 0 20 20"
                                  fill="none"
                                >
                                  <path
                                    d="M10 12L14 8L10 4"
                                    className="stroke-secondary/60"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </button>
                            <ul
                              className={`${isMenuOpen ? "block" : "hidden"}`}
                            >
                              {menuItem.menu.map((section, sectionIndex) => {
                                const sectionKey = `${menuItem.title}-${sectionIndex}`;
                                const hasTitle = Boolean(section.title);

                                if (isProductMenu && hasTitle) {
                                  return (
                                    <Fragment key={sectionKey}>
                                      <li
                                        className={`${
                                          activeProductSection ? "hidden" : ""
                                        }`}
                                      >
                                        <button
                                          className="flex items-center justify-between w-full py-2.5 cursor-pointer text-secondary text-tagline-1 font-normal ml-4"
                                          onClick={() => {
                                            setOpenMobileMenuId(menuId);
                                            setActiveProductSection(sectionKey);
                                          }}
                                        >
                                          <span>{section.title}</span>
                                          <span className="transition-transform duration-300">
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="20"
                                              height="20"
                                              viewBox="0 0 20 20"
                                              fill="none"
                                            >
                                              <path
                                                d="M10 12L14 8L10 4"
                                                className="stroke-secondary/60"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                              />
                                            </svg>
                                          </span>
                                        </button>
                                      </li>
                                      <li
                                        className={`${
                                          activeProductSection === sectionKey
                                            ? "block"
                                            : "hidden"
                                        }`}
                                      >
                                        <div className="flex items-center gap-2 py-2.5 ml-2">
                                          <button
                                            className="flex items-center justify-center size-7 rounded-full bg-background-4"
                                            onClick={() =>
                                              setActiveProductSection(null)
                                            }
                                          >
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="20"
                                              height="20"
                                              viewBox="0 0 20 20"
                                              fill="none"
                                              className="pb-[2px]"
                                            >
                                              <path
                                                d="M10 8L6 12L10 16"
                                                className="stroke-secondary/60"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                              />
                                            </svg>
                                          </button>
                                          <span className="text-tagline-1 font-normal text-secondary">
                                            {section.title}
                                          </span>
                                        </div>
                                        <ul className="space-y-1 ml-4">
                                          {section.items.map(
                                            (item, itemIndex) => (
                                              <li
                                                key={`${section.title}-${item.title}-${itemIndex}`}
                                              >
                                                <Link
                                                  href={item.path || "#"}
                                                  className="text-tagline-1 font-normal text-secondary transition-all duration-200 py-2.5 text-left block"
                                                >
                                                  <span>{item.title}</span>
                                                  {item.description && (
                                                    <span className="block text-tagline-2 font-normal text-secondary/60">
                                                      {item.description}
                                                    </span>
                                                  )}
                                                </Link>
                                              </li>
                                            ),
                                          )}
                                        </ul>
                                      </li>
                                    </Fragment>
                                  );
                                }

                                return (
                                  <li
                                    key={sectionKey}
                                    className={`${
                                      activeProductSection ? "hidden" : ""
                                    }`}
                                  >
                                    {section.title && (
                                      <p className="text-tagline-2 font-medium text-secondary/60 ml-4">
                                        {section.title}
                                      </p>
                                    )}
                                    <ul className="space-y-1">
                                      {section.items.map((item, itemIndex) => (
                                        <li
                                          key={`${section.title}-${item.title}-${itemIndex}`}
                                        >
                                          <Link
                                            href={item.path || "#"}
                                            className="text-tagline-1 font-normal text-secondary transition-all duration-200 py-2.5 text-left block ml-4"
                                          >
                                            <span>{item.title}</span>
                                            {item.description && (
                                              <span className="block text-tagline-2 font-normal text-secondary/60">
                                                {item.description}
                                              </span>
                                            )}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </li>
                                );
                              })}
                            </ul>
                          </li>
                        );
                      }

                      return (
                        <li
                          key={menuItem.title}
                          className={`space-y-2 ${
                            activeProductSection ? "hidden" : ""
                          }`}
                        >
                          <Link
                            href={menuItem.path || "#"}
                            className="text-tagline-1 font-normal text-secondary transition-all duration-200 py-2.5 text-left flex items-center gap-2"
                          >
                            <MobileMenuIcon name={menuItem.title} />
                            <span>{menuItem.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="pt-4 mt-2 space-y-2">
                  <Link
                    href="/contact"
                    className="text-tagline-1 font-medium text-secondary transition-all duration-200 py-2.5 flex items-center justify-center gap-2 rounded-full border border-stroke-4 bg-background-4 px-4 text-center"
                  >
                    <MobileMenuIcon name="Contact Sales" />
                    <span>Contact Sales</span>
                  </Link>
                  <div className="mt-2 group/btn-v2 inline-block w-full rounded-full duration-500 transition-transform ease-in-out">
                    <Link
                      href="/contact/book-demo"
                      className="inline-flex items-center justify-center rounded-full cursor-pointer gap-2 btn-md-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full h-12"
                    >
                      <MobileMenuIcon name="Book Demo" />
                      <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                        Book Demo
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
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </header>
    </>
  );
};

export default Header;
