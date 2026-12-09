import { useState } from "react";
import { BenchmarkChart } from "./BenchmarkChart";

const layers = [
  {
    id: "gap",
    step: "The gap",
    title: "Nobody measures it",
    body: "Speech AI skips under-resourced languages, and nobody measures how badly.",
  },
  {
    id: "pivot",
    step: "The pivot",
    title: "From waitlist to benchmark",
    body: "v0 was Echo, a consumer pronunciation-practice app with a 1,000+ person waitlist. Community organizations in Miami pointed to the real need: trust, not another app.",
  },
  {
    id: "harness",
    step: "The harness",
    title: "polyflow-eval",
    body: "Curate → Check integrity and leakage → Evaluate → Route uncertain items to humans. A Python harness (Pydantic, CLI, pytest) — 480 tests, CI green on Python 3.10–3.13.",
  },
  {
    id: "result",
    step: "The result",
    title: "A public benchmark",
    body: "7 open ASR models on 680 held-out Haitian Creole clips: Meta MMS 15.5% WER vs. the best Whisper model's 51.8%, with 2 contaminated models flagged.",
  },
];

export function Polyflow() {
  const [openId, setOpenId] = useState("result");

  return (
    <section id="polyflow" className="polyflow" aria-labelledby="polyflow-heading">
      <div className="polyflow-panel">
        <div className="polyflow-top polyflow-top-single">
          <div>
            <p className="polyflow-kicker">Currently building</p>
            <h2 id="polyflow-heading">Polyflow</h2>
            <p className="polyflow-tagline">
              Evaluation for speech and language AI in under-resourced languages.
            </p>
            <p className="polyflow-desc">
              Most speech models are never tested on languages like Haitian Creole, so teams
              ship models that fail without anyone noticing. polyflow-eval is an open
              evaluation harness, plus a growing set of curated test sets, that tells teams
              how well a model works, for whom, and how far to trust the result.
            </p>
            <ul className="polyflow-facts">
              <li>
                Benchmarked 7 open ASR models on 680 held-out Haitian Creole clips. Meta
                MMS-1b-all scored 15.5% WER vs. 51.8% for the best Whisper model
                (speaker-bootstrap 95% CIs).
              </li>
              <li>Caught 2 contaminated models through manual reference checks.</li>
              <li>
                4,485 real-audio tasks with speaker- and sentence-disjoint splits, hashes,
                manifests and license metadata.
              </li>
              <li>
                12 dataset integrity, leakage and provenance checks; human-in-the-loop
                routing for uncertain items; pluggable model and agent adapters.
              </li>
            </ul>
            <p className="polyflow-stack">
              Python · Pydantic · CLI · pytest · GitHub Actions (Py 3.10–3.13) · Hugging Face ·
              Whisper · Meta MMS
            </p>
            <a
              className="btn btn-outline"
              href="https://github.com/rebeccachery/polyflow-eval"
              target="_blank"
              rel="noreferrer"
            >
              polyflow-eval + benchmark report on GitHub ↗
            </a>

            <div className="polyflow-ecosystem">
              <p className="polyflow-ecosystem-label">Built alongside Polyflow</p>
              <div className="polyflow-ecosystem-links">
                <a href="https://haitian-equity-map.vercel.app" target="_blank" rel="noreferrer">
                  Haitian Educational Equity Map ↗
                </a>
                <a href="https://github.com/rebeccachery/founder-os" target="_blank" rel="noreferrer">
                  Founder OS ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <BenchmarkChart />

        <figure className="polyflow-diagram">
          <img
            src="/polyflow-eval-diagram.png"
            alt="polyflow-eval pipeline: CMU Haitian Creole corpus is ingested and split, run through 12 validation checks, scored by pluggable Whisper and Meta MMS adapters, with uncertain items routed to human review"
            loading="lazy"
            width={1200}
            height={480}
          />
          <img
            className="polyflow-ci-inset"
            src="/polyflow-eval-ci.png"
            alt="Real GitHub Actions CI run for polyflow-eval: 480 tests passing and 4 skipped on Python 3.10 through 3.13"
            loading="lazy"
            width={380}
            height={280}
          />
          <figcaption>
            The actual pipeline and a real, current CI run — not a mockup.
          </figcaption>
        </figure>

        <div className="polyflow-layers" role="list">
          {layers.map((layer) => {
            const expanded = openId === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                className="layer-card"
                role="listitem"
                aria-expanded={expanded}
                onClick={() => setOpenId(expanded ? "" : layer.id)}
              >
                <p className="layer-step">{layer.step}</p>
                <h3>{layer.title}</h3>
                <p>{layer.body}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
