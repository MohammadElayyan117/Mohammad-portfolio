import Image from "next/image";
import CertCarousel from "./components/CertCarousel";
import Counter from "./components/Counter";
import Nav from "./components/Nav";
import NeuralCanvas from "./components/NeuralCanvas";
import RoleTyper from "./components/RoleTyper";
import TerminalDemo from "./components/TerminalDemo";
import TiltCard from "./components/TiltCard";
import {
  EMAIL,
  EXPERIENCE,
  FEATURED,
  GH,
  LINKEDIN,
  RESUME,
  SKILLS,
  SMALL,
  STATS,
  STEPS,
  WA,
  WORDS,
  type Project,
} from "./data";

function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

function GithubLink({ repo, label }: { repo: string; label: string }) {
  return (
    <a className="gh" href={`${GH}/${repo}`} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  );
}

function BigCard({ p }: { p: Project }) {
  return (
    <TiltCard className={p.rev ? "rev" : ""}>
      <div className="txt">
        <div className="num">
          {p.n}
          <small>/ 05</small>
        </div>
        <div>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          {p.tags && <Tags items={p.tags} />}
          <GithubLink repo={p.repo} label="View on GitHub" />
        </div>
      </div>
      <div className={`img${p.mcp ? " mcp" : ""}`}>
        <Image
          src={p.img}
          alt={p.alt}
          fill
          sizes="(max-width: 860px) 100vw, 55vw"
          style={p.pos ? { objectPosition: p.pos } : undefined}
        />
      </div>
    </TiltCard>
  );
}

