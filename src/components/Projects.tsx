import { scrollToId } from "../lib/scroll";

type ProjectLink = {
  label: string;
  href: string;
};

type Project = {
  num: string;
  title: string;
  problem: string;
  built: string;
  learned: string;
  tech: string[];
  href?: string;
  anchor?: string;
  links?: ProjectLink[];
};

const projects: Project[] = [
  {
    num: "01",
    title: "polyflow-eval + Haitian Creole ASR Benchmark",
    problem: "Teams can't tell whether speech models work for Haitian Creole, and public test sets can leak into training data.",
    built: "An evaluation harness with integrity and leakage checks, plus a 4,485-task real-audio test set; benchmarked 7 open ASR models.",
    learned: "The benchmark is only as good as its splits. Speaker-disjoint data and manual reference checks caught 2 contaminated models that the leaderboard numbers would have hidden.",
    tech: ["Python", "Pydantic", "pytest", "Hugging Face", "WER/CER"],
    anchor: "polyflow",
  },
  {
    num: "02",
    title: "Haitian Educational Equity Map",
    problem: "Haitian Creole-speaking learners' needs are invisible in most planning tools.",
    built: "A map of support gaps across NYC and the Miami metro, with grounded LLM Q&A. The model only picks a query tool, tested code computes every figure, and the server verifies each ZIP and citation.",
    learned: "Grounding beats prompting: 120/120 on a 40-question golden set (3 runs) and 36/36 on held-out rewordings, at ~$0.001 and 4s per query. Now consulting with nonprofits in Little Haiti and Pompano Beach/Margate.",
    tech: ["Next.js", "TypeScript", "Plotly", "Claude API", "Census ACS"],
    links: [
      { label: "Live", href: "https://haitian-equity-map.vercel.app" },
      { label: "GitHub", href: "https://github.com/rebeccachery/nyc_map" },
    ],
  },
  {
    num: "03",
    title: "Founder OS",
    problem: "Running a solo speech-AI startup means fundraising research, application tracking, and OSS discovery are all manual and scattered across tabs.",
    built: "A multi-agent system (funding scout, research, investors, CRM, briefings) with Tavily/SerpAPI/Google CSE fallback, a measured ranking-evaluation harness, and nightly jobs with rotating backups.",
    learned: "Agents are only useful when you can measure their rankings. The same eval-first habit drives polyflow-eval.",
    tech: ["Python", "FastAPI", "SQLite", "Next.js", "GitHub Actions"],
    href: "https://github.com/rebeccachery/founder-os",
  },
  {
    num: "04",
    title: "Semantic Audio Map",
    problem: "Voice memos are hard to organize into actionable structure.",
    built: "A voice-to-graph pipeline that transcribes audio and extracts editable mind-map nodes.",
    learned: "Structured LLM outputs plus an interactive canvas make human-in-the-loop refinement practical.",
    tech: ["React Flow", "Next.js", "TypeScript", "Whisper", "GPT-4o-mini"],
    href: "https://github.com/rebeccachery/semantic-mind-map-tool",
  },
  {
    num: "05",
    title: "SandwichBot",
    problem: "Multi-step physical tasks are brittle when planning and control stay disconnected.",
    built: "An autonomous robot using LLM-based task planning and vision under real manipulation constraints — built in 48 hours, with a 95% success rate over 30+ trials.",
    learned: "Hardware forces you to respect failure modes that demos hide.",
    tech: ["Python", "PyTorch", "Computer Vision", "LeRobot", "LLMs"],
    href: "https://devpost.com/software/sandwichbot",
  },
];

const moreProjects: Project[] = [
  {
    num: "06",
    title: "4C Hair CV System",
    problem: "Curl-pattern and texture analysis for Type 4 hair has no good open tooling, so care recommendations default to generic, one-size-fits-all advice.",
    built: "A computer-vision pipeline: SegFormer hair segmentation, texture/shine/frizz feature extraction, and FFT/structure-tensor curl-geometry estimation feeding prioritized care recommendations.",
    learned: "An early heuristic classified almost everything as one curl type with near-zero confidence — rebuilding it as a calibrated, patch-wise FFT + structure-tensor measure mattered more than adding features.",
    tech: ["Python", "PyTorch", "Hugging Face", "Computer Vision", "FFT"],
    href: "https://github.com/rebeccachery/4c-hair-cv-system",
  },
  {
    num: "07",
    title: "Audio Memory Map",
    problem: "Personal audio memories lose place and context over time.",
    built: "A spatial audio app for recording and geotagging voice memories on an interactive map, with manual transcript entry and local-first storage.",
    learned: "A local-first storage path shipped something usable fast; the cloud/Postgres path is scaffolded but not yet exercised.",
    tech: ["Python", "FastAPI", "Streamlit", "Folium"],
    href: "https://github.com/rebeccachery/audio-memory-map",
  },
  {
    num: "08",
    title: "Play-by-Ear Music Instrument Tutor",
    problem: "Learners need immediate feedback on pitch and rhythm without a teacher present.",
    built: "An audio analysis pipeline for pitch tracking, melody alignment, and note-level scoring.",
    learned: "Signal processing choices (pYIN, alignment) dominate perceived feedback quality.",
    tech: ["Python", "Librosa", "NumPy", "SciPy", "Streamlit"],
    href: "https://github.com/rebeccachery/play-by-ear-music-tutor",
  },
  {
    num: "09",
    title: "ISTWA",
    problem: "Historical narratives rarely feel interactive or culturally grounded online.",
    built: "An animated historical narrative experience framing the Haitian Revolution through story and design.",
    learned: "Story, craft tooling, and web delivery have to move together for the piece to land.",
    tech: ["Blender", "C", "Python", "WebGL", "After Effects"],
    href: "https://istwa-site.vercel.app",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const shared = (
    <>
      <span className="work-num">{project.num}</span>
      <div className="work-body">
        <h3 className="work-title">{project.title}</h3>
        <div className="work-meta">
          <p>
            <strong>Problem</strong>
            {project.problem}
          </p>
          <p>
            <strong>Built</strong>
            {project.built}
          </p>
          <p>
            <strong>Learned</strong>
            {project.learned}
          </p>
        </div>
        <div className="work-tags">
          {project.tech.map((t) => (
            <span key={t} className="work-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  if (project.links) {
    return (
      <div className="work-item work-item-multilink">
        {shared}
        <div className="work-links">
          {project.links.map((link) => (
            <a key={link.label} className="work-link" href={link.href} target="_blank" rel="noreferrer">
              {link.label} →
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (project.anchor) {
    return (
      <a
        className="work-item"
        href={`#${project.anchor}`}
        onClick={(e) => {
          e.preventDefault();
          scrollToId(project.anchor!);
        }}
      >
        {shared}
        <span className="work-link">View →</span>
      </a>
    );
  }

  return (
    <a className="work-item" href={project.href} target="_blank" rel="noreferrer">
      {shared}
      <span className="work-link">View →</span>
    </a>
  );
}

export function Projects() {
  return (
    <section id="work" className="section">
      <div className="section-header">
        <p className="section-index">02 / Selected work</p>
        <h2 className="section-title">Things I've built.</h2>
        <p className="section-lead">
          A curated archive — not every experiment, just the work that best shows how I think and ship.
        </p>
      </div>

      <div className="work-list">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <div className="more-projects">
        <p className="more-projects-label">More projects</p>
        <div className="more-projects-grid">
          {moreProjects.map((project) => (
            <a
              key={project.title}
              className="more-project-card"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <h4>{project.title}</h4>
              <p>{project.built}</p>
              <span className="more-project-link">View →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
