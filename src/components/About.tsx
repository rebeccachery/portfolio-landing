const principles = [
  {
    title: "Understand the problem.",
    body: "Talk to users. Inspect the system. Ask better questions before writing code.",
  },
  {
    title: "Build quickly.",
    body: "Get something working before over-engineering it — then refine with real signal.",
  },
  {
    title: "Go deeper when it matters.",
    body: "Understand the infrastructure, not just the abstraction. Especially around data, speech, and deployment.",
  },
  {
    title: "Measure, then ship.",
    body: "Real usage beats speculation, and a held-out test set beats a demo.",
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <p className="section-index">01 / About</p>
        <h2 className="section-title">I work best where the problem isn't fully defined yet.</h2>
      </div>

      <div className="about-grid">
        <div className="about-narrative">
          <p>
            <strong>I like hard problems.</strong> Give me a vague brief, an unfamiliar codebase,
            a new technology, or a user who isn't getting what they need — that's usually where
            I'm most interested.
          </p>
          <p>
            I've shipped production software with founders and product teams through 15+ contract
            engagements, built deployment tooling at WarnerMedia and services at Amazon Music, and
            now I'm founding Polyflow. I started with a consumer Haitian Creole app. Talking with
            community organizations in Miami showed me the real gap: nobody could tell whether speech
            AI actually worked for their language. So I pivoted to building the evaluation layer.
          </p>
        </div>

        <div className="principles">
          {principles.map((item) => (
            <article key={item.title} className="principle">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
