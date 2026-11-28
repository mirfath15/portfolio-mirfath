const projects = [
  {
    index: "01",
    title: "MetriGuard",
    subtitle: "AI-powered legal metrology compliance",
    description:
      "An AI-assisted system that checks packaged-product labels against Legal Metrology requirements and surfaces potential compliance issues.",
    tags: ["Generative AI", "Compliance", "SIH 2026"],
    metrics: ["90% extraction accuracy", "50% faster inspections", "<5% false-pass rate"],
    status: "Evaluation pending",
  },
  {
    index: "02",
    title: "CORS Smart Campus",
    subtitle: "Precision navigation & monitoring",
    description:
      "A campus navigation and construction-monitoring concept using CORS/RTK positioning for accurate deviation tracking.",
    tags: ["CORS / RTK", "Dashboard", "IIT Tirupati"],
    metrics: ["90% deviation detection", "<3 sec dashboard updates"],
    status: "In progress",
  },
  {
    index: "03",
    title: "Smart Grocery Queue",
    subtitle: "Less waiting, better visibility",
    description:
      "A queue management system with QR-based access and manager analytics, designed to improve wait-time handling.",
    tags: ["QR Access", "Analytics", "Web App"],
    metrics: ["90% prediction accuracy", "20–30% lower wait times"],
    status: "Concept project",
  },
  {
    index: "04",
    title: "BIS Standards Assistant",
    subtitle: "Standards information & guidance",
    description:
      "A hackathon solution built around helping users find and understand relevant BIS standards information through a standards-focused knowledge base.",
    tags: ["BIS Standards", "Knowledge Assistant", "Hackathon"],
    metrics: [],
    status: "Hackathon project",
  },
];

const skills = [
  { number: "01", title: "Programming", items: ["Java", "C", "C++"] },
  { number: "02", title: "Web", items: ["React", "JavaScript", "HTML / CSS"] },
  { number: "03", title: "Backend & data", items: ["Node.js", "Express.js", "MongoDB Atlas", "ChromaDB"] },
  { number: "04", title: "AI & tools", items: ["Generative AI", "Prompt engineering", "Git / GitHub", "Claude"] },
];

