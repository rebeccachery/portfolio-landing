import { scrollToId } from "../lib/scroll";
import { HeroGraph } from "./HeroGraph";

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-copy-block">
        <p className="hero-brand">Rebecca Chery</p>
        <p className="hero-eyebrow">
          Founder, Polyflow · Founding / Forward Deployed Engineer · NYC, open to SF
        </p>
        <h1 className="hero-headline-long">
          Engineer and founder. I find out where AI fails real users, then build the
          systems that measure and fix it.
        </h1>
        <p className="hero-copy">
          I'm building Polyflow, an evaluation service for speech and language AI in
          under-resourced languages, starting with Haitian Creole. Before that, I worked
          with 15+ teams as a contract engineer, shipping full-stack, data and LLM
          systems to production.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => scrollToId("polyflow")}>
            See the benchmark →
          </button>
          <a className="btn btn-outline" href="#resume" onClick={(e) => { e.preventDefault(); scrollToId("resume"); }}>
            Resume ↗
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => scrollToId("contact")}>
            Let's talk →
          </button>
        </div>
      </div>
      <div className="hero-visual">
        <HeroGraph />
      </div>
    </section>
  );
}
