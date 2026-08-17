import { AmbientBackground } from "./AmbientBackground";

const projects = [
  {
    index: "01",
    kind: "FLAGSHIP ANALYTICS PRODUCT",
    title: "QuickCommerce Pulse",
    description:
      "An end-to-end intelligence product built on two honest, separate data tracks: delivery benchmarking and Hyderabad restaurant analysis.",
    metrics: [
      ["2,075", "real records"],
      ["0.826", "holdout R²"],
      ["5.9 min", "model MAE"],
    ],
    highlights: [
      "Compared Linear Regression, Random Forest, and Gradient Boosting",
      "Validated weather and traffic effects with statistical tests",
      "Delivered a 4-module React dashboard and 5-sheet Excel report",
    ],
    tags: ["Python", "SQL", "ML", "React", "Excel"],
    live: "https://quick-commerce-pulse.vercel.app/",
    github: "https://github.com/2shriyansh-ai/QuickCommerce-Pulse",
    theme: "orange",
  },
  {
    index: "02",
    kind: "INVENTORY INTELLIGENCE",
    title: "Zepto Inventory Intelligence",
    description:
      "A business-focused analysis of pricing, discounts, stock availability, category performance, and SKU-level value signals.",
    metrics: [
      ["3,731", "clean SKUs"],
      ["14", "categories"],
      ["453", "stockouts"],
    ],
    highlights: [
      "Measured a 12.1% out-of-stock rate across the analyzed inventory",
      "Answered revenue, discount, stock-pressure, and value questions in SQL",
      "Published a searchable Streamlit decision dashboard",
    ],
    tags: ["PostgreSQL", "Python", "Pandas", "Streamlit"],
    live: "https://zepto-inventory-intelligence.streamlit.app/",
    github: "https://github.com/2shriyansh-ai/Zepto-Inventory-Intelligence",
    theme: "lime",
  },
  {
    index: "03",
    kind: "COLLABORATIVE AI SYSTEM",
    title: "UNI-RAG Agent",
    description:
      "A four-person academic project exploring secure, offline retrieval across PDFs, Office documents, images, and scanned content.",
    metrics: [
      ["100%", "offline design"],
      ["4+", "document types"],
      ["1,000", "char chunks"],
    ],
    highlights: [
      "Uses local Phi-3 generation, ChromaDB, MiniLM embeddings, and MMR retrieval",
      "Processes documents through OCR, structural parsing, and isolated vector stores",
      "Returns grounded answers with source citations and role-based filtering",
    ],
    tags: ["FastAPI", "LangChain", "ChromaDB", "OCR", "Phi-3"],
    live: null,
    github: "https://github.com/2shriyansh-ai/UNI-RAG-agent",
    theme: "blue",
  },
  {
    index: "04",
    kind: "AI PRODUCT ENGINEERING",
    title: "SmartTrip AI",
    description:
      "A personalized travel planner that turns four preferences into structured hotel recommendations and day-wise itineraries.",
    metrics: [
      ["4", "planning inputs"],
      ["4", "integrated services"],
      ["3", "journey stages"],
    ],
    highlights: [
      "Routes Gemini requests through a validated Vercel serverless API",
      "Supports Google OAuth and Firestore-backed saved journeys",
      "Designed a responsive discovery, planning, and trip-library experience",
    ],
    tags: ["Gemini AI", "React", "Firebase", "Vercel"],
    live: "https://ai-trip-planner-lake-ten.vercel.app/",
    github: "https://github.com/2shriyansh-ai/AI-Trip-Planner",
    theme: "violet",
  },
];