const experiences = [
  {
    period: "May 2026 — Sep 2026",
    role: "Web Development Intern",
    company: "TechVedhu",
    detail:
      "Developing responsive web applications, improving user interfaces, and supporting debugging and integration.",
  },
  {
    period: "Nov 2025 — Dec 2025",
    role: "Web Development Intern",
    company: "Hyperlynx",
    detail: "Completed focused introductory training in modern web development.",
  },
  {
    period: "Independent",
    role: "Freelance Web Developer",
    company: "Chennai",
    detail:
      "Designed and deployed websites for an accessories business and a homemade-bakes brand, taking both from idea to launch.",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d={diagonal ? "M5 15 15 5M7 5h8v8" : "M3 10h14m-5-5 5 5-5 5"} />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.06.79 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M5.37 3.5A2.18 2.18 0 1 1 1 3.5a2.18 2.18 0 0 1 4.37 0ZM1.38 8h3.98v12.77H1.38V8Zm6.47 0h3.81v1.75h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.66 4.78 6.11v6.97h-3.97V14.6c0-1.47-.03-3.37-2.05-3.37-2.06 0-2.37 1.61-2.37 3.26v6.28H7.85V8Z" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="logo" href="#top" aria-label="Mirfath Shaheen home">
            MS<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
          </div>
          <a className="nav-cta" href="mailto:mirfasha06@gmail.com">
            Let’s talk <Arrow />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero container" id="top">
          <div className="eyebrow reveal">
            <span className="status-dot" />
            Available for opportunities
          </div>
          <div className="hero-heading">
            <h1>
              Mirfath Shaheen
              <span>I build software that solves real problems.</span>
            </h1>
            <div className="hero-orbit" aria-hidden="true">
              <div className="orbit-ring">
                <span>REACT · JAVA · AI · WEB · </span>
              </div>
              <div className="orbit-core">MS</div>
            </div>
          </div>
          <div className="hero-bottom">
            <p>
              Computer Science student and developer focused on crafting practical,
              human-centered digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <Arrow />
              </a>
              <a
                className="icon-link"
                href="https://github.com/mirfath15"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <GithubIcon />
              </a>
              <a
                className="icon-link"
                href="https://linkedin.com/in/mirfath-shaheen-n-a-201ab0353"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>
          <div className="hero-meta">
            <span>Based in Chennai, India</span>
            <span className="scroll-label">Scroll to discover <span>↓</span></span>
          </div>
        </section>

        <section className="section about container" id="about">
          <div className="section-label"><span>01</span> About</div>
          <div className="about-copy">
            <p className="lead">
              I’m Mirfath, a developer turning curious ideas into
              <em> thoughtful, working software.</em>
            </p>
            <div className="about-detail">
              <p>
                From AI-assisted compliance tools to smart navigation systems, I enjoy
                tackling problems where technology can make everyday processes clearer
                and more efficient.
              </p>
              <p>
                My work spans web development, software projects, hackathon solutions,
                and freelance deployments. I’m always learning—and always building.
              </p>
            </div>
          </div>
          <div className="about-stats">
            <div><strong>8.71</strong><span>Current CGPA</span></div>
            <div><strong>4</strong><span>Built projects</span></div>
            <div><strong>2</strong><span>Freelance launches</span></div>
            <div><strong>4</strong><span>Hackathons joined</span></div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-head">
              <div className="section-label"><span>02</span> Selected work</div>
              <h2>Projects built with purpose.</h2>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="card-top">
                    <span className="project-index">{project.index}</span>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <div className="card-title">
                    <p>{project.subtitle}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <p className="project-description">{project.description}</p>
                  {project.metrics.length > 0 && (
                    <div className="target-box">
                      <span>Target metrics</span>
                      <ul>
                        {project.metrics.map((metric) => <li key={metric}>{metric}</li>)}
                      </ul>
                    </div>
                  )}
                  <div className="tag-row">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
            <p className="metrics-note">All numerical project metrics shown above are targets, not verified outcomes.</p>
          </div>
        </section>

        <section className="section skills container">
          <div className="section-head split">
            <div className="section-label"><span>03</span> Toolkit</div>
            <h2>What I work with.</h2>
          </div>
          <div className="skills-list">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.title}>
                <span className="skill-number">{skill.number}</span>
                <h3>{skill.title}</h3>
                <div className="skill-items">
                  {skill.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container experience-layout">
            <div className="experience-intro">
              <div className="section-label light"><span>04</span> Experience</div>
              <h2>Learning by<br />doing.</h2>
              <p>Building skills through internships, independent work, and ambitious team projects.</p>
            </div>
            <div className="timeline">
              {experiences.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.company}`}>
                  <div className="timeline-dot" />
                  <span className="period">{item.period}</span>
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  <p className="timeline-detail">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section credentials container">
          <div className="credential-block">
            <div className="section-label"><span>05</span> Education</div>
            <div className="credential-main">
              <span>2024 — 2028</span>
              <h3>B.E. Computer Science<br />& Engineering</h3>
              <p>Velammal Engineering College, Chennai</p>
              <strong>CGPA 8.71</strong>
            </div>
            <div className="school-row">
              <span>SBOA Matriculation HSS</span>
              <span>HSC · 92.17%</span>
              <span>SSLC · 96%</span>
            </div>
          </div>
          <div className="credential-block">
            <div className="section-label"><span>06</span> Certifications</div>
            <ul className="cert-list">
              <li><span>NPTEL</span> Cloud Computing</li>
              <li><span>NPTEL</span> Internet of Things (IoT)</li>
              <li><span>AWS Academy</span> 4 Course Badges</li>
              <li><span>Google Skills</span> Generative AI</li>
              <li><span>Code Galatta</span> C, C++ & Java</li>
              <li><span>TechVedhu</span> Web Development</li>
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container">
            <div className="contact-kicker">Have a project, idea, or opportunity?</div>
            <h2>Let’s build something<br /><em>meaningful.</em></h2>
            <a className="contact-email" href="mailto:mirfasha06@gmail.com">
              mirfasha06@gmail.com <Arrow diagonal />
            </a>
            <div className="footer-row">
              <span>© 2026 Mirfath Shaheen</span>
              <div>
                <a href="https://github.com/mirfath15" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
                <a href="https://linkedin.com/in/mirfath-shaheen-n-a-201ab0353" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              </div>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
