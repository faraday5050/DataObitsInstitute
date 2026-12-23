import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3, CheckCircle2, ChevronDown, ArrowRight,
  BookOpen, Database, Code2, Award, Users, Clock,
  Compass, Layers, Sparkles, GraduationCap, ShieldCheck
} from "lucide-react";
import PublicNavbar, { PublicFooter } from "./PublicNavbar";

const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -50px 0px" }
    );
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/* ===================== BASIC DATA ANALYTICS DATA ===================== */
const BASIC_MODULES = [
  {
    num: "Module 1",
    title: "Introduction to Data Analytics",
    summary: "Establish an understanding of data analytics and the responsibilities of a data analyst.",
    lessons: [
      "Understanding Data and Information",
      "Introduction to Data Analytics",
      "Types of Data Analytics: Descriptive, Diagnostic, Predictive and Prescriptive",
      "Applications of Data Analytics Across Industries",
      "The Role and Responsibilities of a Data Analyst",
      "Understanding Business Problems",
      "Developing Analytical Questions and Hypotheses",
      "The Data Analytics Lifecycle",
    ],
    assessment: "Given a business scenario, identify the problem, formulate analytical questions, and outline an appropriate analytical approach.",
  },
  {
    num: "Module 2",
    title: "Computer and Data Fundamentals",
    summary: "Establish the computer and data-handling knowledge required to work with analytical tools.",
    lessons: [
      "Introduction to Computer Systems",
      "Operating Systems and Software Applications",
      "File and Folder Management",
      "Understanding Data Formats and File Types",
      "Structured and Unstructured Data",
      "Qualitative and Quantitative Data",
      "Data Types and Measurement Scales",
      "Introduction to Data Sources and Data Collection",
    ],
    assessment: "Inspect a collection of data files, classify their contents, and identify suitable data sources for a business investigation.",
  },
  {
    num: "Module 3",
    title: "Spreadsheet Analytics with Microsoft Excel",
    summary: "Develop the ability to organize, manipulate, and analyse datasets using Excel.",
    lessons: [
      "Introduction to Microsoft Excel",
      "Workbooks, Worksheets, Rows and Columns",
      "Data Entry and Cell References",
      "Formatting and Organizing Data",
      "Sorting and Filtering",
      "Introduction to Excel Formulas",
      "Mathematical and Statistical Functions",
      "Logical Functions",
      "Text and Date Functions",
      "Lookup Functions",
      "Conditional Formatting and Data Validation",
      "PivotTables and PivotCharts",
      "Basic Data Visualization",
      "Creating Analytical Reports and Dashboards",
    ],
    assessment: "Analyse a sales or operational dataset using Excel and produce a dashboard with meaningful performance indicators.",
  },
  {
    num: "Module 4",
    title: "Data Cleaning and Preparation",
    summary: "Develop the ability to identify and resolve data-quality issues before analysis.",
    lessons: [
      "Introduction to Data Quality",
      "Understanding Raw and Untidy Data",
      "Inspecting and Profiling Datasets",
      "Identifying Missing Values",
      "Identifying and Handling Duplicate Records",
      "Correcting Inconsistent Data",
      "Handling Incorrect Data Types",
      "Standardizing Data Formats",
      "Data Transformation and Categorization",
      "Combining and Integrating Datasets",
      "Data Validation and Quality Checks",
      "Preparing Analysis-Ready Datasets",
    ],
    assessment: "Clean a raw business dataset, document the problems identified, and submit a validated dataset.",
  },
  {
    num: "Module 5",
    title: "Database Fundamentals and SQL",
    summary: "Introduce relational databases and teach learners to retrieve and analyse data using SQL.",
    lessons: [
      "Introduction to Databases",
      "Understanding Relational Databases",
      "Tables, Records and Fields",
      "Primary Keys and Foreign Keys",
      "Introduction to SQL",
      "SELECT and FROM Statements",
      "Filtering with WHERE",
      "Sorting with ORDER BY",
      "DISTINCT, LIMIT and Aliases",
      "Logical and Comparison Operators",
      "Aggregate Functions",
      "GROUP BY and HAVING",
      "Introduction to JOINs",
      "Basic Analytical Queries",
    ],
    assessment: "Query a relational business database and answer questions concerning sales, customers, or transactions.",
  },
  {
    num: "Module 6",
    title: "Statistical Foundations for Data Analytics",
    summary: "Introduce the statistical principles needed to summarize, understand, and interpret data.",
    lessons: [
      "Introduction to Statistics",
      "Population and Sample",
      "Variables and Measurement Scales",
      "Frequency Distributions",
      "Measures of Central Tendency",
      "Measures of Dispersion",
      "Quartiles and Percentiles",
      "Understanding Data Distributions",
      "Introduction to Probability",
      "Basic Probability Applications",
      "Introduction to Correlation",
      "Interpreting Statistical Results",
    ],
    assessment: "Perform descriptive statistical analysis on a dataset and explain the meaning of the results.",
  },
  {
    num: "Module 7",
    title: "Exploratory Data Analysis",
    summary: "Develop the ability to investigate datasets, discover patterns, and identify potential explanations for observed outcomes.",
    lessons: [
      "Introduction to Exploratory Data Analysis",
      "Understanding Dataset Structure",
      "Univariate Analysis",
      "Bivariate Analysis",
      "Comparing Groups and Categories",
      "Identifying Trends and Patterns",
      "Identifying Outliers and Anomalies",
      "Analysing Relationships Between Variables",
      "Basic Business Performance Analysis",
      "Interpreting and Documenting Findings",
    ],
    assessment: "Investigate a dataset and identify meaningful patterns, trends, and potential areas requiring further investigation.",
  },
  {
    num: "Module 8",
    title: "Introduction to Business Intelligence and Power BI",
    summary: "Develop the ability to transform datasets into meaningful visual reports and dashboards.",
    lessons: [
      "Introduction to Business Intelligence",
      "Understanding Reports and Dashboards",
      "Introduction to Power BI",
      "Importing and Connecting Data",
      "Introduction to Power Query",
      "Basic Data Transformation",
      "Introduction to Data Modelling",
      "Understanding Relationships",
      "Introduction to DAX Measures",
      "Creating Charts and Visualizations",
      "Creating Interactive Reports",
      "Designing Business Dashboards",
    ],
    assessment: "Build a Power BI dashboard that communicates important organizational performance indicators.",
  },
  {
    num: "Module 9",
    title: "Data Interpretation, Reporting and Communication",
    summary: "Develop the ability to communicate analytical results to technical and non-technical audiences.",
    lessons: [
      "Understanding Analytical Findings",
      "Observations, Interpretations and Conclusions",
      "Principles of Effective Data Visualization",
      "Introduction to Data Storytelling",
      "Structuring Analytical Reports",
      "Writing Executive Summaries",
      "Communicating Findings to Stakeholders",
      "Developing Evidence-Based Recommendations",
      "Presenting Analytical Results",
    ],
    assessment: "Prepare a short analytical report and present findings and recommendations based on a business dataset.",
  },
  {
    num: "Module 10",
    title: "Professional Practice, Ethics and Data Governance",
    summary: "Introduce the responsibilities and standards expected of someone working with organizational data.",
    lessons: [
      "Professional Responsibilities of a Data Analyst",
      "Data Privacy and Confidentiality",
      "Data Protection and Security Fundamentals",
      "Ethical Use of Data",
      "Data Accuracy and Integrity",
      "Documentation and Record Keeping",
      "Understanding Analytical Limitations",
      "Working with Stakeholders",
      "Introduction to Analytical Project Management",
    ],
    assessment: "Evaluate a workplace data scenario and identify ethical, privacy, quality, and professional considerations.",
  },
];

