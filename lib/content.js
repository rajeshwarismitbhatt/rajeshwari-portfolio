export const site = {
  name: "Rajeshwari Ranjeet Dhavale",
  firstName: "Rajeshwari",
  monogram: "RD",
  role: "SAP Datasphere Analyst",
  company: "Capgemini",
  location: "Mumbai, India",
  email: "rajeshwaridhawale3@gmail.com",
  phone: "+91-9552517006",
  phoneHref: "+919552517006",
  linkedin: "https://linkedin.com/in/rajeshwari-dhavale-a50a9b192",
  resume: "/Rajeshwari-Dhavale-SAP-Datasphere-Analyst-Resume.pdf",
  headline: "Building Intelligent Data Experiences with SAP Datasphere.",
  intro:
    "I'm Rajeshwari Ranjeet Dhavale, an SAP Datasphere Analyst with nearly two years of experience at Capgemini. I design governed cloud data models, integrate enterprise sources, and turn complex requirements into reliable, analytics-ready data.",
  availability: "Mumbai, India · Currently at Capgemini",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    id: "datasphere",
    label: "SAP Datasphere",
    icon: "Layers",
    tagline: "Model, integrate and govern enterprise data",
    description:
      "Hands-on across the Datasphere data builder — from space design and ingestion to semantic modeling and secure, downstream-ready views.",
    skills: [
      "Spaces",
      "Space Management",
      "Data Builder",
      "Data Flows",
      "Replication Flows",
      "Task Chains",
      "Fact & Dimension Models",
      "SQL Views",
      "Graphical Views",
      "Transformation Views",
      "Delta Capture",
      "Data Access Controls",
    ],
  },
  {
    id: "bdc",
    label: "SAP Business Data Cloud",
    icon: "Boxes",
    tagline: "Foundational knowledge",
    description:
      "Foundational understanding of SAP Business Data Cloud — how governed data products are organised and how they connect with SAP Datasphere.",
    note: "Foundational",
    skills: ["Data Products", "Datasphere Integration"],
  },
  {
    id: "data",
    label: "Data & Integration",
    icon: "Database",
    tagline: "Build data people can trust",
    description:
      "The data engineering fundamentals behind the models: querying, shaping, loading and validating data across cloud systems.",
    skills: [
      "SQL",
      "ETL / ELT",
      "Data Modeling",
      "Data Architecture",
      "Data Warehousing",
      "Cloud Integration",
      "Incremental Loading",
      "Validation & Reconciliation",
    ],
  },
  {
    id: "delivery",
    label: "Engineering & Delivery",
    icon: "Workflow",
    tagline: "Ship with clarity and confidence",
    description:
      "A delivery mindset shaped by Agile teams, stakeholder collaboration and the discipline of testing and documenting what gets built.",
    skills: [
      "SDLC",
      "Agile / Scrum",
      "Requirements Gathering",
      "UAT",
      "Troubleshooting",
      "Performance Optimization",
      "Documentation",
      "Cross-functional Collaboration",
    ],
  },
];

export const experience = {
  company: "Capgemini",
  role: "SAP Datasphere Analyst",
  period: "December 2024 — Present",
  location: "Mumbai, India",
  summary:
    "Designing and building cloud data solutions in SAP Datasphere across the full delivery lifecycle — from requirement workshops to UAT and onboarding documentation.",
  responsibilities: [
    "Designed end-to-end SAP Datasphere data models using Spaces and the Data Layer.",
    "Configured Replication Flows to bring source data into SAP Datasphere.",
    "Built graphical views for validation, monitoring, troubleshooting and visualization.",
    "Automated scheduled loads with Data Flows and Task Chains.",
    "Collaborated with functional consultants and stakeholders to translate requirements into data models.",
    "Supported UAT and authored onboarding documentation for delivered solutions.",
  ],
  lifecycle: [
    "Requirements",
    "Model design",
    "Build",
    "Validate",
    "UAT",
    "Document",
  ],
};

