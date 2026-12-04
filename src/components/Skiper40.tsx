import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { cn } from "../lib/utils";

// Arrow SVG icon helper
const ArrowSvg = ({ className }: { className?: string }) => (
  <svg
    className={cn(
      "size-[0.55em] opacity-0 transition-all duration-500 [motion-reduce:transition-none] group-hover:opacity-100 motion-reduce:transition-none shrink-0",
      className
    )}
    fill="none"
    viewBox="0 0 10 10"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// -------------------------------------------------------------
// EXTERNAL ANCHOR LINKS (Link000 - Link005)
// -------------------------------------------------------------

export const Link000 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
    </a>
  );
};

export const Link001 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.45em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
      <ArrowSvg className="ml-[0.35em] mt-[0.05em] translate-y-1 group-hover:translate-y-0" />
    </a>
  );
};

export const Link002 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.45em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "before:origin-left",
        "hover:before:origin-right hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
      <ArrowSvg className="ml-[0.35em] mt-[0.05em] translate-y-1 group-hover:translate-y-0" />
    </a>
  );
};

export const Link003 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.45em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-center before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
      <ArrowSvg className="ml-[0.35em] mt-[0.05em] translate-y-1 group-hover:translate-y-0" />
    </a>
  );
};

export const Link004 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit px-2 py-0.5 rounded",
        "before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-[#801818]/15 before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-all before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "before:origin-center md:before:bottom-0 before:bottom-0",
        "before:z-0 before:h-0 before:scale-x-100 hover:before:h-full before:rounded",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <ArrowSvg className="z-10 ml-[0.45em] mt-[0.05em] translate-y-1 group-hover:translate-y-0 group-hover:rotate-45" />
    </a>
  );
};

export const Link005 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit px-2 py-0.5 rounded",
        "before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-[#801818]/15 before:content-['']",
        "before:scale-x-1 before:transition-all before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "before:origin-left md:before:top-0 before:top-0",
        "before:z-0 before:h-full before:scale-x-0 hover:before:scale-x-100 before:rounded",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <ArrowSvg className="z-10 ml-[0.45em] mt-[0.05em] -translate-x-1 rotate-45 group-hover:translate-x-0" />
    </a>
  );
};

// -------------------------------------------------------------
// INTERNAL REACT ROUTER LINKS (RouterLink000 - RouterLink005)
// -------------------------------------------------------------

export const RouterLink000 = ({
  children,
  to,
  className,
}: {
  children: React.ReactNode;
  to: string;
  className?: string;
}) => {
  return (
    <RouterLink
      to={to}
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
    </RouterLink>
  );
};

export const RouterLink001 = ({
  children,
  to,
  className,
}: {
  children: React.ReactNode;
  to: string;
  className?: string;
}) => {
  return (
    <RouterLink
      to={to}
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.45em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
      <ArrowSvg className="ml-[0.35em] mt-[0.05em] translate-y-1 group-hover:translate-y-0" />
    </RouterLink>
  );
};

export const RouterLink002 = ({
  children,
  to,
  className,
}: {
  children: React.ReactNode;
  to: string;
  className?: string;
}) => {
  return (
    <RouterLink
      to={to}
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.45em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "before:origin-left",
        "hover:before:origin-right hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
      <ArrowSvg className="ml-[0.35em] mt-[0.05em] translate-y-1 group-hover:translate-y-0" />
    </RouterLink>
  );
};

export const RouterLink003 = ({
  children,
  to,
  className,
}: {
  children: React.ReactNode;
  to: string;
  className?: string;
}) => {
  return (
    <RouterLink
      to={to}
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.45em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-center before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:before:scale-x-100",
        className
      )}
    >
      <span>{children}</span>
      <ArrowSvg className="ml-[0.35em] mt-[0.05em] translate-y-1 group-hover:translate-y-0" />
    </RouterLink>
  );
};

export const RouterLink004 = ({
  children,
  to,
  className,
}: {
  children: React.ReactNode;
  to: string;
  className?: string;
}) => {
  return (
    <RouterLink
      to={to}
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit px-2 py-0.5 rounded",
        "before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-[#801818]/15 before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-all before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "before:origin-center md:before:bottom-0 before:bottom-0",
        "before:z-0 before:h-0 before:scale-x-100 hover:before:h-full before:rounded",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <ArrowSvg className="z-10 ml-[0.45em] mt-[0.05em] translate-y-1 group-hover:translate-y-0 group-hover:rotate-45" />
    </RouterLink>
  );
};

