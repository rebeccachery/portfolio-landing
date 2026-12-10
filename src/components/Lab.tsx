const experiments = [
  {
    label: "Evaluation",
    title: "polyflow-eval v1",
    body: "Turning my Haitian Creole ASR benchmark into a real product. Right now I'm designing the v1 test set: speaker-balanced and checked for contamination, so it can tell you how far to trust a model.",
  },
  {
    label: "Infrastructure",
    title: "CKA",
    body: "Studying for the Certified Kubernetes Administrator exam. I'm pairing it with a production-style ML inference deployment, because I'd rather run a cluster than just pass a test about one.",
  },
  {
    label: "Robotics",
    title: "Rust + Viam",
    body: "Learning systems programming and robot control from the ground up. It's heading toward a prototype of a low-cost, offline translator for underrepresented languages, the kind that still works when the network is down.",
  },
];

export function Lab() {
  return (
    <section id="lab" className="section">
      <div className="section-header">
        <p className="section-index">04 / Lab</p>
        <h2 className="section-title">In progress</h2>
        <p className="section-lead">
          What I'm building and learning right now. Some of it ships, some of it breaks, all of it gets written down.
        </p>
      </div>

      <div className="lab-grid">
        {experiments.map((item) => (
          <article key={item.title} className="lab-card">
            <p className="lab-label">{item.label}</p>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