export const projects = [
  {
    id: "salesforce-datasphere",
    number: "01",
    title: "Salesforce Data Integration into SAP Datasphere",
    client: "Coca-Cola Europe Pacific Partners (CCEP)",
    kind: "Client project case study",
    icon: "DatabaseZap",
    accent: "cyan",
    summary:
      "A governed integration path for Salesforce data using incremental SQL delta views, transformation logic and downstream validation.",
    challenge:
      "Salesforce source data needed to land in SAP Datasphere reliably, including incremental changes, before being shaped and validated for consistent downstream consumption.",
    solution:
      "The solution replicated Salesforce data into SAP Datasphere, isolated incremental change records through SQL delta views, and prepared the data with graphical and transformation views. Validation checks and downstream consistency checks were built alongside the data flow.",
    tech: [
      "SAP Datasphere",
      "Salesforce",
      "SQL",
      "Delta Capture",
      "Graphical Views",
      "Transformation Views",
      "Data Validation",
    ],
    outcomes: [
      "Incremental Salesforce changes handled through SQL delta views.",
      "Graphical and transformation views prepared validated data for downstream use.",
      "Downstream consistency checks built into the delivery.",
    ],
    architecture: [
      {
        label: "Salesforce",
        meta: "Source system",
        icon: "Cloud",
        description:
          "Salesforce is the originating system for the source data brought into the Datasphere landscape.",
      },
      {
        label: "SAP Datasphere",
        meta: "Ingestion",
        icon: "Layers",
        description:
          "Salesforce data is replicated into SAP Datasphere and organised within the data layer for further processing.",
      },
      {
        label: "SQL Delta Views",
        meta: "Incremental change capture",
        icon: "Code2",
        description:
          "SQL delta views isolate new and changed records, enabling incremental processing rather than full reloads.",
      },
      {
        label: "Graphical / Transformation Views",
        meta: "Transform & validate",
        icon: "Workflow",
        description:
          "Graphical and transformation views shape and validate the data before it is exposed downstream.",
      },
      {
        label: "Downstream Consumers",
        meta: "Analytics-ready data",
        icon: "BarChart3",
        description:
          "Validated data is consumed downstream, with consistency checks used to confirm the flow behaves as expected.",
      },
    ],
  },
  {
    id: "sales-finance-platform",
    number: "02",
    title: "Real-Time Sales & Finance Data Platform",
    client: "SAP Datasphere",
    kind: "Platform case study",
    icon: "Gauge",
    accent: "violet",
    metric: { value: "< 1 hr", label: "data availability latency" },
    summary:
      "Fact and dimension modeling, replication flows and governed analytic models — taking sales and finance data from one-day latency to under an hour.",
    challenge:
      "Sales and finance reporting depended on data that was only refreshed daily, creating a one-day gap between business activity and the reporting available to teams.",
    solution:
      "Replication Flows brought source data into SAP Datasphere, where fact and dimension models established a consistent analytical foundation. Governed analytic models exposed that data to reporting consumers with the latency reduced from one day to under an hour.",
    tech: [
      "SAP Datasphere",
      "Replication Flows",
      "Fact & Dimension Modeling",
      "Analytic Models",
      "Data Layer",
      "Real-time Reporting",
    ],
    outcomes: [
      "Reduced data availability latency from one day to under an hour.",
      "Fact and dimension models established for consistent sales and finance analysis.",
      "Governed analytic models exposed to reporting consumers.",
    ],
    architecture: [
      {
        label: "Sales & Finance Sources",
        meta: "Source systems",
        icon: "Database",
        description:
          "Operational sales and finance source systems provide the data required for reporting.",
      },
      {
        label: "Replication Flows",
        meta: "Continuous ingestion",
        icon: "RefreshCw",
        description:
          "Replication Flows move source data into SAP Datasphere to keep it current for analytical use.",
      },
      {
        label: "Data Layer",
        meta: "Prepared data",
        icon: "Layers",
        description:
          "The Datasphere data layer organises and prepares data before it is modeled for analysis.",
      },
      {
        label: "Fact & Dimension Models",
        meta: "Analytical foundation",
        icon: "Boxes",
        description:
          "Facts and dimensions model measurable business activity and the context around it.",
      },
      {
        label: "Governed Analytic Models",
        meta: "Semantic layer",
        icon: "ShieldCheck",
        description:
          "Analytic models provide a governed, reusable semantic layer for reporting consumers.",
      },
      {
        label: "Sales & Finance Reporting",
        meta: "Business insight",
        icon: "Gauge",
        description:
          "Reporting teams use the refreshed models to analyse sales and finance performance with under-one-hour latency.",
      },
    ],
  },
  {
    id: "s4hana-sac",
    number: "03",
    title: "SAP S/4HANA to SAP Analytics Cloud Reporting",
    client: "SAP Datasphere",
    kind: "Reporting case study",
    icon: "BarChart3",
    accent: "blue",
    summary:
      "Governed S/4HANA reporting through SAP Datasphere, with preparation views, analytic models, a live SAC connection and reconciled dashboards.",
    challenge:
      "Business reporting needed governed, near-live insight from SAP S/4HANA, without rebuilding reporting logic separately in every story.",
    solution:
      "Initial and delta replication brought S/4HANA data into SAP Datasphere. Graphical and SQL views prepared the data layer, fact and dimension models shaped it, and analytic models were consumed by SAP Analytics Cloud through a live connection. Interactive stories and dashboards were reconciled and validated through UAT.",
    tech: [
      "SAP S/4HANA",
      "SAP Datasphere",
      "SQL & Graphical Views",
      "Analytic Models",
      "SAP Analytics Cloud",
      "Live Connection",
      "Reconciliation & UAT",
    ],
    outcomes: [
      "Governed live connection from SAP Analytics Cloud to Datasphere analytic models.",
      "Reconciliation and UAT completed across reporting outputs.",
      "Interactive stories and dashboards delivered on a shared semantic layer.",
    ],
    architecture: [
      {
        label: "SAP S/4HANA",
        meta: "ERP source",
        icon: "Boxes",
        description:
          "SAP S/4HANA is the source for the financial and operational data used in reporting.",
      },
      {
        label: "SAP Datasphere",
        meta: "Initial & delta replication",
        icon: "Layers",
        description:
          "Initial and delta replication brings S/4HANA data into Datasphere and keeps it current.",
      },
      {
        label: "Data Layer Views",
        meta: "Graphical & SQL views",
        icon: "Code2",
        description:
          "Graphical and SQL views prepare and harmonise the data layer before semantic modeling.",
      },
      {
        label: "Fact & Dimension Models",
        meta: "Business semantics",
        icon: "Boxes",
        description:
          "Fact and dimension models give the data a consistent business structure.",
      },
      {
        label: "Analytic Models",
        meta: "Governed access",
        icon: "ShieldCheck",
        description:
          "Analytic models define the governed data set consumed by SAC.",
      },
      {
        label: "SAP Analytics Cloud",
        meta: "Live connection",
        icon: "BarChart3",
        description:
          "SAC connects live to the analytic models and powers interactive stories and dashboards.",
      },
    ],
  },
  {
    id: "legacy-modernization",
    number: "04",
    title: "Enterprise Reporting Modernization",
    client: "Legacy Migration to SAP Datasphere",
    kind: "Migration case study",
    icon: "History",
    accent: "indigo",
    metric: { value: "100%", label: "pre-cutover reconciliation · as reported" },
    summary:
      "A structured migration of legacy reporting models and queries into SAP Datasphere — preserving business logic, securing access and reconciling before cutover.",
    challenge:
      "Legacy reporting models and queries needed a modern Datasphere foundation without losing the business logic, KPIs and trust that existing reports depended on.",
    solution:
      "A migration roadmap guided the rebuild of legacy reporting models and queries as Datasphere views. Business logic and KPIs were preserved, Spaces and data access controls were applied, and reconciliation was completed before cutover. Task Chains automated the reporting cycle.",
    tech: [
      "SAP Datasphere",
      "Legacy Reporting",
      "Spaces",
      "Data Access Controls",
      "SQL Views",
      "Task Chains",
      "Reconciliation",
    ],
    outcomes: [
      "100% reconciliation achieved before cutover, as reported.",
      "Legacy reporting logic and KPIs preserved in Datasphere views.",
      "Monthly reporting cycle streamlined with automated Task Chains.",
    ],
    architecture: [
      {
        label: "Legacy Reporting",
        meta: "Current state",
        icon: "History",
        description:
          "Existing reporting models and queries define the logic, KPIs and outputs that must be preserved.",
      },
      {
        label: "Migration Roadmap",
        meta: "Plan & prioritise",
        icon: "Map",
        description:
          "A migration roadmap sequences the rebuild, validation and cutover work.",
      },
      {
        label: "Datasphere Views",
        meta: "Rebuild logic",
        icon: "Layers",
        description:
          "Legacy reporting models and queries are rebuilt as Datasphere views with the original business logic intact.",
      },
      {
        label: "Spaces & Access Controls",
        meta: "Govern & secure",
        icon: "ShieldCheck",
        description:
          "Spaces organise the data and data access controls restrict it appropriately for consumers.",
      },
      {
        label: "Reconciliation",
        meta: "Validate before cutover",
        icon: "CheckCircle2",
        description:
          "Outputs are reconciled against the legacy reporting to confirm business logic and KPIs are preserved.",
      },
      {
        label: "Task Chains",
        meta: "Automate the cycle",
        icon: "Workflow",
        description:
          "Task Chains automate the recurring reporting cycle, reducing manual orchestration.",
      },
      {
        label: "Modern Reporting",
        meta: "Streamlined delivery",
        icon: "BarChart3",
        description:
          "Teams report from the modernised Datasphere models through a streamlined monthly cycle.",
      },
    ],
  },
];

