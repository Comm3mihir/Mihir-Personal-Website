"use client";
import { useEffect, useState } from "react";
import { List, Play } from "lucide-react";
const groups = [
  ["Programming", "Python|SQL|JavaScript|TypeScript|CSS"],
  [
    "Frameworks & Libraries",
    "FastAPI|Next.js|React|Node.js|Pandas|NumPy|SQLAlchemy",
  ],
  [
    "AI / Machine Learning",
    "ChatGPT|Codex|Claude|PyTorch|CNNs|EfficientNet|Computer Vision|Gemini API|LLM Integration|RAG|Semantic Search",
  ],
  ["Databases", "PostgreSQL|pgvector|MongoDB|MySQL|Supabase|Google BigQuery"],
  [
    "Tools & Platforms",
    "Maltego|AWS|Git|GitHub|Docker|Jenkins|Vercel|Render|Odoo ERP|Figma|Jira|SAP S/4HANA",
  ],
  [
    "Data Analytics",
    "Power BI|Microsoft Excel|ETL Pipelines|Data Visualisation|Statistical Analysis|Time-Series Analysis",
  ],
  [
    "Intelligence & Research",
    "OSINT|Geopolitical Risk Analysis|Competitive Intelligence|Event Classification|Entity Extraction|Evidence Verification|C4ISR",
  ],
  [
    "Predictive Analytics",
    "Bayesian Inference|Conditional Probability|Scenario Modelling|Brier Scoring|Forecast Evaluation",
  ],
  [
    "Business & Technology",
    "REST APIs|Web Scraping|Business Intelligence|Process Optimisation|CRM|ERP|Agile",
  ],
  ["Languages", "English|Hindi|Marathi|Dutch (Basic)"],
];
const icons: Record<string, string> = {
  "Next.js": "nextdotjs",
  "Node.js": "nodedotjs",
  "Gemini API": "googlegemini",
  ChatGPT: "openai",
  AWS: "amazonaws",
  "Google BigQuery": "googlebigquery",
  "Power BI": "powerbi",
  "Microsoft Excel": "microsoftexcel",
  "Odoo ERP": "odoo",
  "SAP S/4HANA": "sap",
};
for (const name of "Python JavaScript TypeScript CSS FastAPI React Pandas NumPy SQLAlchemy Codex Claude PyTorch PostgreSQL MongoDB MySQL Supabase Git GitHub Docker Jenkins Vercel Render Figma Jira Maltego".split(
  " ",
))
  icons[name] = name.toLowerCase();

export default function Skills() {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setExpanded(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <section id="skills" className={expanded ? "expanded" : ""}>
      <div className="flex items-center justify-between gap-3">
        <h2>
          Skill<em>sets.</em>
        </h2>
        <button
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-controls="skills-list"
        >
          {expanded ? (
            <>
              <Play size={15} />
              Animate
            </>
          ) : (
            <>
              <List size={17} />
              Show all
            </>
          )}
        </button>
      </div>
      <div id="skills-list">
        {[0, 2, 4, 6, 8].map((offset, index) => (
          <div className="lane" key={offset}>
            <div
              className="belt"
              style={{ animationDuration: [55, 76, 82, 91, 65][index] + "s" }}
            >
              {(expanded ? [0] : [0, 1]).map((copy) => (
                <div key={copy} aria-hidden={copy === 1} className="collection">
                  {groups.slice(offset, offset + 2).map(([title, items]) => (
                    <div key={title} className="discipline">
                      <h3>{title}</h3>
                      {items.split("|").map((name) => (
                        <span key={name}>
                          {icons[name] && (
                            <img
                              alt=""
                              width="24"
                              height="24"
                              src={
                                "/skills/" +
                                icons[name] +
                                (name === "Maltego" ? ".png" : ".svg")
                              }
                            />
                          )}{" "}
                          {name}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
