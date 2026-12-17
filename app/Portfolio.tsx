"use client";
import Skills from "./Skills";
import { useState, useEffect } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Plus,
  ScanLine,
  Sprout,
} from "lucide-react";
import Portrait from "./Portrait";
const pages = ["Home", "Work", "Research", "Skills", "About", "Contact"];
const publications = [
  ["dJGQJTF8", "India Loitering", "Dec 2026", "Post"],
  ["dFhhyKEi", "The Dem Revival", "Nov 2026", "Post"],
  ["dab5x9Vn", "Dictator Mbappé and the CCP curveball.", "Oct 2026", "Article"],
  ["dXWUT3Gk", "Who Is Responsible?", "Sep 2026", "Article"],
] as const;
const projects = [
  [
    "Derm AI",
    "Dermatological image analysis",
    ScanLine,
    "Skin photographs vary with lighting and framing. Derm AI explores how image-based AI can help interpret those photographs. The key question is how to convey uncertainty without presenting an image prediction as a diagnosis.",
  ],
  [
    "Khet.io",
    "Agricultural computer vision",
    Sprout,
    "Field images capture changing light, backgrounds and plant conditions. Khet.io approaches agricultural image analysis through computer vision. The challenge is distinguishing meaningful visual cues from changes in the photograph itself.",
  ],
] as const;
const github = "https://github.com/Comm3mihir";
function Glass({ id }: { id: string }) {
  return (
    <motion.span
      className="glass"
      layoutId={id}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
    />
  );
}
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0.35, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.h2>
  );
}
export default function Portfolio({ children }: { children: React.ReactNode }) {
  const [active, set] = useState("Home"),
    [open, toggle] = useState(false),
    [view, show] = useState(0);
  useEffect(() => {
    const sections = pages.map((p) =>
      document.getElementById(p.toLowerCase())!,
    );
    function update() {
      set(
        pages[
          window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
            ? pages.length - 1
            : Math.max(
                0,
                sections.filter(
                  (e) => e.getBoundingClientRect().top < innerHeight * 0.35,
                ).length - 1,
              )
        ],
      );
    }
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <a
          href="#home"
          aria-label="Mihir Agashe home"
          onClick={() => toggle(false)}
        >
          <svg
            width="60"
            height="35"
            viewBox="0 0 64 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
          >
            <path
              d="M2 31 12 4 21 23 33 4 34 30 49 4 62 31M41 20H55"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <nav className={open ? "open" : ""}>
          {pages.map((p) => (
            <a
              key={p}
              aria-current={active === p ? "location" : undefined}
              href={"#" + p.toLowerCase()}
              onClick={() => toggle(false)}
            >
              {active === p && <Glass id="nav" />}
              {p}
            </a>
          ))}
        </nav>
        <button
          className="mobile"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <section id="home">
          <Portrait />
          <div className="intro">
            <h1>
              <span className="name">Mihir Agashe</span>
              <em>in motion.</em>
            </h1>
            <p>
              Exploring the intersection of technology, intelligence and human
              systems. Building tools to understand complexity, uncover patterns
              and anticipate what comes next.
            </p>
            <div className="flex gap-7 items-center">
              <a
                onPointerMove={(e) => {
                  if (
                    e.pointerType === "mouse" &&
                    !matchMedia("(prefers-reduced-motion: reduce)").matches
                  ) {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.translate =
                      (e.clientX - r.left - r.width / 2) * 0.09 +
                      "px " +
                      (e.clientY - r.top - r.height / 2) * 0.12 +
                      "px";
                  }
                }}
                onPointerLeave={(e) => (e.currentTarget.style.translate = "")}
                className="cta"
                href="#work"
              >
                Explore my work <ArrowDown />
              </a>
              <a href="#about">
                About me <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="base">
            <a href="#work">
              <span />
              Scroll to explore
            </a>
          </div>
        </section>
        <section id="work">
          <div className="label">
            <i />
            Featured work &nbsp; / &nbsp; SIGNAL
          </div>
          <Heading>
            Intelligence for an
            <br />
            <em>uncertain world.</em>
          </Heading>
          <p>
            I built SIGNAL to trace how geopolitical events could affect
            businesses, from the first public report to a risk assessment.
          </p>
          <div className="switch">
            {["Platform", "Architecture"].map((v, i) => (
              <button key={v} aria-pressed={view === i} onClick={() => show(i)}>
                {i === view && <Glass id="preview" />}
                {v}
              </button>
            ))}
          </div>
          <div className="preview">
            {!view ? (
              <a href="/signal.webp">
                <img
                  loading="lazy"
                  width="1440"
                  height="900"
                  src="/signal.webp"
                  alt="SIGNAL World Intelligence dashboard. Open full screenshot."
                />
              </a>
            ) : (
              <div className="flow">
                {["01 / Ingestion", "02 / Synthesis", "03 / Analysis"].map(
                  (v, i) => (
                    <div key={v}>
                      {v}
                      <p>
                        {
                          [
                            "Public news and submitted reports enter the FastAPI service on Render.",
                            "Hosted AI models draw on saved records to generate briefings and cited answers.",
                            "The Vercel interface presents IntelMaps and risk forecasts with assumptions and uncertainty.",
                          ][i]
                        }
                      </p>
                    </div>
                  ),
                )}
              </div>
            )}
          </div>
          <div className="flex gap-6 flex-wrap my-8">
            <a href="https://signal-intelligence-engine.vercel.app/">
              Live platform <ArrowUpRight />
            </a>
            <a href={github + "/signal-intelligence-engine"}>
              Source code <ArrowUpRight />
            </a>
          </div>
          <details id="case-study">
            <summary>
              SIGNAL case study <Plus />
            </summary>
            <article>
              <h3>From a headline to a decision</h3>
              <p>
                A port closure can be a local story to one reader and a supply
                risk to another. I designed SIGNAL around the link between an
                event and the business dependency it might disrupt.
              </p>
              <h3>Following the evidence</h3>
              <p>
                Start with an article or enter an event manually. Generate a
                briefing, then open an IntelMap to explore connections. Ask the
                assistant which saved records support an interpretation and
                check the cited sources.
              </p>
              <h3>Where prediction stops</h3>
              <p>
                The workstation supports forecasts and exposes the evidence,
                assumptions and model behind them. The country score is a
                heuristic. Predictive reliability remains a research question.
              </p>
            </article>
          </details>
          <Heading>
            Selected <em>work.</em>
          </Heading>
          {projects.map(([name, desc, Icon, body], i) => (
            <details key={name}>
              <summary>
                <b
                  style={{
                    background:
                      "radial-gradient(at top left," +
                      ["#985870", "#63743d", "#197364", "#534399"][i] +
                      ",#111420)",
                  }}
                >
                  <Icon />
                </b>
                {name}
                <small>{desc}</small>
                <Plus />
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </section>
        <section id="research">
          <div className="label">
            <i />
            Research & perspectives
          </div>
          <Heading>
            Notes on a<br />
            <em>changing world.</em>
          </Heading>
          <div className="publications">
            {publications.map(([id, title, month, kind]) => (
              <a
                key={id}
                href={"https://lnkd.in/p/" + id}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={"/notes/" + id + ".webp"} alt="" loading="lazy" />
                <span>
                  <small>
                    LinkedIn {kind} · {month}
                  </small>
                  {title}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
          {children}
          {[
            "India’s transition to unmanned aerial warfare",
            "Cognitive warfare and the information environment",
          ].map((t, i) => (
            <div className="note" key={t}>
              <small>
                {i ? "Cognitive warfare" : "Defence technology"} / Work in
                progress
              </small>
              {t}
            </div>
          ))}
          <p>
            Research interests also include geopolitics and strategic affairs,
            artificial intelligence, global economics, emerging technologies and
            business intelligence.
          </p>
        </section>
        <Skills />
        <section id="about">
          <div className="label">
            <i />
            About me
          </div>
          <Heading>
            Mihir <em>Agashe.</em>
          </Heading>
          <p>
            I am a Computer Engineering graduate interested in how technology,
            information and human behaviour shape the world around us. My work
            spans artificial intelligence, data analytics, strategic research
            and the development of intelligence systems.
          </p>
          <p>
            I am particularly interested in problems that require understanding
            both the technical systems we build and the complex environments in
            which they operate.
          </p>
          <div className="flow">
            {["Technology", "Intelligence", "Business"].map((v, i) => (
              <div key={v}>
                {v}
                <p>
                  {
                    [
                      "AI, machine learning, Python, SQL, API integration, cloud infrastructure and software development.",
                      "OSINT, geopolitical research, strategic analysis, information synthesis and risk assessment.",
                      "Business analytics, market research, CRM systems, competitive intelligence and process optimisation.",
                    ][i]
                  }
                </p>
              </div>
            ))}
          </div>
          {[
            "Education / Computer Engineering graduate",
            "Independent development / SIGNAL",
          ].map((t) => (
            <div key={t} className="line">
              {t}
            </div>
          ))}
        </section>
        <section id="contact">
          <div className="label">
            <i />
            Contact
          </div>
          <Heading>
            Interesting problems deserve <em>interesting conversations.</em>
          </Heading>
          <p>
            Open to research, intelligence, analytics and technology
            opportunities.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a className="cta" href={github}>
              GitHub <ArrowUpRight />
            </a>
            <a className="cta" href="https://www.linkedin.com/in/mihiragashe/">
              LinkedIn <ArrowUpRight />
            </a>
            <a className="cta" href="https://www.behance.com/mihiragashe">
              Behance <ArrowUpRight />
            </a>
            <a className="ml-6" href="#home">
              Back to top ↑
            </a>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
