export const services = [
  {
    id: "programmatic",
    title: "Programmatic Advertising",
    subtitle: "Demand & Yield",
    description:
      "Advanced programmatic strategy, demand integrations, yield optimization, and campaign execution designed to maximize media performance and scalable revenue growth.",
    icon: "BarChart3",
    color: "cyan",
    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "#22d3ee",
    features: [
      "Demand partner integration & management",
      "Header bidding strategy & Prebid setup",
      "Real-time yield optimization",
      "Campaign trafficking & QA",
      "Revenue reporting & analytics",
      "Ad stack audit & migration support",
    ],
    idealFor: "Publishers, Ad Networks, SSPs",
  },
  {
    id: "monetisation",
    title: "Web & App Monetisation",
    subtitle: "Ad Revenue Ops",
    description:
      "End-to-end monetisation support including GAM setup, header bidding, Prebid strategy, demand optimization, and ad revenue operations.",
    icon: "TrendingUp",
    color: "emerald",
    gradient: "from-emerald-500/20 to-cyan-500/20",
    accentColor: "#10b981",
    features: [
      "Google Ad Manager (GAM) setup & management",
      "Header bidding implementation",
      "Ad layout & placement strategy",
      "Viewability & CTR optimization",
      "Demand waterfall management",
      "Monthly performance reporting",
    ],
    idealFor: "App Developers, Digital Publishers, Startups",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    subtitle: "Vulnerability Management",
    description:
      "Operational vulnerability management support covering scanning, prioritisation, remediation coordination, reporting, and exposure reduction.",
    icon: "ShieldCheck",
    color: "red",
    gradient: "from-red-500/20 to-orange-500/20",
    accentColor: "#f87171",
    features: [
      "Vulnerability scanning & assessment",
      "Risk prioritisation frameworks",
      "Remediation coordination & tracking",
      "Security posture reporting",
      "Compliance gap analysis",
      "Ongoing exposure monitoring",
    ],
    idealFor: "Enterprises, Financial Services, Tech Firms",
  },
  {
    id: "traditional-advertising",
    title: "Traditional Advertising",
    subtitle: "Cross-channel Media",
    description:
      "Strategic advertising solutions across established media channels to increase visibility, recall, and market reach for brands.",
    icon: "MonitorPlay",
    color: "purple",
    gradient: "from-purple-500/20 to-pink-500/20",
    accentColor: "#a78bfa",
    features: [
      "TV & radio campaign planning",
      "Print media strategy",
      "Outdoor & billboard planning",
      "Media buying & negotiation",
      "Cross-channel campaign management",
      "Brand recall measurement",
    ],
    idealFor: "Consumer Brands, Retail, B2C Companies",
  },
  {
    id: "dooh",
    title: "DOOH & OOH",
    subtitle: "Out-of-Home Media",
    description:
      "Integrated out-of-home and digital out-of-home campaign planning that extends brand presence beyond digital platforms.",
    icon: "Globe",
    color: "blue",
    gradient: "from-blue-500/20 to-indigo-500/20",
    accentColor: "#60a5fa",
    features: [
      "DOOH screen network planning",
      "Programmatic OOH buying",
      "Location & audience targeting",
      "Creative adaptation for formats",
      "Campaign measurement & attribution",
      "Hybrid digital-physical strategies",
    ],
    idealFor: "Retail Chains, Events, City-wide Campaigns",
  },
  {
    id: "game-development",
    title: "Game Development",
    subtitle: "Interactive Products",
    description:
      "Interactive game development built for engagement, retention, monetisation opportunities, and digital product expansion.",
    icon: "Gamepad2",
    color: "yellow",
    gradient: "from-yellow-500/20 to-orange-500/20",
    accentColor: "#fbbf24",
    features: [
      "Casual & mid-core game design",
      "In-game advertising integration",
      "Reward & retention loop design",
      "Monetisation model consulting",
      "Cross-platform development",
      "Performance analytics integration",
    ],
    idealFor: "Game Studios, Publishers, Brand Activations",
  },
];

