import { Link, useParams, Navigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, Clock, BookOpen, Sparkles, ArrowRight,
  CheckCircle2, List, ChevronDown, GraduationCap, Quote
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
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

type Section = {
  id: string;
  number: string;
  title: string;
  body: React.ReactNode;
  subSections?: { id: string; title: string; body: React.ReactNode }[];
};

/* ===================== ARTICLE 1: GROWING IMPORTANCE OF DATA ===================== */
const DATA_ARTICLE: {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  readTime: string;
  heroImg: string;
  heroAlt: string;
  keyCallout: string;
  sections: Section[];
  footerQuote: string;
} = {
  slug: "growing-importance-of-data",
  category: "Data Fundamentals",
  title: "The Growing Importance of Data in the Modern World",
  subtitle:
    "Understanding how data shapes our decisions, transforms industries, influences economies, and drives the development of modern society.",
  readTime: "18 min read",
  heroImg: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400",
  heroAlt: "Data analytics dashboards and modern society",
  keyCallout:
    "Data is valuable when it creates understanding. The true value of data does not lie in volume or software sophistication—it lies in what people can understand, learn, and accomplish through its responsible use.",
  sections: [
    {
      id: "introduction",
      number: "1",
      title: "Introduction: A World Increasingly Driven by Data",
      body: (
        <>
          <p>
            The modern world is experiencing a significant transformation in how information is generated, collected, interpreted, and used. Almost every aspect of contemporary life produces information that can be examined to understand situations, identify patterns, measure performance, and make better decisions.
          </p>
          <p>
            When people make purchases, use mobile applications, access financial services, communicate online, attend educational institutions, visit hospitals, or interact with government services, information is generated. Businesses record sales, governments collect population statistics, hospitals maintain patient records, financial institutions monitor transactions, and educational institutions track learning outcomes.
          </p>
          <p>
            Data is no longer simply a technical resource used by specialists. It has become an important part of modern economic activity, institutional management, scientific development, public administration, and everyday decision-making.
          </p>
          <p>
            The growing importance of data is connected to a fundamental reality: <strong>making informed decisions requires understanding the information available about the situation being considered.</strong> However, collecting information alone does not create value. Data becomes useful when it is properly organised, examined, interpreted, and translated into meaningful knowledge that can guide action.
          </p>
        </>
      ),
    },
    {
      id: "data-information-knowledge",
      number: "2",
      title: "Understanding Data and Its Relationship with Information and Knowledge",
      body: (
        <>
          <p>
            To appreciate the importance of data, it is necessary to understand what it represents. Data refers to recorded observations, measurements, facts, or values. It may consist of numbers, words, dates, images, transactions, measurements, or other recorded observations.
          </p>
          <p>
            For example, a supermarket may record daily sales: Monday ₦450,000, Tuesday ₦520,000, Wednesday ₦390,000, Thursday ₦610,000, Friday ₦700,000. On their own, they tell us how much was sold on particular days. However, examining them together can reveal patterns—sales increased towards the end of the week—and prompt further investigation into customer behaviour, promotions, or payday periods.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 not-prose">
            {[
              { label: "Data", desc: "The recorded observations and values." },
              { label: "Information", desc: "Data organised and interpreted to provide meaning." },
              { label: "Knowledge", desc: "Understanding from information, experience, context, and reasoning that guides decisions." },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-brand-pale border border-brand-border p-4">
                <p className="text-sm font-black text-brand-blue mb-1">{item.label}</p>
                <p className="text-xs text-brand-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p>
            The distinction matters because the modern world does not simply need more data. It needs people and institutions capable of turning available information into useful understanding.
          </p>
        </>
      ),
    },
    {
      id: "why-data-important",
      number: "3",
      title: "Why Data Has Become So Important",
      body: (
        <p>
          Several developments have contributed to the increasing importance of data in modern society: the growth of digital activities, increasing complexity of decision-making, the need for efficiency and accountability, and advances in computing and analytical technologies.
        </p>
      ),
      subSections: [
        {
          id: "growth-digital",
          title: "3.1 The Growth of Digital Activities",
          body: (
            <p>
              The expansion of internet access, smartphones, digital platforms, electronic payments, online services, and connected devices has significantly increased the amount of information generated. A customer purchasing online generates records about the product, value, date, payment method, delivery preference, and interaction. Examined collectively, these records help organisations understand preferences, evaluate demand, improve services, and identify operational problems.
            </p>
          ),
        },
        {
          id: "complexity",
          title: "3.2 Increasing Complexity of Decision-Making",
          body: (
            <p>
              Modern organisations operate in environments influenced by competition, changing preferences, economic uncertainty, technological developments, and regulatory requirements. A business deciding whether to introduce a new product needs evidence on demand, costs, market conditions, competitors, and expected revenue. A government evaluating a health programme needs information about population needs, resources, coverage, and outcomes. Data helps decision-makers examine these conditions more systematically.
            </p>
          ),
        },
        {
          id: "efficiency",
          title: "3.3 The Need for Efficiency and Accountability",
          body: (
            <p>
              Organisations increasingly need to understand whether resources are used effectively. Data helps measure productivity, identify waste, monitor performance, evaluate outcomes, and determine where improvements are necessary—supporting accountability with documented evidence rather than assumptions or personal opinions.
            </p>
          ),
        },
        {
          id: "computing",
          title: "3.4 Advances in Computing and Analytical Technologies",
          body: (
            <p>
              Modern computing systems make it possible to store, process, and analyse large quantities of information more efficiently. Databases, cloud computing, artificial intelligence, statistical software, and analytical platforms have expanded the ways in which data can be used—making sophisticated analytical capabilities increasingly accessible to businesses, researchers, governments, and individuals.
            </p>
          ),
        },
      ],
    },
    {
      id: "everyday-life",
      number: "4",
      title: "How Data Connects to Everyday Human Life",
      body: (
        <p>
          Data is not something that exists only in research institutions or corporate offices. It influences decisions and services that people encounter every day.
        </p>
      ),
      subSections: [
        {
          id: "finance",
          title: "4.1 Personal Financial Decisions",
          body: (
            <p>
              People make financial decisions involving income, expenditure, savings, borrowing, investments, and household responsibilities. Keeping records provides information about financial behaviour—helping individuals understand where money goes, identify unnecessary expenses, monitor commitments, and plan future spending. Financial institutions also use data to assess transactions, monitor risks, understand customer behaviour, and improve services.
            </p>
          ),
        },
        {
          id: "healthcare",
          title: "4.2 Healthcare and Personal Well-being",
          body: (
            <p>
              Medical professionals use patient histories, laboratory results, diagnostic information, treatment records, and population health statistics to understand conditions and support decisions. At a wider level, health authorities use information about disease patterns, healthcare access, population characteristics, and resources to plan interventions and allocate resources.
            </p>
          ),
        },
        {
          id: "education",
          title: "4.3 Education and Learning",
          body: (
            <p>
              Educational institutions generate information about enrolment, attendance, academic performance, course completion, and learning outcomes. Teachers use assessment results to understand which topics require further explanation; administrators examine enrolment patterns and completion rates when planning improvements; learners use performance records to identify strengths and areas requiring effort.
            </p>
          ),
        },
        {
          id: "transport",
          title: "4.4 Transportation and Movement",
          body: (
            <p>
              Transportation systems generate information about traffic conditions, passenger demand, travel times, road usage, and vehicle movements. This information supports traffic management, public transportation planning, route optimisation, and infrastructure development—helping authorities identify persistent congestion and determine where improvements are necessary.
            </p>
          ),
        },
        {
          id: "agriculture",
          title: "4.5 Agriculture and Food Production",
          body: (
            <p>
              Farmers and agricultural organisations can use information about rainfall, soil conditions, temperature, crop performance, market prices, and seasonal patterns to support decisions about planting, irrigation, fertiliser application, harvesting, storage, and distribution. At a national level, agricultural data helps governments monitor food availability and plan policies relating to food security.
            </p>
          ),
        },
      ],
    },
    {
      id: "business",
      number: "5",
      title: "The Role of Data in Business and Organisational Performance",
      body: (
        <p>
          Businesses operate through activities that produce measurable results—sales, purchases, expenses, production, inventory, customer interactions, marketing campaigns, and employee performance. Data provides a way to examine these activities systematically.
        </p>
      ),
      subSections: [
        {
          id: "customers",
          title: "5.1 Understanding Customers",
          body: (
            <p>
              Customer data helps organisations identify purchasing patterns, preferences, satisfaction levels, and changing demand—supporting better products, improved services, and more relevant experiences. Customer information must be collected and used responsibly, with attention to privacy and consent.
            </p>
          ),
        },
        {
          id: "performance",
          title: "5.2 Measuring Business Performance",
          body: (
            <p>
              Revenue alone does not provide a complete picture. A business may experience increasing sales while profitability remains almost unchanged because operating expenses, delivery costs, production costs, or discounts increased. Examining revenue alongside expenses, margins, customer behaviour, and operational indicators gives a complete understanding—illustrating why data must be interpreted in context rather than as isolated figures.
            </p>
          ),
        },
        {
          id: "operations",
          title: "5.3 Improving Operational Efficiency",
          body: (
            <p>
              Manufacturers examine production volumes, equipment downtime, material usage, and defects. Logistics companies examine delivery times, fuel consumption, route performance, and costs. Retail organisations examine inventory levels, stock movement, and product demand. These insights help identify inefficiencies and improve operations.
            </p>
          ),
        },
        {
          id: "strategy",
          title: "5.4 Supporting Strategic Planning",
          body: (
            <p>
              Strategic decisions involve uncertainty and long-term consequences. Data provides evidence about market conditions, business performance, costs, risks, and opportunities. Although data cannot eliminate uncertainty, it helps decision-makers understand available evidence before committing resources.
            </p>
          ),
        },
      ],
    },
    {
      id: "economy",
      number: "6",
      title: "Data and the Modern Economy",
      body: (
        <p>
          The importance of data extends beyond individual organisations. It has become an important resource in the development and management of national and global economies.
        </p>
      ),
      subSections: [
        {
          id: "policy",
          title: "6.1 Economic Planning and Policy Development",
          body: (
            <>
              <p>
                Economic data includes GDP, inflation rates, employment and unemployment statistics, household income and expenditure, industrial production, agricultural output, trade and investment figures, and population and demographic information.
              </p>
              <p>
                These indicators help governments, researchers, businesses, and international institutions understand economic conditions. Economic decisions should not depend on individual statistics alone—different indicators need to be examined together and interpreted within context.
              </p>
            </>
          ),
        },
        {
          id: "investment",
          title: "6.2 Business Growth and Investment",
          body: (
            <p>
              Market size, customer demand, production costs, financial performance, industry trends, and economic conditions all influence investment decisions. Organisations that understand their operating environment are better positioned to identify opportunities, allocate resources, and respond to changing conditions.
            </p>
          ),
        },
        {
          id: "labour",
          title: "6.3 Employment and the Labour Market",
          body: (
            <p>
              Labour market data reveals which industries are expanding, which skills are increasingly required, where opportunities are emerging, and where skills shortages exist. Educational institutions use this to evaluate programme relevance; individuals use it when considering professional development and career decisions.
            </p>
          ),
        },
        {
          id: "financial",
          title: "6.4 Financial Services and Economic Stability",
          body: (
            <p>
              Banks, payment providers, insurance companies, and other financial institutions depend on data to manage transactions, assess risks, monitor activities, and improve services. Effective use of information contributes to more efficient financial services and better risk management—accompanied by strong governance and security practices.
            </p>
          ),
        },
        {
          id: "data-economy",
          title: "6.5 The Growth of the Data Economy",
          body: (
            <p>
              Businesses develop products and services using information, organisations purchase analytical capabilities, and industries increasingly rely on digital infrastructure. New professional opportunities have emerged around data management, analytics, engineering, governance, artificial intelligence, and information security. The economic value of data depends on its quality, relevance, accessibility, responsible use, and ability to support useful outcomes.
            </p>
          ),
        },
      ],
    },
    {
      id: "global",
      number: "7",
      title: "Data and Global Development",
      body: (
        <p>
          Many of the world's most significant issues require cooperation between countries, institutions, researchers, and international organisations—and data is central to understanding them.
        </p>
      ),
      subSections: [
        {
          id: "climate",
          title: "7.1 Climate Change and Environmental Protection",
          body: (
            <p>
              Climate researchers examine temperature records, rainfall patterns, atmospheric measurements, ocean conditions, and other environmental observations to understand climate changes and evaluate risks. Governments use environmental information to support disaster preparedness, agricultural planning, infrastructure development, and environmental protection.
            </p>
          ),
        },
        {
          id: "global-health",
          title: "7.2 Global Health",
          body: (
            <p>
              International health organisations and national authorities rely on health information to monitor disease patterns, evaluate interventions, and coordinate responses. Comparing information across regions helps identify differences in disease distribution, healthcare access, and health outcomes.
            </p>
          ),
        },
        {
          id: "trade",
          title: "7.3 International Trade and Supply Chains",
          body: (
            <p>
              Modern economies are connected through international supply chains. Information about production, shipping, inventory, demand, and international trade helps businesses and governments understand how these systems operate—and how disruptions affect costs, availability, employment, and prices across multiple countries.
            </p>
          ),
        },
        {
          id: "development",
          title: "7.4 Measuring Global Development",
          body: (
            <p>
              International organisations use indicators relating to education, poverty, health, employment, infrastructure, and economic performance to examine development across countries. Comparisons must account for differences in definitions, data collection methods, population characteristics, and reporting quality.
            </p>
          ),
        },
      ],
    },
    {
      id: "analytics",
      number: "8",
      title: "Data Analytics: Turning Data into Meaningful Insights",
      body: (
        <>
          <p>
            The growing availability of data creates an important question: how do we turn recorded information into useful understanding? This is where data analytics becomes important.
          </p>
          <p>
            Data analytics is the process of examining data to understand what it reveals, identify patterns, investigate questions, evaluate performance, and support decisions. It involves more than operating software or producing charts. It requires the ability to understand a problem, determine what information is relevant, examine evidence, interpret findings, and communicate conclusions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 not-prose">
            {[
              { title: "Descriptive Analytics", desc: "Examines what has happened. E.g. determining a company's monthly revenue." },
              { title: "Diagnostic Analytics", desc: "Investigates why something happened. E.g. examining why sales declined in a region." },
              { title: "Predictive Analytics", desc: "Uses historical information and models to estimate what may happen in the future." },
              { title: "Prescriptive Analytics", desc: "Examines possible actions and helps determine appropriate decisions under particular conditions." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-[#F7F9FD] border border-brand-border p-4">
                <p className="text-xs font-black uppercase tracking-wider text-brand-blue mb-1">{item.title}</p>
                <p className="text-xs text-brand-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p>
            The important point is that analytical work should begin with a meaningful question or problem, not simply with the availability of a software tool.
          </p>
        </>
      ),
    },
    {
      id: "analytical-thinking",
      number: "9",
      title: "The Growing Importance of Analytical Thinking",
      body: (
        <>
          <p>
            Access to data does not automatically produce good decisions. People can have access to large quantities of information and still misunderstand a situation, overlook important evidence, or draw incorrect conclusions.
          </p>
          <p>
            Analytical thinking involves examining situations systematically, breaking complex problems into understandable components, identifying relevant evidence, considering alternative explanations, and developing logical conclusions.
          </p>
          <p>
            Consider a business experiencing declining profits despite increasing revenue. A person who looks only at revenue may conclude that the business is performing well. An analytical approach would examine operating expenses, cost of production, discounts and promotions, delivery and distribution costs, product profitability, customer acquisition expenses, and changes in sales volume and product mix.
          </p>
          <p>
            This capability is useful far beyond professional data analysis—supporting better reasoning in personal finance, education, business management, public administration, research, and everyday life.
          </p>
        </>
      ),
    },
    {
      id: "challenges",
      number: "10",
      title: "Challenges Associated with the Growing Use of Data",
      body: (
        <p>
          Although data offers substantial opportunities, its increasing importance also creates challenges that individuals, organisations, and governments must address.
        </p>
      ),
      subSections: [
        {
          id: "quality",
          title: "10.1 Data Quality",
          body: (
            <p>
              Poor-quality data can produce misleading conclusions. Information may contain missing values, duplicate records, inaccurate measurements, inconsistent formats, or outdated observations. Decisions based on unreliable information can lead to wasted resources and incorrect actions, so organisations must establish processes for maintaining data quality.
            </p>
          ),
        },
        {
          id: "privacy",
          title: "10.2 Privacy and Confidentiality",
          body: (
            <p>
              Personal information includes names, financial records, health information, contact details, location information, and other private records. Organisations must respect applicable privacy laws, obtain appropriate consent, restrict unnecessary access, and protect personal information against misuse.
            </p>
          ),
        },
        {
          id: "security",
          title: "10.3 Data Security",
          body: (
            <p>
              Information systems may be exposed to unauthorised access, theft, accidental disclosure, or other security incidents. Protecting data requires technical safeguards, organisational policies, access controls, staff awareness, and responsible information management.
            </p>
          ),
        },
        {
          id: "bias",
          title: "10.4 Bias and Misinterpretation",
          body: (
            <p>
              Data may reflect existing inequalities, incomplete observations, or biased collection processes. Analysts must examine how information was collected, whose experiences are represented, and what limitations affect the conclusions.
            </p>
          ),
        },
        {
          id: "overload",
          title: "10.5 Information Overload",
          body: (
            <p>
              More information does not necessarily make decision-making easier. People may struggle to distinguish reliable evidence from irrelevant information, misleading statistics, or inaccurate claims—making the ability to evaluate sources and interpret evidence increasingly important.
            </p>
          ),
        },
        {
          id: "access",
          title: "10.6 Unequal Access to Data Infrastructure",
          body: (
            <p>
              Not all countries, communities, institutions, or individuals have equal access to reliable internet, computing infrastructure, digital skills, or analytical resources. Addressing these inequalities requires investment in digital infrastructure, education, accessibility, and institutional capacity.
            </p>
          ),
        },
      ],
    },
    {
      id: "future",
      number: "11",
      title: "The Future of Data in a Changing World",
      body: (
        <>
          <p>
            The importance of data will likely continue growing as digital systems, connected devices, artificial intelligence, automation, and advanced computing become more integrated into everyday activities.
          </p>
          <div className="space-y-2 my-3 not-prose">
            {[
              ["Artificial intelligence and advanced analytics", "Expanding ways information can be examined, classified, and used to support decisions."],
              ["Real-time information", "Connected systems increasingly make it possible to monitor activities and conditions as they change."],
              ["Data governance", "Stronger policies for data quality, access, privacy, accountability, and responsible use."],
              ["Data literacy", "More people need to understand basic data concepts, interpret statistics, question claims, and recognise misleading representations."],
              ["Analytical skills", "Organisations continue to need people who translate complex situations into meaningful questions and use evidence to support solutions."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-xl bg-[#F7F9FD] border border-brand-border p-3.5">
                <p className="text-sm font-bold text-brand-navy">{title}</p>
                <p className="text-xs text-brand-muted mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
          <p>
            The future will not simply belong to those who can access the largest quantities of data. It will increasingly reward the ability to understand information and use it responsibly.
          </p>
        </>
      ),
    },
    {
      id: "literacy",
      number: "12",
      title: "Building Data Literacy and Analytical Competence",
      body: (
        <>
          <p>
            Data literacy refers to the ability to understand, interpret, evaluate, and communicate information presented through data. It is an important capability for individuals working in different professions—not only those whose job titles include the word analyst.
          </p>
          <p>
            A teacher may need to interpret student performance statistics. A business owner may need to understand financial reports. A healthcare administrator may need to evaluate service delivery. A government official may need to examine population statistics.
          </p>
          <div className="rounded-2xl bg-brand-pale border border-brand-border p-4 my-3 not-prose">
            <p className="text-xs font-black uppercase tracking-wider text-brand-blue mb-2">
              Developing stronger analytical competence involves learning how to:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-brand-navy">
              {[
                "Understand the problem being examined.",
                "Identify the questions that need answers.",
                "Determine what information is required.",
                "Obtain relevant and reliable data.",
                "Organise and prepare the information.",
                "Examine patterns, relationships, and differences.",
                "Interpret findings within their context.",
                "Communicate conclusions clearly.",
                "Use evidence to support appropriate decisions.",
              ].map((step, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-md bg-brand-blue text-white text-[10px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <p>
            Technology and analytical tools can assist with these activities, but they cannot replace the need for sound reasoning and responsible judgement.
          </p>
        </>
      ),
    },
    {
      id: "conclusion",
      number: "13",
      title: "Conclusion: Data Is Valuable When It Creates Understanding",
      body: (
        <>
          <p>
            Data has become an important part of modern life because it helps individuals and institutions understand situations that would otherwise be difficult to examine systematically. It influences personal financial decisions, healthcare, education, transportation, agriculture, business operations, national economic planning, international development, and scientific research.
          </p>
          <p>
            However, the true value of data does not lie in the volume collected or the sophistication of the software used to process it. Its value lies in what people can understand, learn, and accomplish through its responsible use.
          </p>
          <p>
            A world with more data needs more than technology. It needs people who can question information, recognise limitations, interpret evidence, think critically, and make informed decisions. This is why data literacy and analytical thinking are becoming essential capabilities in the modern world.
          </p>
        </>
      ),
    },
  ],
  footerQuote:
    "Tools are instruments. Analytical thinking is the capability. Problem-solving is the objective.",
};

/* ===================== ARTICLE 2: TECHNOLOGY & MODERN LIFE ===================== */
const TECH_ARTICLE: typeof DATA_ARTICLE = {
  slug: "technology-and-modern-life",
  category: "Technology & Society",
  title: "Technology and the Transformation of Modern Life",
  subtitle:
    "How technological advancement is reshaping our environment, workplaces, economies, and everyday experiences — and how individuals and organisations can harness its potential.",
  readTime: "20 min read",
  heroImg: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1400",
  heroAlt: "Technology transforming modern life and work",
  keyCallout:
    "Technology provides possibilities. Human understanding gives those possibilities direction. The challenge is not simply to acquire more technology, but to understand how it can be used to solve meaningful problems and create lasting value.",
  sections: [
    {
      id: "introduction",
      number: "1",
      title: "Introduction: Living in an Era of Technological Transformation",
      body: (
        <>
          <p>
            Technology has become one of the most influential forces shaping modern civilisation. From how people communicate and access information to how businesses operate, governments deliver services, hospitals provide healthcare, and educational institutions support learning, technological development has changed the structure of everyday life.
          </p>
          <p>
            People can communicate across continents within seconds, access educational resources from distant institutions, conduct financial transactions without visiting a bank, and manage business operations through interconnected digital platforms.
          </p>
          <p>
            These developments represent more than convenience. They reflect a fundamental transformation in how individuals, organisations, and societies function. However, technological progress also brings challenges involving employment, privacy, security, social relationships, environmental sustainability, and the distribution of economic opportunities.
          </p>
          <p>
            Understanding technology therefore requires looking beyond devices and applications—to how technology influences human activities, changes institutions, affects economic systems, and creates opportunities for future development.
          </p>
        </>
      ),
    },
    {
      id: "understanding-tech",
      number: "2",
      title: "Understanding Technology and Technological Advancement",
      body: (
        <>
          <p>
            Technology refers broadly to the application of knowledge, scientific understanding, skills, methods, and tools to solve problems, perform tasks, and achieve practical objectives. It includes far more than computers and smartphones—agricultural machinery, electrical systems, transportation infrastructure, medical equipment, communication networks, industrial machines, software applications, and digital platforms are all examples.
          </p>
          <p>
            Technological advancement occurs when existing technologies are improved or new capabilities are developed—greater efficiency, increased speed and accuracy, improved accessibility, reduced production costs, better communication, increased automation, improved safety, and new methods of solving problems.
          </p>
          <p>
            Technology develops continuously because human societies constantly encounter new challenges and seek better ways to address them.
          </p>
        </>
      ),
    },
    {
      id: "evolution",
      number: "3",
      title: "The Evolution of Technology: From Basic Tools to Intelligent Systems",
      body: (
        <p>
          Early human societies developed tools for agriculture, construction, transportation, and food preparation. Mechanical systems and industrial machinery transformed production; electrical power expanded industrial capacity; telecommunication technologies made long-distance information exchange possible; computers introduced new ways of processing information; and the internet connected individuals, institutions, and businesses worldwide. Today, artificial intelligence, robotics, cloud computing, advanced communication networks, and connected devices are creating new possibilities—building upon existing systems in a modern environment where physical infrastructure, digital information, software, and intelligent systems increasingly work together.
        </p>
      ),
    },
    {
      id: "everyday",
      number: "4",
      title: "How Technology Has Transformed Everyday Life",
      body: (
        <p>
          The influence of technology is most visible in the ordinary activities people perform every day.
        </p>
      ),
      subSections: [
        {
          id: "communication",
          title: "4.1 Communication and Social Interaction",
          body: (
            <p>
              Mobile phones, messaging applications, video conferencing, social media, and internet-based services allow people to communicate across geographical boundaries—coordinating international business, connecting remote learners, and maintaining family relationships despite physical distance. However, digital communication also creates challenges involving misinformation, online harassment, privacy, excessive screen time, and the quality of human interaction.
            </p>
          ),
        },
        {
          id: "information",
          title: "4.2 Access to Information and Knowledge",
          body: (
            <p>
              The internet has significantly expanded access to educational materials, research publications, digital libraries, tutorials, and professional resources. A learner can study subjects taught by institutions in other countries; a small business owner can research markets and access guidance; researchers can collaborate across borders. Nevertheless, access to information is not the same as understanding it—people must still evaluate reliability, distinguish evidence from opinion, and develop knowledge to apply what they learn.
            </p>
          ),
        },
        {
          id: "banking",
          title: "4.3 Banking and Financial Services",
          body: (
            <p>
              Mobile banking, electronic payments, internet banking, automated transaction systems, and digital financial platforms have made financial activities more accessible. People can transfer money, pay bills, check balances, and conduct transactions without always visiting physical banking locations. However, digital financial services introduce risks such as fraud, identity theft, unauthorised access, and service disruptions—benefits depend on secure systems, responsible use, consumer awareness, and appropriate regulation.
            </p>
          ),
        },
        {
          id: "healthcare",
          title: "4.4 Healthcare and Medical Services",
          body: (
            <p>
              Modern diagnostic equipment supports examination of medical conditions, electronic health records help providers maintain patient information, medical imaging supports diagnosis, and digital communication facilitates certain forms of remote consultation. Medical research benefits from advanced computing and scientific instruments. These technologies improve efficiency and quality, but they do not eliminate the need for qualified professionals, responsible clinical judgement, patient privacy, or accessible healthcare infrastructure.
            </p>
          ),
        },
        {
          id: "transport",
          title: "4.5 Transportation and Mobility",
          body: (
            <p>
              Modern transportation depends heavily on technological systems—vehicles, aircraft, railway systems, navigation technologies, traffic management platforms, and logistics networks. Digital navigation helps travellers identify routes and estimate times; logistics organisations track deliveries and coordinate transportation; aviation relies on sophisticated communication, navigation, monitoring, and safety systems. Transportation technologies must be developed and operated with attention to safety, environmental effects, infrastructure requirements, and affordability.
            </p>
          ),
        },
        {
          id: "homes",
          title: "4.6 Homes and Personal Environments",
          body: (
            <p>
              Electrical appliances, refrigeration, water systems, security equipment, internet connectivity, and smart devices have influenced how people manage their homes. Smart home technologies can support lighting control, energy monitoring, security, and automation—though benefits depend on affordability, maintenance, electricity availability, reliability, and appropriate security practices.
            </p>
          ),
        },
      ],
    },
    {
      id: "work",
      number: "5",
      title: "Technology and the Transformation of Work",
      body: (
        <p>
          One of the most significant effects of technological advancement is its influence on employment and the organisation of work.
        </p>
      ),
      subSections: [
        {
          id: "automation",
          title: "5.1 Automation of Repetitive Activities",
          body: (
            <p>
              Software and automated systems can perform repeated calculations, record processing, document preparation, information retrieval, scheduling, and routine communication more quickly and consistently than manual processes. Automation can reduce repetitive workloads and allow employees to concentrate on judgement, creativity, problem-solving, and human interaction—though it can also change demand for certain occupations and require workers to develop new skills.
            </p>
          ),
        },
        {
          id: "productivity",
          title: "5.2 Increased Workplace Productivity",
          body: (
            <p>
              Office productivity applications, project management platforms, and data systems support document preparation, collaboration, progress monitoring, reporting, and organisational planning—reducing administrative burdens and improving operational efficiency when selected and implemented appropriately.
            </p>
          ),
        },
        {
          id: "remote",
          title: "5.3 Remote and Hybrid Work",
          body: (
            <p>
              Internet connectivity, collaboration software, cloud platforms, and video conferencing have made remote work possible for many occupations—expanding employment possibilities and allowing businesses to recruit beyond their immediate geographical areas. Remote work also creates challenges involving communication, supervision, collaboration, cybersecurity, and work-life boundaries; not every occupation can be performed remotely, and access to reliable technology remains unequal.
            </p>
          ),
        },
        {
          id: "new-professions",
          title: "5.4 New Professional Opportunities",
          body: (
            <>
              <p>
                Technological development has created demand for professions and specialisations that were previously less common or did not exist in their current form:
              </p>
              <div className="flex flex-wrap gap-2 my-2 not-prose">
                {[
                  "Data analysts", "Software developers", "Cybersecurity professionals",
                  "Cloud computing specialists", "AI specialists", "Digital marketing professionals",
                  "Business intelligence analysts", "Data engineers", "UX designers", "Technology project managers"
                ].map((role) => (
                  <span key={role} className="text-xs font-bold bg-brand-pale text-brand-blue px-2.5 py-1 rounded-lg">
                    {role}
                  </span>
                ))}
              </div>
              <p>
                Entering these fields requires more than awareness of technology—it requires relevant knowledge, practical competence, problem-solving ability, and continuous learning.
              </p>
            </>
          ),
        },
        {
          id: "skills",
          title: "5.5 Changing Workplace Skills",
          body: (
            <p>
              Digital literacy, information evaluation, analytical thinking, communication, adaptability, and the ability to learn new systems are increasingly useful across professional environments. The ability to use a tool is valuable; the ability to determine which tool is appropriate, understand the problem, and evaluate the results is even more important.
            </p>
          ),
        },
      ],
    },
    {
      id: "business",
      number: "6",
      title: "Technology as a Driver of Business Development",
      body: (
        <p>
          Businesses are among the major beneficiaries and adopters of technological advancement—in how organisations produce goods, deliver services, interact with customers, manage resources, and compete in the marketplace.
        </p>
      ),
      subSections: [
        {
          id: "digital-ops",
          title: "6.1 Digital Business Operations",
          body: (
            <p>
              Digital systems manage sales, purchases, inventory, accounting, payroll, customer information, and operational records—reducing dependence on disconnected manual processes and improving the availability of organisational information.
            </p>
          ),
        },
        {
          id: "ecommerce",
          title: "6.2 E-commerce and Digital Markets",
          body: (
            <p>
              Online platforms allow businesses to reach customers beyond their immediate physical locations—displaying products, receiving orders, and communicating through digital channels. Businesses still need to manage delivery, payment security, customer service, competition, and operational costs.
            </p>
          ),
        },
        {
          id: "marketing",
          title: "6.3 Marketing and Customer Relationships",
          body: (
            <p>
              Digital marketing technologies allow organisations to reach audiences through websites, search engines, social media, email, and other platforms—examining customer interactions, evaluating campaign performance, and identifying effective communication approaches.
            </p>
          ),
        },
        {
          id: "innovation",
          title: "6.4 Innovation and Product Development",
          body: (
            <p>
              Manufacturers use computer-aided design and simulation; financial institutions develop digital services; educational organisations create online learning platforms; healthcare providers explore new diagnostic technologies. Innovation occurs when technological capabilities are combined with an understanding of human needs and practical problems—technology alone does not guarantee successful innovation.
            </p>
          ),
        },
      ],
    },
    {
      id: "national",
      number: "7",
      title: "Technology and National Economic Development",
      body: (
        <p>
          Technological development is closely connected to the economic progress of countries—depending on infrastructure, skilled workers, productive industries, efficient institutions, and innovation.
        </p>
      ),
      subSections: [
        {
          id: "industrial",
          title: "7.1 Industrial Productivity",
          body: (
            <p>
              Industrial technologies improve production processes, reduce waste, support quality control, and increase manufacturing capacity—contributing to economic growth when improvements are sustainable and economically valuable.
            </p>
          ),
        },
        {
          id: "agriculture",
          title: "7.2 Agriculture and Food Security",
          body: (
            <p>
              Agricultural technology includes machinery, irrigation systems, improved storage, weather information, soil monitoring, and digital platforms—helping farmers improve production, reduce losses, and make better-informed decisions.
            </p>
          ),
        },
        {
          id: "infrastructure",
          title: "7.3 Infrastructure and Public Services",
          body: (
            <p>
              Technology supports the planning, construction, monitoring, and maintenance of roads, electricity systems, water infrastructure, transportation networks, and communication facilities. Digital government systems improve record management, information access, communication, and administrative processes—requiring reliable infrastructure, trained personnel, funding, and institutional accountability.
            </p>
          ),
        },
        {
          id: "entrepreneurship",
          title: "7.4 Entrepreneurship and Innovation",
          body: (
            <p>
              Digital platforms and accessible computing tools create opportunities for individuals and small businesses to develop services, reach customers, and participate in new markets. Access to finance, electricity, internet connectivity, technical knowledge, and suitable business environments remains important.
            </p>
          ),
        },
        {
          id: "competitiveness",
          title: "7.5 International Competitiveness",
          body: (
            <p>
              Countries with strong technological capabilities are better positioned to participate in technology-intensive industries and compete in international markets. Education, infrastructure, governance, investment, political stability, access to markets, and institutional capacity all influence whether technological development produces broad economic benefits.
            </p>
          ),
        },
      ],
    },
    {
      id: "global-economy",
      number: "8",
      title: "Technology and the Global Economy",
      body: (
        <p>
          Modern economies are increasingly interconnected—goods, services, information, financial transactions, and professional activities move across national boundaries faster and more extensively.
        </p>
      ),
      subSections: [
        {
          id: "trade",
          title: "8.1 Global Trade and Supply Chains",
          body: (
            <p>
              Digital communication and management systems support inventory monitoring, shipment tracking, logistics coordination, and international transactions—contributing to global supply chains and international commerce. However, technological dependence can also expose supply chains to cybersecurity threats, infrastructure failures, and disruptions.
            </p>
          ),
        },
        {
          id: "collaboration",
          title: "8.2 International Collaboration",
          body: (
            <p>
              Digital communication platforms make it possible to share information, coordinate projects, and exchange expertise without always requiring physical travel—improving access to international knowledge and expanding professional networks.
            </p>
          ),
        },
        {
          id: "digital-services",
          title: "8.3 Digital Services and Global Markets",
          body: (
            <p>
              Technology has expanded international markets for digital services—data analysis, graphic design, software development, online education, consulting, and digital content services. This creates opportunities for people and businesses in countries such as Nigeria to participate in international markets, provided they can demonstrate the required competence and deliver reliable services.
            </p>
          ),
        },
        {
          id: "inequality",
          title: "8.4 Technology and Global Inequality",
          body: (
            <p>
              The benefits of technological development are not distributed equally. Some countries and communities have advanced digital infrastructure, affordable internet, strong research institutions, and access to modern equipment; others face limitations involving electricity, connectivity, education, investment, affordability, and infrastructure. The digital divide involves not just whether someone owns a smartphone or computer, but also the quality of access, affordability, digital skills, available opportunities, and the ability to use technology productively.
            </p>
          ),
        },
      ],
    },
    {
      id: "ai",
      number: "9",
      title: "Artificial Intelligence and the Next Phase of Technological Change",
      body: (
        <p>
          AI refers broadly to computer systems designed to perform tasks that typically involve capabilities such as recognising patterns, processing language, generating content, making predictions, or supporting decisions—increasingly explored and used across different sectors.
        </p>
      ),
      subSections: [
        {
          id: "ai-education",
          title: "9.1 AI in Education",
          body: (
            <p>
              AI systems can support the preparation of educational materials, provide explanations, assist with learning activities, and help educators organise information. However, AI-generated information can be inaccurate or incomplete—learners and educators must evaluate its outputs rather than treating them as automatically correct.
            </p>
          ),
        },
        {
          id: "ai-business",
          title: "9.2 AI in Business",
          body: (
            <p>
              Businesses use AI applications for customer support, information processing, document analysis, demand estimation, and administrative activities—examining large datasets and identifying patterns requiring further investigation. Usefulness depends on data quality, application suitability, human oversight, and the consequences of errors.
            </p>
          ),
        },
        {
          id: "ai-health",
          title: "9.3 AI in Healthcare",
          body: (
            <p>
              AI applications are being explored for medical image analysis, clinical decision support, research, and administrative activities—assisting healthcare professionals within appropriate medical and regulatory frameworks.
            </p>
          ),
        },
        {
          id: "ai-employment",
          title: "9.4 AI and Employment",
          body: (
            <p>
              AI may automate some tasks, change how certain occupations operate, and create demand for new capabilities. Rather than assuming every occupation will disappear or remain unchanged, it is more useful to examine which tasks can be supported or automated, which responsibilities require human judgement, and what new skills may become necessary.
            </p>
          ),
        },
        {
          id: "ai-responsible",
          title: "9.5 Responsible AI Use",
          body: (
            <p>
              AI systems can produce errors, reflect biases, generate misleading content, or create privacy and security concerns. Responsible use requires human judgement, appropriate oversight, transparency where necessary, protection of personal information, and awareness of system limitations. AI should support human work, not replace independent thinking and accountability.
            </p>
          ),
        },
      ],
    },
    {
      id: "environment",
      number: "10",
      title: "Technology and Environmental Sustainability",
      body: (
        <p>
          Technology can support environmental protection, resource efficiency, and environmental monitoring—but technological production and use can also create environmental costs.
        </p>
      ),
      subSections: [
        {
          id: "renewable",
          title: "10.1 Renewable Energy",
          body: (
            <p>
              Advances in solar, wind, and hydropower generation, energy storage, electrical systems, and grid management support integrating renewable energy into electricity networks.
            </p>
          ),
        },
        {
          id: "monitoring",
          title: "10.2 Environmental Monitoring",
          body: (
            <p>
              Sensors, satellites, monitoring equipment, and information systems help researchers and authorities examine air quality, water conditions, land use, deforestation, and other environmental changes—supporting environmental management and policy decisions.
            </p>
          ),
        },
        {
          id: "resource",
          title: "10.3 Resource Efficiency",
          body: (
            <p>
              Modern production technologies help organisations monitor energy consumption, reduce material waste, improve water use, and optimise industrial processes.
            </p>
          ),
        },
        {
          id: "costs",
          title: "10.4 Environmental Costs of Technology",
          body: (
            <p>
              Electronic devices require raw materials and manufacturing processes; data centres and communication networks consume energy; discarded electronic equipment creates waste. Development and use of technology should consider the entire lifecycle of equipment—production, energy consumption, maintenance, reuse, and disposal.
            </p>
          ),
        },
      ],
    },
    {
      id: "risks",
      number: "11",
      title: "Challenges and Risks Associated with Technological Advancement",
      body: (
        <p>
          Technology creates opportunities, but its use introduces challenges that require attention.
        </p>
      ),
      subSections: [
        {
          id: "cyber",
          title: "11.1 Cybersecurity Threats",
          body: (
            <p>
              Digital systems may be exposed to unauthorised access, data theft, malicious software, and other cyber threats. Basic precautions include strong authentication, updating software, recognising suspicious communications, limiting unnecessary access, and maintaining secure backups.
            </p>
          ),
        },
        {
          id: "privacy",
          title: "11.2 Privacy and Personal Information",
          body: (
            <p>
              Digital services frequently collect information about users and their activities—creating concerns about how personal information is collected, stored, shared, and used. Organisations must respect privacy requirements; individuals should understand what they share and the privacy settings available.
            </p>
          ),
        },
        {
          id: "inequality",
          title: "11.3 Digital Inequality",
          body: (
            <p>
              People without reliable internet, suitable devices, electricity, or digital skills may be unable to benefit fully from technological opportunities—affecting education, employment, business development, access to services, and participation in the digital economy. Addressing this requires more than distributing devices: it requires infrastructure, affordability, education, accessibility, and meaningful use.
            </p>
          ),
        },
        {
          id: "disruption",
          title: "11.4 Employment Disruption",
          body: (
            <p>
              Automation and technological change may reduce demand for certain tasks while increasing demand for others. Workers may need to adapt, acquire new skills, or transition into different responsibilities—with important roles for employers, educational institutions, and governments.
            </p>
          ),
        },
        {
          id: "misinformation",
          title: "11.5 Misinformation and Information Quality",
          body: (
            <p>
              Digital platforms accelerate the spread of false or misleading content. People need the ability to evaluate sources, verify claims, recognise manipulated information, and distinguish evidence from unsupported statements.
            </p>
          ),
        },
        {
          id: "overdependence",
          title: "11.6 Overdependence on Technology",
          body: (
            <p>
              Excessive dependence on automated systems can create problems when those systems fail or produce incorrect results. People should maintain the ability to think independently, evaluate outputs, and make responsible decisions.
            </p>
          ),
        },
      ],
    },
    {
      id: "individuals",
      number: "12",
      title: "How Individuals Can Harness Technology More Effectively",
      body: (
        <p>
          Owning digital devices or having access to applications does not automatically produce meaningful benefits. Individuals need to develop the knowledge and habits required to use technology purposefully.
        </p>
      ),
      subSections: [
        {
          id: "digital-literacy",
          title: "12.1 Develop Digital Literacy",
          body: (
            <p>
              Digital literacy involves understanding how to use digital devices, applications, online platforms, and information systems effectively and responsibly—searching for information, communicating online, managing documents, recognising security threats, and evaluating sources.
            </p>
          ),
        },
        {
          id: "learning",
          title: "12.2 Use Technology to Improve Learning",
          body: (
            <p>
              Digital libraries, educational platforms, online courses, research databases, and learning applications can develop knowledge and professional skills—with clear objectives and a willingness to evaluate resource quality.
            </p>
          ),
        },
        {
          id: "personal-productivity",
          title: "12.3 Improve Personal Productivity",
          body: (
            <p>
              Digital calendars, document applications, spreadsheets, task management systems, and communication platforms help organise responsibilities and manage time—improving personal organisation and reducing unnecessary administrative work.
            </p>
          ),
        },
        {
          id: "professional-skills",
          title: "12.4 Build Relevant Professional Skills",
          body: (
            <p>
              A business professional may develop digital operations and business intelligence skills; an educator may explore digital learning systems; an agricultural professional may investigate precision agriculture; a finance professional may develop digital financial and analytical skills; a researcher may learn statistical software and data management. The most useful technology skills are those connected to actual needs and practical applications.
            </p>
          ),
        },
        {
          id: "ai-responsibly",
          title: "12.5 Use AI Responsibly",
          body: (
            <p>
              AI tools can support research, brainstorming, learning, writing, and information organisation—but users should verify important claims, protect confidential information, recognise possible errors, and maintain responsibility for their decisions.
            </p>
          ),
        },
      ],
    },
    {
      id: "organisations",
      number: "13",
      title: "How Organisations Can Harness Technology",
      body: (
        <p>
          Successful technological adoption begins with understanding what needs to improve.
        </p>
      ),
      subSections: [
        {
          id: "identify",
          title: "13.1 Identify the Actual Problem",
          body: (
            <p>
              Before investing in a technological solution, organisations should understand the problem they want to address. A company experiencing delayed deliveries should first investigate the reasons—poor scheduling, inadequate inventory, transportation constraints, inefficient communication, or an unsuitable distribution process.
            </p>
          ),
        },
        {
          id: "select",
          title: "13.2 Select Suitable Technologies",
          body: (
            <p>
              Not every organisation needs the most sophisticated technology available. A suitable solution matches objectives, resources, workforce capabilities, infrastructure, and operational requirements. A small business may benefit more from a reliable inventory system than an expensive enterprise platform with unused features.
            </p>
          ),
        },
        {
          id: "people",
          title: "13.3 Invest in People and Skills",
          body: (
            <p>
              Organisations should invest in training, professional development, digital literacy, and change management—ensuring employees understand not only how to use a new system but how it affects their responsibilities and organisational processes.
            </p>
          ),
        },
        {
          id: "processes",
          title: "13.4 Integrate Technology into Existing Processes",
          body: (
            <p>
              Introducing software without examining existing workflows may simply transfer inefficient processes into digital systems. Organisations should evaluate processes, identify improvement opportunities, and implement technology in a way that supports better operations.
            </p>
          ),
        },
        {
          id: "monitor",
          title: "13.5 Monitor Results",
          body: (
            <p>
              Technology investments should be evaluated against measurable objectives—processing time, operating costs, error rates, productivity, customer satisfaction, service availability, and revenue performance—to determine whether the technology produces meaningful value.
            </p>
          ),
        },
        {
          id: "governance",
          title: "13.6 Maintain Security and Governance",
          body: (
            <p>
              Organisations should establish policies for data protection, access management, cybersecurity, software maintenance, and responsible technology use—including plans for reliability, continuity, accountability, and ongoing maintenance.
            </p>
          ),
        },
      ],
    },
    {
      id: "nigeria",
      number: "14",
      title: "Harnessing Technology for National Development: The Nigerian Context",
      body: (
        <p>
          Nigeria has a large population, a growing digital services environment, an entrepreneurial population, and economic activities spanning agriculture, finance, education, telecommunications, manufacturing, transportation, and other sectors. Technology can contribute to the development of these sectors.
        </p>
      ),
      subSections: [
        {
          id: "infrastructure",
          title: "14.1 Expanding Digital Infrastructure",
          body: (
            <p>
              Reliable electricity, broadband connectivity, affordable internet, and modern communication infrastructure are essential for widespread technological participation.
            </p>
          ),
        },
        {
          id: "education",
          title: "14.2 Strengthening Education and Skills Development",
          body: (
            <p>
              Educational institutions can use technology to expand access to learning materials, support distance education, improve administration, and develop practical skills. Successful digital education requires structured instruction, suitable equipment, reliable connectivity, practical exercises, and opportunities to demonstrate competence.
            </p>
          ),
        },
        {
          id: "agriculture",
          title: "14.3 Supporting Agriculture",
          body: (
            <p>
              Agricultural technologies can improve access to weather information, market prices, farm management tools, irrigation systems, and modern equipment—supporting productivity and contributing to food security.
            </p>
          ),
        },
        {
          id: "financial-inclusion",
          title: "14.4 Improving Financial Inclusion",
          body: (
            <p>
              Digital payment systems and financial technology can expand access to financial services where traditional banking infrastructure is limited—requiring consumer protection, security, reliability, and appropriate regulation.
            </p>
          ),
        },
        {
          id: "smes",
          title: "14.5 Supporting Small Businesses",
          body: (
            <p>
              Small and medium-sized businesses can use digital platforms to reach customers, manage transactions, organise records, improve marketing, and participate in wider markets—with training and affordable infrastructure important for accessibility.
            </p>
          ),
        },
        {
          id: "local",
          title: "14.6 Developing Local Technological Capabilities",
          body: (
            <p>
              Countries benefit when they develop the human skills, institutions, research capacity, and businesses needed to adopt, maintain, adapt, and develop technology. Long-term development requires local expertise and innovation—investment in education, research, entrepreneurship, infrastructure, and practical professional competence.
            </p>
          ),
        },
      ],
    },
    {
      id: "future",
      number: "15",
      title: "The Future of Technology: What Should We Prepare For?",
      body: (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3 not-prose">
            {[
              ["Artificial Intelligence", "Increasing use of systems supporting information processing, content generation, pattern recognition, and decision-making."],
              ["Automation & Robotics", "Greater use of automated systems in manufacturing, logistics, agriculture, healthcare, and operational environments."],
              ["Cloud Computing", "Continued expansion of internet-based computing infrastructure and services."],
              ["Cybersecurity", "Growing importance of protecting digital systems, networks, and information."],
              ["Internet of Things", "Increasing connection of physical devices and sensors to digital networks."],
              ["Renewable Energy Tech", "Continued development of systems for energy generation, storage, and management."],
              ["Advanced Manufacturing", "Greater use of digital design, automation, robotics, and precision production."],
              ["Digital Education", "More opportunities for technology-supported learning and professional development."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-xl bg-[#F7F9FD] border border-brand-border p-3.5">
                <p className="text-sm font-bold text-brand-navy">{title}</p>
                <p className="text-xs text-brand-muted mt-0.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p>
            The most important preparation is not attempting to learn every emerging technology. It is developing the ability to understand technological developments, identify their practical relevance, acquire appropriate skills, and use them responsibly.
          </p>
        </>
      ),
    },
    {
      id: "human-capability",
      number: "16",
      title: "The Importance of Human Capability in a Technological World",
      body: (
        <>
          <p>
            As technology becomes more advanced, technological systems do not independently determine what society should achieve. Human beings establish objectives, identify problems, make value-based decisions, evaluate consequences, and determine how technology should be used.
          </p>
          <p>
            A sophisticated system may perform calculations quickly, but people must still determine whether the calculations answer the right question. An automated process may improve efficiency, but organisations must evaluate whether it is appropriate, fair, secure, and sustainable. An AI system may generate information, but users must examine its accuracy and relevance.
          </p>
          <div className="flex flex-wrap gap-2 my-3 not-prose">
            {[
              "Critical & analytical thinking", "Creativity & innovation", "Communication",
              "Ethical judgement", "Problem-solving", "Adaptability", "Collaboration", "Continuous learning"
            ].map((cap) => (
              <span key={cap} className="inline-flex items-center gap-1.5 text-xs font-bold bg-brand-pale text-brand-navy px-3 py-1.5 rounded-lg border border-brand-border">
                <CheckCircle2 size={13} className="text-brand-blue" /> {cap}
              </span>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "conclusion",
      number: "17",
      title: "Conclusion: Technology Is Most Valuable When We Know How to Use It",
      body: (
        <>
          <p>
            Technology has transformed modern life in ways that extend across nearly every aspect of human activity—communication, knowledge access, healthcare, finance, travel, business, and global economic participation. It has created new professional opportunities, supported industrial development, expanded international collaboration, and introduced new ways of addressing social and economic challenges.
          </p>
          <p>
            However, technological advancement also brings responsibilities involving privacy, security, employment, environmental sustainability, inequality, and information quality.
          </p>
          <p>
            The challenge facing individuals, organisations, and governments is therefore not simply to acquire more technology. It is to understand how technology can be used to solve meaningful problems and create lasting value.
          </p>
        </>
      ),
    },
  ],
  footerQuote:
    "Technology provides possibilities. Human understanding gives those possibilities direction.",
};

const ARTICLES_MAP: Record<string, typeof DATA_ARTICLE> = {
  "growing-importance-of-data": DATA_ARTICLE,
  "technology-and-modern-life": TECH_ARTICLE,
};

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? ARTICLES_MAP[slug] : undefined;
  const [activeId, setActiveId] = useState<string>("");
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  useEffect(() => {
    if (!article) return;
    const headings = article.sections.map((s) => s.id);
    const onScroll = () => {
      let current = headings[0];
      for (const id of headings) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [article]);

  if (!article) {
    return <Navigate to="/knowledge-hub" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F7F9FD] font-sans overflow-x-hidden">
      <PublicNavbar variant="dark" />

      {/* ================= ARTICLE HERO ================= */}
      <section className="relative bg-[#071735] pt-28 md:pt-36 pb-16 md:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={article.heroImg}
            alt={article.heroAlt}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071735] via-[#071735]/85 to-[#071735]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
          <Link
            to="/knowledge-hub"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={15} /> Back to Knowledge Hub
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-pale/80">
              <Clock size={13} /> {article.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5">
            {article.title}
          </h1>
          <p className="text-brand-pale text-base md:text-xl leading-relaxed max-w-3xl italic">
            {article.subtitle}
          </p>
        </div>
      </section>

      {/* ================= ARTICLE BODY + STICKY TOC ================= */}
      <section className="relative py-10 md:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-3 order-1 lg:order-1">
              <div className="lg:sticky lg:top-24">
                <button
                  type="button"
                  onClick={() => setTocOpen((v) => !v)}
                  className="lg:hidden w-full flex items-center justify-between bg-[#F7F9FD] border border-brand-border rounded-xl px-4 py-3 mb-3 text-sm font-bold text-brand-navy"
                >
                  <span className="inline-flex items-center gap-2">
                    <List size={16} className="text-brand-blue" /> Table of Contents
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${tocOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  className={`${
                    tocOpen ? "block" : "hidden"
                  } lg:block rounded-2xl bg-[#F7F9FD] border border-brand-border p-4`}
                >
                  <p className="hidden lg:inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue mb-3">
                    <List size={14} /> Contents
                  </p>
                  <nav className="space-y-1 max-h-[70vh] overflow-y-auto custom-scrollbar pr-1">
                    {article.sections.map((sec) => {
                      const isActive = activeId === sec.id;
                      return (
                        <a
                          key={sec.id}
                          href={`#${sec.id}`}
                          onClick={() => setTocOpen(false)}
                          className={`flex items-start gap-2 py-1.5 px-2 rounded-lg text-xs leading-snug transition-colors ${
                            isActive
                              ? "bg-brand-blue text-white font-bold"
                              : "text-brand-muted hover:text-brand-navy hover:bg-white"
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-md text-[10px] font-black flex items-center justify-center shrink-0 ${
                              isActive ? "bg-white/20 text-white" : "bg-white border border-brand-border text-brand-blue"
                            }`}
                          >
                            {sec.number}
                          </span>
                          <span className="line-clamp-2">{sec.title}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>

                {/* Bridge card to programmes */}
                <div className="hidden lg:block mt-4 rounded-2xl bg-[#071735] p-4 text-white border border-cyan-400/25">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 mb-1.5">
                    Build Practical Competence
                  </p>
                  <p className="text-xs text-brand-pale leading-relaxed mb-3">
                    Explore our Basic & Advanced Data Analytics programmes.
                  </p>
                  <Link
                    to="/programmes/data-analytics"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-white transition-colors"
                  >
                    View Programmes <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Article Content */}
            <article className="lg:col-span-9 order-2 lg:order-2 min-w-0">
              {/* Key Callout */}
              <Reveal>
                <div className="rounded-2xl bg-gradient-to-br from-brand-blue/10 via-cyan-50 to-white border border-brand-blue/20 p-5 md:p-6 mb-10 flex items-start gap-3">
                  <Quote size={22} className="text-brand-blue shrink-0 mt-0.5" />
                  <p className="text-sm md:text-base font-semibold text-brand-navy leading-relaxed">
                    {article.keyCallout}
                  </p>
                </div>
              </Reveal>

              <div className="space-y-12">
                {article.sections.map((sec, idx) => (
                  <Reveal key={sec.id} delay={40}>
                    <section id={sec.id} className="scroll-mt-24">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="w-10 h-10 rounded-xl bg-[#071735] text-cyan-300 flex items-center justify-center font-black text-sm shrink-0">
                          {sec.number}
                        </span>
                        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-navy leading-tight">
                          {sec.title}
                        </h2>
                      </div>

                      <div className="space-y-4 text-sm md:text-base text-brand-text leading-relaxed pl-0 md:pl-13">
                        {sec.body}
                      </div>

                      {sec.subSections && (
                        <div className="mt-6 space-y-6 md:pl-13">
                          {sec.subSections.map((sub) => (
                            <div
                              key={sub.id}
                              id={sub.id}
                              className="scroll-mt-24 rounded-2xl bg-[#F7F9FD] border border-brand-border p-5"
                            >
                              <h3 className="font-bold text-brand-navy text-base md:text-lg mb-2">
                                {sub.title}
                              </h3>
                              <div className="text-sm text-brand-text leading-relaxed space-y-3">
                                {sub.body}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  </Reveal>
                ))}
              </div>

              {/* Divider Quote */}
              <Reveal>
                <div className="mt-14 rounded-3xl bg-[#071735] p-7 md:p-9 text-center relative overflow-hidden">
                  <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
                  <p className="relative z-10 font-display text-xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-white italic leading-snug mb-3">
                    "{article.footerQuote}"
                  </p>
                </div>
              </Reveal>

              {/* About Data Obits Institute Box */}
              <Reveal delay={80}>
                <div className="mt-10 rounded-3xl border border-brand-border bg-white p-6 md:p-8 shadow-card">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap size={20} className="text-brand-blue" />
                    <h3 className="font-bold text-brand-navy text-lg">
                      About Data Obits Institute
                    </h3>
                  </div>
                  <p className="text-sm text-brand-text leading-relaxed mb-5">
                    At Data Obits Institute, we recognise that the ability to work with data and technology extends beyond operating software. It involves developing the understanding and reasoning required to investigate problems, interpret information, and make evidence-based decisions. Our educational approach places analytical competence at the centre of learning.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to="/programmes/data-analytics"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm shadow-[0_0_20px_rgba(48,72,245,0.4)] hover:bg-blue-600 transition-all"
                    >
                      Basic Data Analytics Programme <ArrowRight size={16} />
                    </Link>
                    <Link
                      to="/programmes/data-analytics#advanced"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7F9FD] border border-brand-border text-brand-navy font-bold text-sm hover:border-cyan-500/50 transition-all"
                    >
                      Advanced Data Analytics Programme <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* Back to Knowledge Hub */}
              <div className="mt-8">
                <Link
                  to="/knowledge-hub"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:underline"
                >
                  <ArrowLeft size={15} /> Back to all Knowledge Hub articles
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