export default function Home() {
  return (
    <main id="top">
      <AmbientBackground />
      <header className="nav-shell">
        <a className="brand" href="#top" aria-label="Shriyansh Tummala home">
          <span>ST</span>
          <strong>SHRIYANSH TUMMALA</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a className="nav-cta" href="#contact">Let&apos;s talk ↗</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="eyebrow"><span /> DATA · AI · PRODUCT SYSTEMS</div>
        <h1 id="hero-title">Building useful systems<br /><em>from complex information.</em></h1>
        <div className="hero-bottom">
          <p>
            Analytics, intelligent systems, and interfaces—from raw inputs to
            working products.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">Explore my work ↓</a>
            <a className="button ghost" href="mailto:2shriyansh@gmail.com">Email me ↗</a>
          </div>
        </div>
        <div className="proof-grid" aria-label="Selected proof points">
          <div><strong>5,806+</strong><span>real records analyzed</span></div>
          <div><strong>4</strong><span>deployed / documented products</span></div>
          <div><strong>0.826</strong><span>best holdout R²</span></div>
          <div><strong>4</strong><span>production AI workflows shipped</span></div>
        </div>
      </section>

      <section className="section projects" id="work">
        <div className="section-heading">
          <div><span className="section-number">01</span><p>SELECTED WORK</p></div>
          <h2>Projects with<br /><em>measurable proof.</em></h2>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-card ${project.theme}`} key={project.title}>
              <div className="project-topline">
                <span>{project.index}</span><span>{project.kind}</span>
              </div>
              <div className="project-content">
                <div className="project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-links">
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
                    <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                  </div>
                </div>
                <div className="metric-stack">
                  {project.metrics.map(([value, label]) => (
                    <div key={label}><strong>{value}</strong><span>{label}</span></div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section findings">
        <div className="section-heading compact">
          <div><span className="section-number">02</span><p>ANALYTICAL FINDINGS</p></div>
          <h2>Insights uncovered.<br /><em>Not just tools used.</em></h2>
        </div>
        <div className="finding-grid">
          <article><span>WEATHER EFFECT</span><strong>+6.64<small> min</small></strong><p>Average delivery-time increase in rain versus clear weather.</p></article>
          <article><span>SERVICE LEVEL</span><strong>58.5<small>%</small></strong><p>Analyzed deliveries completed within the 60-minute threshold.</p></article>
          <article><span>STOCK PRESSURE</span><strong>12.1<small>%</small></strong><p>Out-of-stock rate found across 3,731 cleaned Zepto SKUs.</p></article>
          <article><span>MODEL SELECTION</span><strong>3<small> models</small></strong><p>Compared on holdout data before choosing the simplest winner.</p></article>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading compact">
          <div><span className="section-number">03</span><p>EXPERIENCE</p></div>
          <h2>Shipping into<br /><em>real workflows.</em></h2>
        </div>
        <div className="experience-card">
          <div className="role">
            <p>MAY 2026 — PRESENT</p>
            <h3>Frontend Developer Intern</h3>
            <strong>Solaiera AI Solutions</strong>
          </div>
          <div className="experience-points">
            <div><strong>04</strong><p>AI-powered teacher workflows shipped into Vaidushi&apos;s assistant dashboard.</p></div>
            <div><strong>09</strong><p>Configurable parameters in the AI Lesson Plan Generator.</p></div>
            <div><strong>3→1</strong><p>Navigation steps after centralizing lesson planning in one hub.</p></div>
          </div>
        </div>
      </section>

      <section className="section process">
        <div className="section-heading compact">
          <div><span className="section-number">04</span><p>MY APPROACH</p></div>
          <h2>From raw input<br /><em>to useful output.</em></h2>
        </div>
        <ol className="process-grid">
          <li><span>01</span><strong>Collect</strong><p>Start with real data and understand its grain.</p></li>
          <li><span>02</span><strong>Clean</strong><p>Validate, normalize, and document assumptions.</p></li>
          <li><span>03</span><strong>Analyze</strong><p>Use SQL, EDA, and statistics to test ideas.</p></li>
          <li><span>04</span><strong>Model</strong><p>Compare alternatives on honest holdout metrics.</p></li>
          <li><span>05</span><strong>Communicate</strong><p>Ship dashboards people can actually use.</p></li>
        </ol>
      </section>

      <section className="section skills" id="skills">
        <div className="section-heading compact">
          <div><span className="section-number">05</span><p>TOOLKIT</p></div>
          <h2>Data-first.<br /><em>Frontend-capable.</em></h2>
        </div>
        <div className="skill-groups">
          <div><span>ANALYSIS</span><p>Python · SQL · Pandas · NumPy · EDA · Statistical Analysis</p></div>
          <div><span>DATA & BI</span><p>PostgreSQL · Excel · Power BI · ETL Pipelines · KPI Dashboards</p></div>
          <div><span>AI & APIS</span><p>Gemini API · RAG · ChromaDB · REST APIs · JSON · Prompt Engineering</p></div>
          <div><span>PRODUCT</span><p>React · TypeScript · JavaScript · Tailwind CSS · Vercel · Firebase</p></div>
        </div>
        <div className="credential-row">
          <div><span>CERTIFICATION</span><strong>Oracle Cloud Infrastructure 2025</strong><p>Generative AI Professional · Sep 2025</p></div>
          <div><span>EDUCATION</span><strong>B.Tech — Computer Science & Engineering</strong><p>GRIET, Hyderabad · CGPA 7.4 · Expected May 2027</p></div>
        </div>
      </section>

      <footer id="contact">
        <p>AVAILABLE FOR DATA ANALYST INTERNSHIPS, BI ROLES & ANALYTICS-FOCUSED PRODUCT WORK</p>
        <h2>Let&apos;s build something<br /><em>useful.</em></h2>
        <a className="footer-email" href="mailto:2shriyansh@gmail.com">2shriyansh@gmail.com ↗</a>
        <div className="footer-bottom">
          <span>© 2026 SHRIYANSH TUMMALA</span>
          <div>
            <a href="https://github.com/2shriyansh-ai" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/in/shriyansh-tummala-139076374" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
