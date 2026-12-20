// All content comes from Usama_Resume.pdf. Edit this file to change the site.

export const profile = {
  name: "Engr. Usama",
  role: "Data Analyst & Power BI Developer",
  city: "Islamabad, Pakistan",
  bio: "Regulatory reporting, Power BI dashboards and data pipelines for banks, retailers and fuel businesses.",
  email: "usama.aijaz2016@gmail.com",
  phone: "+92 311 2232369",
  linkedin: "https://www.linkedin.com/in/engr-usama-aijaz-",
  fiverr: "https://www.fiverr.com/usamaaijaz",
  site: "https://portfoliousama.vercel.app",
  microsoft:
    "https://learn.microsoft.com/en-us/users/usama-2680/transcript/dw00aqwmqwj8qkv",
  resume: "/Usama_Resume.pdf",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Record", href: "#record" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Stat = {
  count: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export const statText = (s: Stat) => `${s.prefix ?? ""}${s.count}${s.suffix ?? ""}`;

export const heroStats: Stat[] = [
  { count: 100, suffix: "+", label: "Banking clients supported with regulatory reporting" },
  { count: 20, suffix: "%", label: "Approximate business growth contributed to through dashboards" },
  { prefix: "L", count: 2, label: "Fiverr seller since December 2023" },
];

export const workStats: Stat[] = [
  { count: 5, label: "Reporting frameworks" },
  { count: 3, label: "Industries served" },
  { count: 5, label: "Roles since 2023" },
];

export type Project = {
  title: string;
  org: string;
  period: string;
  points: string[];
  tech: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Regulatory reporting for 100+ banks",
    org: "Kaizen Reporting, London UK (remote)",
    period: "May 2025 to August 2026",
    points: [
      "Supported reporting across EMIR, ESMA, CSA, CFTC and SEC frameworks for more than 100 banking clients.",
      "Built and maintained Lavastorm workflows that transform complex financial datasets.",
      "Ran ingestion, validation, accuracy testing and reconciliation across multiple sources.",
      "Traced trade drops and triggering events to their root cause and explained the reasoning.",
    ],
    tech: ["Lavastorm", "AWS", "Data reconciliation", "Root cause analysis"],
    links: [{ label: "LinkedIn", href: profile.linkedin }],
  },
  {
    title: "Power BI dashboards for retail and fuel",
    org: "Siccotel, Karachi",
    period: "June 2024 to May 2025",
    points: [
      "Built interactive Power BI dashboards from QuickBooks exports and raw CSV and Excel files.",
      "Cleaned, transformed and modelled data for US grocery, fuel station and petroleum clients.",
      "Surfaced trends in operational performance that the clients could act on.",
      "Contributed to approximately 20% business growth through analytical reporting.",
    ],
    tech: ["Power BI", "QuickBooks", "Excel", "Data modelling"],
  },
  {
    title: "International client delivery",
    org: "Fiverr, Level 2 seller",
    period: "December 2023 to present",
    points: [
      "Delivered digital content, automation, branding and creative projects for clients abroad.",
      "Owned each project end to end, from requirements and communication to revisions and deadlines.",
      "Ran several projects at once in a remote setup without dropping service quality.",
    ],
    tech: ["Automation", "Branding", "Digital content"],
    links: [{ label: "Fiverr profile", href: profile.fiverr }],
  },
  {
    title: "WordPress site for a marketing agency",
    org: "Creative MediaLink, remote",
    period: "June 2023 to November 2023",
    points: [
      "Designed and developed the agency website to raise brand visibility and online presence.",
      "Applied SEO practices and tuned site structure and content for search performance.",
      "Improved the user experience with responsive HTML and CSS.",
      "Monitored performance and kept the site running smoothly.",
    ],
    tech: ["WordPress", "HTML", "CSS", "SEO"],
  },
];

export const stack: string[] = [
  "Power BI",
  "DAX",
  "Power Query",
  "Microsoft Fabric",
  "IBM Cognos Analytics",
  "Excel",
  "SQL",
  "Python",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Plotly",
  "AWS",
  "Amazon S3",
  "AWS Glue",
  "State Machines",
  "Lavastorm",
  "MySQL",
  "SAP",
  "SAP ERP",
  "SAP Analytics Cloud",
  "Dynamics 365",
  "QuickBooks",
  "QuickBooks POS",
  "WordPress",
  "HTML",
  "CSS",
];

export type RecordEntry = {
  date: string;
  kind: "Role" | "Certification" | "Education" | "Hackathon" | "In progress";
  title: string;
  org: string;
  note?: string;
};

