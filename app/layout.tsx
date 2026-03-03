import Script from "next/script";
import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";
import RouteHeader from "@/components/RouteHeader";
import RouteFooter from "@/components/RouteFooter";
import AnimationScripts from "@/components/AnimationScripts";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ScrollToTop from "@/components/ScrollToTop";
import GlobalSections from "@/components/GlobalSections";

export const metadata: Metadata = {
  title: "Efforti AI",
  description:
    "Efforti brings predictive insights, prescriptive recommendations, and automated communication into one intelligent leadership layer.",
};

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* <!-- Favicon and Icons --> */}
        <link
          rel="icon"
          type="image/png"
          href="./favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
        <link rel="shortcut icon" href="./favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="./apple-touch-icon.png"
        />
        <link rel="manifest" href="./site.webmanifest" />
        <link rel="preload" href="/css/main.css" as="style" />
        <link rel="stylesheet" href="/css/main.css" />

        <title>AI Application || Efforti</title>
        {/* GA */}
        <Script
          id="google-tag-manager"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-W7X29Q2F');
            `,
          }}
        />
        {/* clarity */}
        <Script type="text/javascript">
          {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "v6rehyk9bz");
    `}
        </Script>
      </head>
      <body className={`${interTight.variable} antialiased`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W7X29Q2F"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <main className="">
          <ScrollToTop />
          <SpeedInsights />
          {/* <TopNav /> */}
          <RouteHeader />
          {children}
          <GlobalSections />
          <RouteFooter />
        </main>
        <Script src="/vendor/swiper.min.js" strategy="beforeInteractive" />
        {/* <Script src="/vendor/leaflet.min.js" strategy="beforeInteractive" /> */}
        <Script
          src="/vendor/vanilla-infinite-marquee.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/vendor/split-text.min.js" strategy="beforeInteractive" />
        <Script src="/vendor/gsap.min.js" strategy="beforeInteractive" />
        <Script
          src="/vendor/scroll-trigger.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/vendor/draw-svg.min.js" strategy="beforeInteractive" />
        <Script
          src="/vendor/motionpathplugin.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/vendor/lenis.min.js" strategy="beforeInteractive" />
        <Script src="/vendor/springer.min.js" strategy="beforeInteractive" />
        <Script src="/vendor/number-counter.js" strategy="beforeInteractive" />
        <Script src="/vendor/stack-card.min.js" strategy="beforeInteractive" />
        <AnimationScripts />
      </body>
    </html>
  );
}