/* ===================== ADVANCED DATA ANALYTICS DATA ===================== */
const ADVANCED_MODULES = [
  {
    num: "Module 1",
    title: "Advanced SQL and Database Analytics",
    summary: "Retrieve, combine, and analyse data efficiently from relational databases using advanced SQL techniques.",
    lessons: [
      "Advanced Relational Database Concepts",
      "Complex JOIN Operations",
      "Subqueries and Nested Queries",
      "Common Table Expressions (CTEs)",
      "CASE Statements and Conditional Logic",
      "Window Functions",
      "Advanced Aggregations and Grouping",
      "Date and Time-Based SQL Analysis",
      "Query Optimization Fundamentals",
      "Developing Advanced Business Queries",
    ],
    assessment: "Use a relational business database to answer complex analytical questions. Submit SQL queries, explain the logic behind them, and present the business findings.",
  },
  {
    num: "Module 2",
    title: "Python Programming for Data Analytics",
    summary: "Build the programming foundations needed to work with analytical datasets and Python's data ecosystem.",
    lessons: [
      "Introduction to Python for Data Analytics",
      "Variables and Data Types",
      "Operators and Expressions",
      "Conditional Statements",
      "Loops and Iteration",
      "Functions and Reusable Code",
      "Lists, Tuples, Dictionaries and Sets",
      "Modules, Packages and Libraries",
      "Error Handling and Debugging",
      "Working with Jupyter Notebook",
    ],
    assessment: "Complete Python exercises and develop a small script that reads structured data, performs basic operations, and produces clearly explained outputs.",
  },
  {
    num: "Module 3",
    title: "Data Analysis and Manipulation with Python",
    summary: "Use Python's core data libraries to inspect, clean, transform, combine, and summarize analytical datasets.",
    lessons: [
      "Introduction to NumPy",
      "Arrays and Numerical Operations",
      "Introduction to Pandas",
      "Series and DataFrames",
      "Data Selection, Filtering and Sorting",
      "Grouping and Aggregation",
      "Merging, Joining and Concatenating Data",
      "Advanced Data Cleaning Techniques",
      "Handling Missing and Inconsistent Data",
      "Working with Dates and Time-Based Data",
      "Efficient Data Manipulation Workflows",
    ],
    assessment: "Use Python to prepare and analyse a raw multi-table dataset. Submit a reproducible notebook with documented cleaning decisions, transformations, and summary outputs.",
  },
  {
    num: "Module 4",
    title: "Advanced Statistics and Statistical Inference",
    summary: "Reason from samples, assess evidence, and interpret statistical results in context.",
    lessons: [
      "Review of Statistical Foundations",
      "Sampling Techniques and Sampling Distributions",
      "The Central Limit Theorem",
      "Probability Distributions",
      "Estimation and Confidence Intervals",
      "Introduction to Hypothesis Testing",
      "One-Sample and Two-Sample Tests",
      "Chi-Square Tests",
      "Analysis of Variance (ANOVA)",
      "Correlation and Association Analysis",
      "Regression for Statistical Relationship Analysis",
      "Regression Assumptions and Diagnostics",
      "Statistical Significance and Practical Significance",
    ],
    assessment: "Analyse a business question using suitable inferential methods. Explain the hypotheses, method selection, assumptions, results, uncertainty, and practical meaning of the findings.",
  },
  {
    num: "Module 5",
    title: "Advanced Exploratory and Diagnostic Analytics",
    summary: "Investigate complex datasets to understand patterns, compare performance, and examine possible explanations for observed outcomes.",
    lessons: [
      "Advanced Exploratory Data Analysis",
      "Multivariate Analysis",
      "Advanced Outlier Detection and Investigation",
      "Root-Cause Analysis Frameworks",
      "Customer Segmentation Analysis",
      "Cohort Analysis",
      "Funnel Analysis",
      "Variance and Performance Analysis",
      "Trend and Seasonality Analysis",
      "Diagnostic Analytics and Hypothesis Investigation",
    ],
    assessment: "Investigate a complex organizational performance issue using exploratory and diagnostic techniques. Present the evidence, competing explanations, and areas where further data may be needed.",
  },
  {
    num: "Module 6",
    title: "Advanced Data Visualization and Power BI",
    summary: "Build robust analytical data models and interactive reports that communicate organizational performance clearly.",
    lessons: [
      "Advanced Power Query Techniques",
      "Advanced Data Transformation",
      "Dimensional Data Modelling",
      "Star and Snowflake Schemas",
      "Advanced Data Relationships",
      "Review of DAX Fundamentals",
      "Advanced DAX Measures",
      "Understanding Filter Context and Row Context",
      "Time Intelligence in DAX",
      "Advanced Dashboard Design",
      "Power BI Performance Optimization",
      "Publishing, Sharing and Report Governance",
    ],
    assessment: "Design a Power BI solution using a multi-table dataset. Demonstrate a suitable data model, meaningful DAX measures, interactive report pages, and a clear explanation of the insights.",
  },
  {
    num: "Module 7",
    title: "Advanced Data Visualization and Analysis with Python",
    summary: "Use Python visualization libraries to explore complex relationships and communicate analytical evidence effectively.",
    lessons: [
      "Advanced Principles of Data Visualization",
      "Introduction to Matplotlib",
      "Advanced Matplotlib Techniques",
      "Introduction to Seaborn",
      "Visualizing Distributions and Relationships",
      "Multivariate Data Visualization",
      "Time-Series Visualization",
      "Comparative and Statistical Visualization",
      "Visual Design for Analytical Communication",
      "Developing Visual Analytical Reports",
    ],
    assessment: "Develop Python visualizations for a business dataset. Select appropriate chart types, explain the design choices, and produce a concise visual report supported by evidence.",
  },
  {
    num: "Module 8",
    title: "Business, Financial and Industry Analytics",
    summary: "Apply analytical thinking to business performance and understand how metrics, decisions, and operating conditions differ across industries.",
    lessons: [
      "Advanced Business Performance Analysis",
      "Key Performance Indicators and Performance Frameworks",
      "Financial and Profitability Analysis",
      "Revenue, Cost and Margin Analysis",
      "Customer Behaviour and Retention Analysis",
      "Marketing and Campaign Performance Analysis",
      "Sales and Commercial Analytics",
      "Operational and Supply Chain Analytics",
      "Analytics in Banking and Financial Services",
      "Analytics in Telecommunications and Retail",
      "Analytics in Healthcare and Education",
      "Industry Case Studies and Applied Analysis",
    ],
    assessment: "Choose an industry case study and evaluate a business performance problem. Define relevant metrics, analyse the evidence, and explain how the industry context affects interpretation and recommendations.",
  },
  {
    num: "Module 9",
    title: "Advanced Analytical Communication and Decision Support",
    summary: "Translate complex analysis into clear, credible communication that helps stakeholders understand evidence and make decisions.",
    lessons: [
      "Advanced Data Storytelling",
      "Communicating Complex Analytical Results",
      "Executive Reporting and Briefing",
      "Stakeholder Analysis and Requirements",
      "Evidence-Based Decision-Making",
      "Developing and Prioritizing Recommendations",
      "Communicating Uncertainty and Limitations",
      "Presenting Analytical Projects",
      "Evaluating the Impact of Analytical Work",
    ],
    assessment: "Prepare an executive-ready analytical report and presentation for a defined stakeholder audience. Recommendations must be traceable to findings, with limitations and expected implications clearly stated.",
  },
  {
    num: "Module 10",
    title: "Professional Analytics Practice and Advanced Project Management",
    summary: "Apply professional standards to the planning, execution, documentation, and delivery of complex analytical work.",
    lessons: [
      "Managing Complex Analytical Projects",
      "Project Scope, Objectives and Deliverables",
      "Data Governance and Quality Management",
      "Reproducible Analytical Workflows",
      "Documentation and Version Control",
      "Data Security and Responsible Data Practice",
      "Collaboration and Stakeholder Management",
      "Evaluating Analytical Methods and Assumptions",
      "Professional Presentation of Analytical Outcomes",
    ],
    assessment: "Develop a project plan and supporting documentation for an analytical assignment. Identify scope, deliverables, data-quality controls, governance considerations, risks, and communication responsibilities.",
  },
];