const shortLabels = {
  Salesforce: "Salesforce",
  "SAP Datasphere": "Datasphere",
  "SQL Delta Views": "SQL Delta",
  "Graphical / Transformation Views": "Views",
  "Downstream Consumers": "Consumers",
  "Sales & Finance Sources": "Sources",
  "Replication Flows": "Replication",
  "Data Layer": "Data Layer",
  "Fact & Dimension Models": "Models",
  "Governed Analytic Models": "Analytic Models",
  "Sales & Finance Reporting": "Reporting",
  "SAP S/4HANA": "S/4HANA",
  "Data Layer Views": "Data Layer",
  "Analytic Models": "Analytic Models",
  "SAP Analytics Cloud": "SAC",
  "Legacy Reporting": "Legacy",
  "Migration Roadmap": "Roadmap",
  "Datasphere Views": "Views",
  "Spaces & Access Controls": "Spaces",
  Reconciliation: "Recon",
  "Task Chains": "Task Chains",
  "Modern Reporting": "Reporting",
};

projects.forEach((project) => {
  project.architecture.forEach((node) => {
    node.short = shortLabels[node.label] ?? node.label;
  });
});

export const education = {
  degree: "BE Computer Engineering",
  institution: "Sinhgad Institute of Technology",
  location: "Lonavala, India",
  period: "2021 — 2024",
  cgpa: "7.9 / 10",
};

export const certifications = [
  {
    name: "Anthropic Claude AI Associate",
    issuer: "Anthropic",
  },
  {
    name: "Anthropic Claude AI Developer",
    issuer: "Anthropic",
  },
];

export const principles = [
  {
    title: "Model for clarity",
    description:
      "Spaces, layers and semantic models that are understandable long after delivery.",
    icon: "Layers",
  },
  {
    title: "Validate before handoff",
    description:
      "Reconciliation and UAT built into the work — not added at the end.",
    icon: "CheckCircle2",
  },
  {
    title: "Document for continuity",
    description:
      "Onboarding documentation that helps the next person own the solution confidently.",
    icon: "FileText",
  },
];