function SmallCard({ p }: { p: Project }) {
  return (
    <TiltCard>
      <div className="img">
        <Image src={p.img} alt={p.alt} fill sizes="(max-width: 860px) 100vw, 33vw" style={{ objectPosition: p.pos }} />
      </div>
      <div className="txt">
        <div className="num">{p.n} / 05</div>
        <div>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <GithubLink repo={p.repo} label="GitHub" />
        </div>
      </div>
    </TiltCard>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <header id="top">
          <NeuralCanvas />
          <div className="fade" />
          <div className="wrap hero">
            <div>
              <span className="pill">
                <span className="dot" />
                Intelligent Systems Engineer
              </span>
              <h1>
                <span className="hi">{"Hi, I'm"}</span>
                <span className="grad">Mohammad Elayyan</span>
              </h1>
              <p className="role">
                <b>$</b> building <RoleTyper />
                <span className="caret" />
              </p>
              <p className="lead">
                I build practical intelligent systems that connect AI, automation, computer vision,
                robotics and embedded technologies, from local RAG apps and AI agents to edge-cloud
                systems.
              </p>
              <div className="cta">
                <a className="btn pri" href="#work">
                  View my projects →
                </a>
                <a className="btn sec" href="#contact">
                  Contact me
                </a>
              </div>
              <div className="links">
                <a href={GH} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a href={`mailto:${EMAIL}`}>Email ↗</a>
                <a href={RESUME} target="_blank" rel="noreferrer">
                  Resume ↗
                </a>
              </div>
            </div>
            <div>
              <TerminalDemo />
              <div className="tag">Sample session, illustrative numbers</div>
            </div>
          </div>
        </header>

        <div className="strip" aria-label="Tools and topics">
          <div className="mq">
            {[...WORDS, ...WORDS].map((w, i) => (
              <span key={`${w}-${i}`} aria-hidden={i >= WORDS.length ? "true" : undefined}>
                {w}
              </span>
            ))}
          </div>
        </div>

        <section id="about">
          <div className="wrap">
            <div className="sh">
              <span className="eyebrow">about</span>
              <h2>
                Engineer who ships <span className="grad">working systems</span>
              </h2>
            </div>
            <p className="lede">
              Intelligent Systems Engineering graduate building AI that runs end to end.{" "}
              <em>
                Python, LLM applications, RAG, semantic search and computer vision, with document
                search tools on ChromaDB, BGE-M3 embeddings and MCP, plus AI automation, API
                integration and Docker.
              </em>
            </p>
            <div className="facts">
              <div>
                <b>Education</b>
                <span>B.Sc. Intelligent Systems Engineering, Tafila Technical University, Jul 2026</span>
              </div>
              <div>
                <b>Languages</b>
                <span>Arabic (native), English</span>
              </div>
              <div>
                <b>Based in</b>
                <span>Amman, Jordan</span>
              </div>
            </div>
          </div>
        </section>

        <section id="work" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="sh">
              <span className="eyebrow">selected work</span>
              <h2>
                Systems I built, <span className="grad">tested</span> and documented
              </h2>
              <p>Hover a card. Each one links to its repository.</p>
            </div>
            <div className="cards">
              {FEATURED.map((p) => (
                <BigCard key={p.n} p={p} />
              ))}
            </div>
            <div className="small">
              {SMALL.map((p) => (
                <SmallCard key={p.n} p={p} />
              ))}
            </div>
          </div>
        </section>

        <section id="build">
          <div className="wrap">
            <div className="sh">
              <span className="eyebrow">how it works</span>
              <h2>
                A local RAG answer, <span className="grad">end to end</span>
              </h2>
              <p>
                The assistant never leaves your machine. This is the path every question takes, and
                the last step measures whether the answer was any good.
              </p>
            </div>
            <ol className="pipe-m" aria-label="Pipeline steps">
              {STEPS.map(([title, sub], i) => (
                <li key={title}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <div>
                    <strong>{title}</strong>
                    <span>{sub}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="pipe">
              <svg
                viewBox="0 0 1000 200"
                role="img"
                aria-label="Pipeline: documents, chunk and embed, ChromaDB, retrieve, Ollama LLM, answer evaluated with RAGAS"
              >
                <path
                  d="M90 100 H910"
                  style={{ stroke: "var(--accent)" }}
                  strokeWidth={2}
                  strokeDasharray="3 7"
                  fill="none"
                />
                {[-0.2, -1.9, -3.5].map((begin, i) => (
                  <circle key={begin} r={5} style={{ fill: i === 1 ? "var(--ink)" : "var(--accent)" }}>
                    <animateMotion
                      dur="5s"
                      begin={`${begin}s`}
                      repeatCount="indefinite"
                      path="M90 100 H910"
                    />
                  </circle>
                ))}
                {STEPS.map(([title, sub], i) => {
                  const x = 90 + i * 164;
                  return (
                    <g key={title}>
                      <rect
                        x={x - 68}
                        y={58}
                        width={136}
                        height={84}
                        rx={8}
                        style={{ fill: "var(--panel2)", stroke: "var(--line)" }}
                        strokeWidth={1.5}
                      />
                      <text className="t" x={x} y={94} textAnchor="middle">
                        {title}
                      </text>
                      <text x={x} y={118} textAnchor="middle">
                        {sub}
                      </text>
                      <text className="n" x={x} y={40} textAnchor="middle">
                        {`0${i + 1}`}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="stats">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  {s.to !== undefined ? <Counter to={s.to} /> : <b>{s.text}</b>}
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="sh">
              <span className="eyebrow">experience</span>
              <h2>
                {"Where I've"} <span className="grad">worked</span>
              </h2>
            </div>
            <div className="rows">
              {EXPERIENCE.map((e) => (
                <div className="row" key={e.date}>
                  <div className="k">
                    <i />
                    {e.date}
                  </div>
                  <div>
                    <h3>{e.title}</h3>
                    {e.text && <p>{e.text}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="sh">
              <span className="eyebrow">skills</span>
              <h2>
                What I <span className="grad">work with</span>
              </h2>
            </div>
            <div className="rows">
              {SKILLS.map((g) => (
                <div className="row" key={g.name}>
                  <div className="cat">{g.name}</div>
                  <Tags items={g.items} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="certs" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="sh">
              <span className="eyebrow">certificates</span>
              <h2>
                Training behind the <span className="grad">builds</span>
              </h2>
            </div>
            <CertCarousel />
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="big">
              <h2>
                Have an AI system to <span className="grad">build or automate?</span>
              </h2>
              <p>
                Freelance projects and full-time roles are both welcome. Tell me what you need and I
                will tell you honestly if I can build it.
              </p>
              <a className="btn pri" href={WA} target="_blank" rel="noreferrer">
                {"Let's talk on WhatsApp →"}
              </a>
              <p style={{ margin: "22px auto 0", fontSize: 15 }}>
                Or email{" "}
                <a href={`mailto:${EMAIL}`} style={{ textDecoration: "underline" }}>
                  {EMAIL}
                </a>{" "}
                ·{" "}
                <a href={LINKEDIN} style={{ textDecoration: "underline" }}>
                  LinkedIn
                </a>{" "}
                ·{" "}
                <a href={RESUME} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
                  Resume
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <span>© 2026 Mohammad Elayyan. Built with Next.js.</span>
          <span>
            <a href={GH}>GitHub</a> &nbsp;·&nbsp; <a href={LINKEDIN}>LinkedIn</a> &nbsp;·&nbsp; {EMAIL}
          </span>
        </div>
      </footer>
    </>
  );
}