const ModuleAccordion = ({
  modules,
  accent,
}: {
  modules: typeof BASIC_MODULES;
  accent: "blue" | "cyan";
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const accentBorder = accent === "blue" ? "border-brand-blue/40" : "border-cyan-500/40";
  const accentBg = accent === "blue" ? "bg-brand-blue" : "bg-cyan-600";
  const accentText = accent === "blue" ? "text-brand-blue" : "text-cyan-600";
  const accentSoft = accent === "blue" ? "bg-blue-50" : "bg-cyan-50";

  return (
    <div className="space-y-3">
      {modules.map((mod, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={mod.num}
            className={`rounded-2xl border transition-all overflow-hidden ${
              isOpen ? `${accentBorder} bg-white shadow-md` : "border-brand-border bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-9 h-9 rounded-xl ${accentBg} text-white flex items-center justify-center text-xs font-black shrink-0`}
                >
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className={`text-[11px] font-bold uppercase tracking-wider ${accentText}`}>
                    {mod.num}
                  </p>
                  <h3 className="text-sm md:text-base font-bold text-brand-navy leading-snug">
                    {mod.title}
                  </h3>
                </div>
              </div>
              <ChevronDown
                size={18}
                className={`shrink-0 transition-transform duration-300 ${
                  isOpen ? `rotate-180 ${accentText}` : "text-brand-muted"
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 border-t border-brand-border/60 pt-4">
                <p className="text-xs md:text-sm text-brand-muted mb-4 leading-relaxed">
                  {mod.summary}
                </p>
                <div className={`${accentSoft} rounded-xl p-4 mb-4`}>
                  <p className={`text-[11px] font-bold uppercase tracking-wider ${accentText} mb-2`}>
                    Lessons Include ({mod.lessons.length})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {mod.lessons.map((lesson, lIdx) => (
                      <div key={lIdx} className="flex items-start gap-2 text-xs text-brand-navy">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${accentBg} shrink-0`} />
                        <span className="leading-snug">{lesson}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                    Module Assessment
                  </p>
                  <p className="text-xs text-emerald-900 leading-relaxed">{mod.assessment}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default function DataAnalyticsProgrammesPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FD] font-sans overflow-x-hidden">
      <PublicNavbar variant="dark" />

      {/* ================= HERO ================= */}
      <section className="relative bg-[#071735] pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-[32rem] h-[32rem] bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-cyan-400/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-5">
                  <BarChart3 size={14} /> Data Analytics Programmes
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] mb-5">
                  Develop Analytical Competence. Build Practical Skills.{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-brand-blue">
                    Solve Meaningful Problems.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-brand-pale text-base md:text-xl leading-relaxed mb-6 max-w-2xl">
                  Two independent programmes—Basic Data Analytics and Advanced Data Analytics. Each has its own curriculum, learning outcomes, module assessments, final capstone project, and certificate.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#basic"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm md:text-base shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 transition-all"
                  >
                    Basic Data Analytics
                  </a>
                  <a
                    href="#advanced"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500/20 border border-cyan-300/40 text-cyan-200 font-bold text-sm md:text-base hover:bg-cyan-500/30 transition-all"
                  >
                    Advanced Data Analytics
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
                  alt="Data analytics dashboards, SQL, Python and Power BI"
                  className="w-full h-[300px] md:h-[380px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/40 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-1">
                    Excel • SQL • Python • Power BI • Statistics • Capstone
                  </p>
                  <p className="text-white font-bold text-base md:text-lg">
                    Tools are instruments. Analytical thinking is the capability.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= BASIC DATA ANALYTICS ================= */}
      <section id="basic" className="relative py-16 md:py-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#071735] via-[#0B1B3A] to-[#12294F] p-7 md:p-10 text-white mb-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-blue/25 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                    Programme 1 • Beginner-Friendly
                  </span>
                  <h2 className="font-display text-3xl md:text-5xl font-bold mb-3 text-white">
                    Basic Data Analytics
                  </h2>
                  <p className="text-brand-pale text-sm md:text-base leading-relaxed max-w-3xl">
                    Designed to develop the foundational technical, analytical, and professional competencies required to collect, organize, clean, analyse, interpret, and communicate data for everyday business and organizational decision-making.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-xs font-bold">
                    10 Modules
                  </span>
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-xs font-bold">
                    Excel • SQL • Power BI
                  </span>
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-xs font-bold">
                    Capstone + Certificate
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            <Reveal className="lg:col-span-7">
              <div className="rounded-2xl bg-[#F7F9FD] border border-brand-border p-6 h-full">
                <h3 className="font-bold text-brand-navy text-lg mb-3 flex items-center gap-2">
                  <Users size={18} className="text-brand-blue" /> Who Is This Programme For?
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-brand-text">
                  {[
                    "Beginners with no previous data analytics experience.",
                    "University students seeking practical analytical skills.",
                    "Recent graduates developing professional capabilities.",
                    "Individuals exploring opportunities in data analytics.",
                    "Professionals using data to support decisions.",
                    "Anyone seeking a structured introduction to working with data.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-brand-blue shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#F7F9FD] border border-brand-border p-6 h-full">
                <h3 className="font-bold text-brand-navy text-lg mb-3 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-brand-blue" /> Entry Requirements
                </h3>
                <p className="text-xs md:text-sm text-brand-text leading-relaxed mb-3">
                  No previous data analytics or programming experience is required. Learners should be willing to study, practise, complete assessments, and apply their understanding to practical tasks.
                </p>
                <p className="text-xs text-brand-muted">
                  Access to a laptop or desktop computer and reliable internet is recommended for the practical learning activities.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Learning Outcomes */}
          <Reveal>
            <div className="rounded-2xl border border-brand-border bg-white p-6 md:p-8 mb-10">
              <h3 className="font-bold text-brand-navy text-lg md:text-xl mb-4 flex items-center gap-2">
                <GraduationCap size={20} className="text-brand-blue" /> Programme Learning Outcomes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {[
                  "Explain fundamental data concepts and the role of data analytics.",
                  "Identify different types of data and understand their characteristics.",
                  "Recognize business problems that can be investigated using data.",
                  "Develop relevant analytical questions and hypotheses.",
                  "Understand the data analytics lifecycle.",
                  "Organize, manipulate, and analyse datasets using Microsoft Excel.",
                  "Identify data-quality problems and prepare datasets for analysis.",
                  "Understand relational databases and retrieve information using SQL.",
                  "Apply foundational statistical concepts to summarize and interpret data.",
                  "Conduct exploratory data analysis to identify patterns, trends, and relationships.",
                  "Create meaningful reports and dashboards using Power BI.",
                  "Interpret analytical findings and communicate evidence-based recommendations.",
                  "Recognize professional, ethical, privacy, and data governance responsibilities.",
                  "Approach a practical data analytics problem through a structured analytical process.",
                ].map((out, i) => (
                  <div key={i} className="flex items-start gap-2.5 bg-[#F7F9FD] rounded-xl p-3">
                    <span className="w-6 h-6 rounded-lg bg-brand-blue text-white text-[11px] font-black flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-xs md:text-sm text-brand-navy leading-snug">{out}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Curriculum Accordion */}
          <Reveal>
            <div className="mb-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-navy mb-1">
                Basic Curriculum Structure
              </h3>
              <p className="text-sm text-brand-muted">
                10 modules arranged in a progressive learning sequence. Click any module to view lessons and assessment.
              </p>
            </div>
            <ModuleAccordion modules={BASIC_MODULES} accent="blue" />
          </Reveal>

          {/* Capstone */}
          <Reveal delay={100}>
            <div className="mt-8 rounded-2xl border border-brand-blue/30 bg-blue-50/50 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={18} className="text-brand-blue" />
                <h3 className="font-bold text-brand-navy text-lg">Basic Data Analytics Capstone</h3>
              </div>
              <p className="text-xs md:text-sm text-brand-text leading-relaxed mb-4">
                After completing all modules and their assessments, learners undertake a practical project based on a realistic business problem—defining the problem, formulating questions, cleaning data, performing analysis, developing visualizations, and presenting evidence-based recommendations.
              </p>
              <span className="inline-flex items-center gap-1.5 bg-brand-blue text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                <Award size={14} /> Certificate awarded: Basic Data Analytics Certificate
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= ADVANCED DATA ANALYTICS ================= */}
      <section id="advanced" className="relative py-16 md:py-24 bg-[#F7F9FD] border-t border-brand-border scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#071735] via-[#0B1B3A] to-[#12294F] p-7 md:p-10 text-white mb-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                    Programme 2 • Prior Fundamentals Required
                  </span>
                  <h2 className="font-display text-3xl md:text-5xl font-bold mb-3 text-white">
                    Advanced Data Analytics
                  </h2>
                  <p className="text-brand-pale text-sm md:text-base leading-relaxed max-w-3xl">
                    For learners who already understand the fundamentals of data analytics and are ready to handle more complex datasets, analytical questions, and organizational decision-support tasks—with deeper SQL, Python, statistical inference, and diagnostic analysis.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-xs font-bold">
                    10 Modules
                  </span>
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-xs font-bold">
                    Advanced SQL • Python • Power BI
                  </span>
                  <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-xs font-bold">
                    Capstone + Certificate
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            <Reveal className="lg:col-span-6">
              <div className="rounded-2xl bg-white border border-brand-border p-6 h-full">
                <h3 className="font-bold text-brand-navy text-lg mb-3 flex items-center gap-2">
                  <Users size={18} className="text-cyan-600" /> Who Is This Programme For?
                </h3>
                <ul className="space-y-2 text-sm text-brand-text">
                  {[
                    "Learners who already understand foundational data analytics.",
                    "Individuals with working knowledge of spreadsheets and basic SQL.",
                    "Professionals with experience working with data.",
                    "Learners who understand descriptive statistics, data cleaning, exploratory analysis, and reporting.",
                    "Individuals seeking to strengthen their ability to investigate complex analytical problems.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-cyan-600 shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="rounded-2xl bg-white border border-brand-border p-6 h-full">
                <h3 className="font-bold text-brand-navy text-lg mb-3 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-cyan-600" /> Entry Requirements
                </h3>
                <p className="text-xs md:text-sm text-brand-text leading-relaxed mb-3">
                  Assumes prior foundational knowledge: spreadsheets and basic data analysis, basic SQL and relational databases, descriptive statistics, data cleaning and preparation, exploratory data analysis, reporting and data visualization, and basic interpretation of business findings.
                </p>
                <p className="text-xs text-brand-muted">
                  A baseline competency assessment may be used to identify knowledge gaps before learners begin. Laptop/desktop and reliable internet required.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Outcomes */}
          <Reveal>
            <div className="rounded-2xl border border-brand-border bg-white p-6 md:p-8 mb-10">
              <h3 className="font-bold text-brand-navy text-lg md:text-xl mb-4 flex items-center gap-2">
                <GraduationCap size={20} className="text-cyan-600" /> Programme Learning Outcomes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {[
                  "Translate complex and less-defined business problems into focused analytical questions.",
                  "Retrieve, combine, and manipulate data using advanced SQL techniques.",
                  "Use Python libraries to prepare, transform, and analyse datasets.",
                  "Apply appropriate statistical methods and interpret inferential results responsibly.",
                  "Conduct advanced exploratory and diagnostic analysis to investigate patterns and possible causes.",
                  "Develop structured data models, analytical measures, and effective interactive dashboards.",
                  "Analyse business performance across financial, customer, commercial, and operational contexts.",
                  "Communicate complex findings clearly to technical and non-technical stakeholders.",
                  "Document analytical work, explain limitations, and make evidence-based recommendations.",
                  "Independently plan and deliver an end-to-end advanced analytics project.",
                ].map((out, i) => (
                  <div key={i} className="flex items-start gap-2.5 bg-[#F7F9FD] rounded-xl p-3">
                    <span className="w-6 h-6 rounded-lg bg-cyan-600 text-white text-[11px] font-black flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-xs md:text-sm text-brand-navy leading-snug">{out}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Curriculum Accordion */}
          <Reveal>
            <div className="mb-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-navy mb-1">
                Advanced Curriculum Structure
              </h3>
              <p className="text-sm text-brand-muted">
                10 modules arranged in a progressive learning sequence. Click any module to view lessons and applied assessment.
              </p>
            </div>
            <ModuleAccordion modules={ADVANCED_MODULES} accent="cyan" />
          </Reveal>

          {/* Capstone */}
          <Reveal delay={100}>
            <div className="mt-8 rounded-2xl border border-cyan-500/30 bg-cyan-50/60 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={18} className="text-cyan-700" />
                <h3 className="font-bold text-brand-navy text-lg">Advanced Data Analytics Capstone</h3>
              </div>
              <p className="text-xs md:text-sm text-brand-text leading-relaxed mb-4">
                An integrated project demonstrating independent investigation of a complex, less-defined organizational problem—combining SQL, Python, statistical techniques, diagnostic analysis, visualizations, and an executive-level report and defence.
              </p>
              <span className="inline-flex items-center gap-1.5 bg-cyan-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                <Award size={14} /> Certificate awarded: Advanced Data Analytics Certificate
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= ANALYTICAL PROCESS (7 STEPS) ================= */}
      <section className="relative py-16 md:py-24 bg-[#071735] overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-300/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">
                <Compass size={13} /> The Data Obits Analytical Process
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
                Analytical competence before tool proficiency.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {[
              "Understand the Problem",
              "Formulate Analytical Questions",
              "Identify Required Information",
              "Select Methods & Tools",
              "Analyse & Interpret",
              "Communicate Findings",
              "Demonstrate Competence",
            ].map((step, i) => (
              <Reveal key={step} delay={i * 60}>
                <div className="h-full rounded-2xl bg-white/[0.05] border border-white/10 p-4 text-center hover:bg-white/[0.09] hover:border-cyan-400/40 transition-all">
                  <span className="w-8 h-8 mx-auto rounded-full bg-cyan-400/20 border border-cyan-300/40 text-cyan-300 text-xs font-black flex items-center justify-center mb-2">
                    {i + 1}
                  </span>
                  <p className="text-white font-bold text-xs leading-snug">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPARISON + SCOPE ================= */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-2">
                Which Programme Should You Choose?
              </h2>
              <p className="text-brand-muted text-sm md:text-base">
                Both are independent programmes with separate curricula and certificates.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-brand-border shadow-card">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#071735] text-white text-xs md:text-sm">
                    <th className="p-4 font-bold">Aspect</th>
                    <th className="p-4 font-bold text-blue-300">Basic Data Analytics</th>
                    <th className="p-4 font-bold text-cyan-300">Advanced Data Analytics</th>
                  </tr>
                </thead>
                <tbody className="text-xs md:text-sm text-brand-text divide-y divide-brand-border bg-white">
                  {[
                    ["Designed for", "Beginners", "Learners with prior analytics knowledge"],
                    ["Focus", "Establishes foundational concepts", "Develops deeper analytical capabilities"],
                    ["Core Tools", "Excel, SQL and Power BI", "Advanced SQL, Python and Power BI"],
                    ["Statistics", "Introduces statistical foundations", "Explores statistical inference & advanced methods"],
                    ["EDA", "Develops foundational exploratory analysis", "Develops advanced exploratory & diagnostic analysis"],
                    ["Problem Solving", "Builds introductory problem-solving capabilities", "Strengthens independent investigation of complex problems"],
                    ["Certificate", "Basic Data Analytics Certificate", "Advanced Data Analytics Certificate"],
                  ].map(([aspect, basic, adv], i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F7F9FD]"} >
                      <td className="p-4 font-bold text-brand-navy">{aspect}</td>
                      <td className="p-4">{basic}</td>
                      <td className="p-4">{adv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-6 rounded-2xl bg-[#F7F9FD] border border-brand-border p-5 text-xs md:text-sm text-brand-muted leading-relaxed">
              <strong className="text-brand-navy">Important:</strong> Completing Basic Data Analytics is not automatically a formal prerequisite for Advanced Data Analytics, provided the learner meets the Advanced Programme's stated entry expectations and demonstrates the required foundational competence.
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <h3 className="font-bold text-amber-900 text-sm md:text-base mb-1.5">
                Programme Scope & Learning Boundaries
              </h3>
              <p className="text-xs md:text-sm text-amber-900/90 leading-relaxed">
                The Advanced Data Analytics Programme focuses on advanced analytical practice, statistical inference, exploratory and diagnostic analytics, business analysis, and professional analytical delivery. It does not include predictive modelling or machine-learning development—those subjects are reserved for the separate Data Science learning pathway.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative bg-[#071735] py-16 md:py-24 px-4 md:px-8 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Begin Your Data Analytics Journey
          </h2>
          <p className="text-brand-pale text-sm md:text-base leading-relaxed mb-8">
            Understand. Investigate. Analyse. Solve. Explore the programme that aligns with your existing knowledge and learning objectives.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue text-white font-bold text-sm md:text-base shadow-[0_0_25px_rgba(48,72,245,0.5)] hover:bg-blue-600 hover:scale-105 transition-all"
            >
              Create an Account <ArrowRight size={18} />
            </Link>
            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-bold text-sm md:text-base hover:bg-white/15 transition-all"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