export const record: RecordEntry[] = [
  {
    date: "Now",
    kind: "In progress",
    title: "Microsoft Power BI Data Analyst (PL-300)",
    org: "Microsoft",
    note: "Exam preparation.",
  },
  {
    date: "Dec 2023 to present",
    kind: "Role",
    title: "Freelance, Level 2 Seller",
    org: "Fiverr, remote",
    note: "End to end delivery for international clients.",
  },
  {
    date: "Dec 2026",
    kind: "Certification",
    title: "IBM Data Analyst Professional",
    org: "IBM, Coursera",
  },
  {
    date: "Nov 2026",
    kind: "Certification",
    title: "Fabric Analytics Engineer Associate (DP-600)",
    org: "Microsoft",
  },
  {
    date: "Oct 2026",
    kind: "Certification",
    title: "SAP Analytics Cloud",
    org: "SAP Learning",
  },
  {
    date: "May 2025 to Aug 2026",
    kind: "Role",
    title: "Data Analyst (Contractor)",
    org: "Kaizen Reporting, London UK",
    note: "Regulatory reporting for 100+ banking clients.",
  },
  {
    date: "May 2025",
    kind: "Certification",
    title: "Certified Engineer",
    org: "Pakistan Engineering Council",
  },
  {
    date: "Jun 2024 to May 2025",
    kind: "Role",
    title: "Data Analyst",
    org: "Siccotel, Karachi",
    note: "Power BI dashboards for US retail and fuel clients.",
  },
  {
    date: "Jul 2024",
    kind: "Certification",
    title: "Final Year Design Project Certification",
    org: "Pakistan Engineering Council",
  },
  {
    date: "Mar 2020 to Jun 2024",
    kind: "Education",
    title: "Bachelor of Software Engineering",
    org: "Bahria University",
  },
  {
    date: "May 2024",
    kind: "Certification",
    title: "Leveraging AI with Power BI",
    org: "Crystal Systems EU",
  },
  {
    date: "Apr 2024",
    kind: "Hackathon",
    title: "Code in the Dark, participant",
    org: "Bahria University Developers Society",
  },
  {
    date: "Jun to Nov 2023",
    kind: "Role",
    title: "WordPress Developer",
    org: "Creative MediaLink, remote",
    note: "Website design, SEO and performance upkeep.",
  },
  {
    date: "Aug to Sep 2023",
    kind: "Role",
    title: "Software Quality Assurance Intern",
    org: "Zindigi (App in Snap), Islamabad",
    note: "Manual and automated testing for web and mobile apps.",
  },
];

export const aboutParagraphs = [
  "I am a Microsoft Certified Fabric Analytics Engineer, an IBM Data Analyst Professional and a PEC Certified Software Engineer based in Islamabad. I turn complex, messy datasets into reporting that people can trust, across business intelligence, regulatory reporting, data transformation and automation.",
  "Most of my work has been for international clients in financial services, retail and petroleum. I like the unglamorous steps that make a report reliable, such as ingestion, reconciliation and validation, and I am preparing for the PL-300 Power BI Data Analyst exam.",
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Business intelligence",
    items: [
      "Power BI",
      "DAX",
      "Power Query",
      "IBM Cognos Analytics",
      "Microsoft Fabric",
      "Excel",
      "Advanced Excel",
      "Dashboard development",
      "Data visualization",
    ],
  },
  {
    title: "Data analytics",
    items: [
      "SQL",
      "RDBMS",
      "Python",
      "Exploratory data analysis",
      "Statistical analysis",
      "Data modelling",
      "Data wrangling",
      "Data validation",
      "Data reconciliation",
      "Data transformation",
      "Data quality",
      "ETL",
    ],
  },
  {
    title: "Engineering and cloud",
    items: ["Microsoft Fabric", "AWS", "Amazon S3", "AWS Glue", "State Machines", "Data ingestion", "Workflow automation"],
  },
  {
    title: "Enterprise systems",
    items: ["MySQL", "SAP", "SAP ERP", "Dynamics 365", "QuickBooks", "QuickBooks POS"],
  },
  {
    title: "Programming and libraries",
    items: ["Python", "Pandas", "NumPy", "Matplotlib", "Plotly"],
  },
  {
    title: "Working with people",
    items: [
      "Requirement gathering",
      "Stakeholder communication",
      "Project management",
      "Agile",
      "Client management",
      "Root cause analysis",
    ],
  },
];

export const principles = [
  {
    title: "Validate before you ship",
    body: "Every figure is checked against its source before it reaches a dashboard or a regulator.",
  },
  {
    title: "Find the root cause",
    body: "A dropped trade or a broken report deserves an explanation, not a quick patch.",
  },
  {
    title: "Make data readable",
    body: "A dashboard should answer the business question at a glance, then let you dig deeper.",
  },
  {
    title: "Keep clients in the loop",
    body: "Clear requirements up front and honest updates along the way mean no surprises at delivery.",
  },
];