export const stats = [
  { value: "40%+", label: "Revenue Growth Delivered" },
  { value: "0%", label: "Client Churn Rate" },
  { value: "Global", label: "Market Perspective" },
  { value: "360°", label: "Media + Security Expertise" },
];

export const caseStudies = [
  {
    id: "publisher-revenue",
    title: "Publisher Revenue Optimisation",
    subtitle: "Web Monetisation Strategy",
    tag: "Monetisation",
    tagClass: "tag-monetisation",
    result:
      "Improved revenue performance through monetisation strategy, ad setup refinement, and performance-led execution.",
    impact: "~22% uplift in eCPM within 60 days",
    challenge:
      "A digital publisher was struggling with stagnant ad revenue despite strong traffic. The existing ad stack was under-optimised with poor demand coverage and suboptimal header bidding configuration.",
    solution:
      "Adsec Media conducted a full ad stack audit, restructured the demand waterfall, implemented Prebid with additional SSP partners, and refined floor pricing strategies.",
    outcomes: [
      "22% increase in effective CPM",
      "35% improvement in fill rate",
      "Reduced ad latency by 18%",
      "Activated 4 new premium demand partners",
    ],
    sector: "Digital Publishing",
    duration: "60 days",
    accentColor: "#22d3ee",
    gradient: "from-cyan-500/10 to-blue-500/5",
  },
  {
    id: "ad-ops-demand",
    title: "Ad Operations & Demand Strategy",
    subtitle: "AdTech Infrastructure",
    tag: "AdTech",
    tagClass: "tag-adtech",
    result:
      "Supported better fill, improved ad efficiency, and stronger demand alignment across digital inventory.",
    impact: "35%+ improvement in fill rate",
    challenge:
      "An adtech platform needed to consolidate fragmented demand sources and improve operational efficiency across a complex multi-publisher inventory.",
    solution:
      "Comprehensive demand strategy redesign, unified trafficking workflows, and automated reporting dashboards were implemented to streamline operations.",
    outcomes: [
      "35% improvement in overall fill rate",
      "Unified reporting across 12+ demand partners",
      "Reduced discrepancy by 40%",
      "Streamlined campaign QA processes",
    ],
    sector: "AdTech",
    duration: "90 days",
    accentColor: "#60a5fa",
    gradient: "from-blue-500/10 to-indigo-500/5",
  },
  {
    id: "security-exposure",
    title: "Security Exposure Reduction",
    subtitle: "Enterprise Cybersecurity",
    tag: "Cybersecurity",
    tagClass: "tag-cybersecurity",
    result:
      "Helped strengthen security posture through vulnerability assessment workflows, prioritisation, and remediation coordination.",
    impact: "Critical exposure reduced by 70%",
    challenge:
      "A technology firm had accumulated significant technical debt in their security practices, with untracked vulnerabilities and no structured remediation process.",
    solution:
      "End-to-end vulnerability management programme established — covering discovery, risk scoring, remediation tracking, and executive reporting.",
    outcomes: [
      "70% reduction in critical vulnerabilities",
      "Structured remediation SLA framework",
      "Monthly executive security reports",
      "Compliance gap closure for ISO alignment",
    ],
    sector: "Technology",
    duration: "120 days",
    accentColor: "#f87171",
    gradient: "from-red-500/10 to-orange-500/5",
  },
];

export const EJS_SERVICE_ID = "service_iiyhyr3";
export const EJS_TEMPLATE_ID = "template_4ab7oua";
export const EJS_PUBLIC_KEY = "4XLcPFeTGuh_QUMuq";

export async function sendViaEmailJS(params: {
  from_name: string;
  from_email: string;
  company: string;
  service: string;
  message: string;
}) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EJS_SERVICE_ID,
      template_id: EJS_TEMPLATE_ID,
      user_id: EJS_PUBLIC_KEY,
      template_params: {
        ...params,
        to_email: "anandabhijeet2001@gmail.com",
      },
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "EmailJS request failed");
  }
}
