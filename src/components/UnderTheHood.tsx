const groups = [
  {
    title: "Languages",
    items: [
      { name: "Python", tip: "Primary language for product prototypes, data pipelines, and AI systems." },
      { name: "TypeScript", tip: "Typed frontend and full-stack product work." },
      { name: "JavaScript", tip: "Web apps, tooling, and interactive prototypes." },
      { name: "Java", tip: "Production services and internships at Amazon." },
      { name: "C/C++", tip: "Systems and embedded coursework and experiments." },
      { name: "Go", tip: "Backend and systems-oriented prototyping." },
      { name: "Rust", tip: "Learning low-level systems programming and performance." },
      { name: "SQL", tip: "Relational modeling and production data access." },
    ],
  },
  {
    title: "Evaluation",
    items: [
      { name: "WER/CER", tip: "Word and character error rate scoring for ASR benchmarking." },
      { name: "Bootstrap CIs", tip: "Speaker-level bootstrap confidence intervals for benchmark results." },
      { name: "Golden sets", tip: "Held-out, hand-verified question/answer sets for grounded LLM evals." },
      { name: "Leakage & contamination checks", tip: "Catching models and splits that have seen the test data." },
      { name: "Human-in-the-loop review", tip: "Routing uncertain model outputs to manual review." },
    ],
  },
  {
    title: "AI / ML",
    items: [
      { name: "Whisper", tip: "OpenAI's ASR models, benchmarked against Haitian Creole speech." },
      { name: "Meta MMS", tip: "Massively Multilingual Speech models — the strongest open result so far." },
      { name: "Hugging Face", tip: "Model hosting, inference, and evaluation tooling." },
      { name: "PyTorch", tip: "Model work and speech/ML experimentation." },
      { name: "LLMs", tip: "Tool use, structured outputs, and agent orchestration (OpenAI, Anthropic)." },
      { name: "Audio processing", tip: "Pitch, rhythm, ASR prep, and speech feedback loops." },
    ],
  },
  {
    title: "Full stack",
    items: [
      { name: "React", tip: "Interfaces for products, tools, and interactive demos." },
      { name: "Next.js", tip: "Product surfaces for Polyflow and web apps." },
      { name: "Hono", tip: "Lightweight API layer for the Polyflow TypeScript app." },
      { name: "FastAPI", tip: "Backend APIs powering products and experiments." },
      { name: "Stripe / webhooks", tip: "Billing APIs and webhook-driven integrations for client work." },
      { name: "Playwright", tip: "Headless CI testing and automated accessibility audits." },
    ],
  },
  {
    title: "Data / Infra",
    items: [
      { name: "PostgreSQL (Drizzle)", tip: "Relational storage with a typed query layer." },
      { name: "Redis", tip: "Caching, quotas, and circuit-breaking for an AI gateway." },
      { name: "Kafka", tip: "Event pipelines for high-volume ingestion (RUXAILAB)." },
      { name: "MongoDB", tip: "Document storage in hybrid event pipelines." },
      { name: "Docker / Kubernetes", tip: "Containerized services and deployment tooling." },
      { name: "GCP / AWS", tip: "Cloud data pipelines and production cloud experience." },
      { name: "GitHub Actions", tip: "CI matrices across Python versions; automation that makes shipping repeatable." },
      { name: "OpenTelemetry", tip: "Tracing and observability for production services." },
      { name: "Terraform", tip: "Infrastructure as code for cloud environments." },
    ],
  },
];

export function UnderTheHood() {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <p className="section-index">03 / Under the hood</p>
        <h2 className="section-title">Technical range, mapped.</h2>
        <p className="section-lead">
          Hover a technology for how I actually use it — not a logo wall.
        </p>
      </div>

      <div className="tech-map">
        {groups.map((group) => (
          <div key={group.title} className="tech-group">
            <h3>{group.title}</h3>
            <div className="tech-chips">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  className="tech-chip"
                  tabIndex={0}
                  data-tip={item.tip}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