export const RouterLink005 = ({
  children,
  to,
  className,
}: {
  children: React.ReactNode;
  to: string;
  className?: string;
}) => {
  return (
    <RouterLink
      to={to}
      className={cn(
        "group relative flex items-center text-stone-900 hover:text-[#801818] transition-colors duration-500 w-fit px-2 py-0.5 rounded",
        "before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-[#801818]/15 before:content-['']",
        "before:scale-x-1 before:transition-all before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "before:origin-left md:before:top-0 before:top-0",
        "before:z-0 before:h-full before:scale-x-0 hover:before:scale-x-100 before:rounded",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <ArrowSvg className="z-10 ml-[0.45em] mt-[0.05em] -translate-x-1 rotate-45 group-hover:translate-x-0" />
    </RouterLink>
  );
};

// -------------------------------------------------------------
// COMPLETE SKIPER40 COMPONENT
// -------------------------------------------------------------

export const Skiper40: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"routes" | "portals">("routes");

  const internalRoutes = [
    { to: "/#about", index: "01", label: "संस्थान परिचय — विज़न एवं तीन प्रमुख स्तंभ", Component: RouterLink001 },
    { to: "/committee", index: "02", label: "राजभाषा समिति — वर्तमान व पूर्व सदस्य तालिका", Component: RouterLink002 },
    { to: "/provisions", index: "03", label: "संवैधानिक प्रावधान — संविधान भाग-17 के अनुच्छेद", Component: RouterLink003 },
    { to: "/activities", index: "04", label: "गतिविधियाँ एवं आयोजन — वर्षवार कार्यक्रम व छायाचित्र", Component: RouterLink004 },
    { to: "/links", index: "05", label: "महत्वपूर्ण लिंक — संस्थान व भारत सरकार के पोर्टल", Component: RouterLink001 },
    { to: "/contact", index: "06", label: "संपर्क सूत्र एवं हेल्पलाइन — कार्यालय, ईमेल व दूरभाष", Component: RouterLink002 },
  ];

  const externalPortals = [
    { href: "https://www.iiti.ac.in/", index: "01", label: "भारतीय प्रौद्योगिकी संस्थान इंदौर (मुख्य पोर्टल • iiti.ac.in)", Component: Link001 },
    { href: "https://www.mha.gov.in/", index: "02", label: "गृह मंत्रालय, भारत सरकार (mha.gov.in)", Component: Link002 },
    { href: "https://rajbhasha.gov.in/", index: "03", label: "राजभाषा विभाग, गृह मंत्रालय (rajbhasha.gov.in)", Component: Link003 },
    { href: "https://www.india.gov.in/", index: "04", label: "भारत सरकार का राष्ट्रीय पोर्टल (india.gov.in)", Component: Link004 },
    { href: "mailto:hindicell@iiti.ac.in", index: "05", label: "राजभाषा प्रकोष्ठ आधिकारिक ई-मेल (hindicell@iiti.ac.in)", Component: Link005 },
  ];

  return (
    <section className="py-16 sm:py-20">
      {/* Editorial Section Header */}
      <div className="text-center mb-10 max-w-3xl mx-auto">
        <span className="text-xs sm:text-sm uppercase tracking-widest text-[#801818] font-bold">
          त्वरित नेविगेशन एवं अनुभाग
        </span>
        <h2 className="font-heading-main text-3xl sm:text-4xl md:text-5xl font-bold text-[#1c1917] mt-2 text-center w-full">
          महत्वपूर्ण लिंक एवं अनुभाग निर्देशिका
        </h2>
        <p className="font-heading-sub text-base sm:text-lg md:text-xl text-stone-600 mt-2 font-medium text-center w-full">
          विशिष्ट एनिमेटेड लिंक प्रभाव द्वारा सभी अनुभागों एवं पोर्टलों तक त्वरित पहुँच
        </p>

        {/* Tab switchers */}
        <div className="mt-8 inline-flex items-center gap-2 p-1.5 rounded-full bg-stone-200/60 border border-stone-300">
          <button
            onClick={() => setActiveTab("routes")}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm sm:text-base font-bold transition-all cursor-pointer leading-normal inline-flex items-center justify-center",
              activeTab === "routes"
                ? "bg-[#801818] text-white shadow-sm"
                : "text-stone-700 hover:text-stone-900"
            )}
          >
            वेबसाइट अनुभाग
          </button>
          <button
            onClick={() => setActiveTab("portals")}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm sm:text-base font-bold transition-all cursor-pointer leading-normal inline-flex items-center justify-center",
              activeTab === "portals"
                ? "bg-[#801818] text-white shadow-sm"
                : "text-stone-700 hover:text-stone-900"
            )}
          >
            राष्ट्रीय व संस्थान पोर्टल
          </button>
        </div>
      </div>

      {/* Signature Skiper40 Centered-Block, Left-Aligned Flush Typography */}
      <div className="max-w-2xl mx-auto flex flex-col items-start gap-5 sm:gap-6 py-8 px-4 sm:px-6">
        {activeTab === "routes" ? (
          <>
            {internalRoutes.map((r, idx) => {
              const LinkComp = r.Component;
              return (
                <div key={idx} className="flex items-center gap-3.5 sm:gap-4 w-full">
                  <span className="font-mono text-xs sm:text-sm text-stone-400 font-bold shrink-0">
                    {r.index}.
                  </span>
                  <LinkComp
                    to={r.to}
                    className="font-heading-sub text-lg sm:text-xl md:text-2xl font-bold tracking-normal text-left"
                  >
                    {r.label}
                  </LinkComp>
                </div>
              );
            })}
          </>
        ) : (
          <>
            {externalPortals.map((p, idx) => {
              const LinkComp = p.Component;
              return (
                <div key={idx} className="flex items-center gap-3.5 sm:gap-4 w-full">
                  <span className="font-mono text-xs sm:text-sm text-[#801818] font-bold shrink-0">
                    {p.index}.
                  </span>
                  <LinkComp
                    href={p.href}
                    className="font-heading-sub text-lg sm:text-xl md:text-2xl font-bold tracking-normal text-left"
                  >
                    {p.label}
                  </LinkComp>
                </div>
              );
            })}
          </>
        )}
      </div>
    </section>
  );
};
