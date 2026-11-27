
import './App.css';

const projects = [
  {
    number: '01',
    category: 'RETRIEVAL AUGMENTED GENERATION',
    name: 'RAG Document Q&A Assistant',
    description:
      'An intelligent document question-answering system that uses embeddings, vector search and an LLM to retrieve relevant information and generate contextual answers.',
    tags: ['Python', 'ChromaDB', 'Gemini API', 'Streamlit'],
    github: 'https://github.com/fiza-iqbal-coder/GenAI-Vector-Search',
    demo: 'https://genai-week5-smart-assistant-hx5vlceiydp9vq4jqthpdi.streamlit.app/',
  },
  {
    number: '02',
    category: 'AI AGENTS & TOOL USE',
    name: 'AI Agent Smart Assistant',
    description:
      'A conversational AI assistant that uses tools to perform calculations, calculate loan instalments and retrieve weather information.',
    tags: ['Python', 'Gemini API', 'AI Agents', 'Streamlit'],
    github: "https://github.com/fiza-iqbal-coder/GenAI-Agent-Team",
    demo: 'https://genai-agent-team-agm6dplpywgqfk4cfpkrwb.streamlit.app/',
  },
  {
    number: '03',
    category: 'MULTIMODAL AI',
    name: 'Vision Extractor',
    description:
      'A document intelligence application that extracts structured information from receipts, invoices, bills and handwritten notes using a vision model.',
    tags: ['Python', 'Gemini Vision', 'JSON', 'Streamlit'],
    github: 'https://github.com/fiza-iqbal-coder/GenAI-Vision-Extractor',
    demo: 'https://genai-vision-extractor-zaxu9oppwtmusvhid9fyks.streamlit.app/',
  },
];

const skills = [
  'Python',
  'Generative AI',
  'Prompt Engineering',
  'RAG Systems',
  'Vector Databases',
  'AI Agents',
  'LLM APIs',
  'Streamlit',
  'React',
  'JavaScript',
  'HTML & CSS',
  'MySQL',
];

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a className="logo" href="#home">
          FIZA<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a className="nav-contact" href="#contact">Let's Connect ↗</a>
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              GENERATIVE AI ENGINEERING PORTFOLIO
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Fiza <span>Iqbal.</span>
              <br />
              Building with <span className="gradient-text">AI.</span>
            </h1>

            <p className="hero-description">
              Computer Science undergraduate and aspiring AI Engineer
              exploring Generative AI, intelligent applications, RAG
              systems and AI-powered solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <span>↗</span>
              </a>
              <a href="#contact" className="secondary-button">
                Get in Touch
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/fiza-iqbal-coder" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <span>•</span>
              <a href="#about">About Me</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="glow"></div>
            <div className="ai-core">
              <span className="core-symbol">✳</span>
              <span className="core-label">AI</span>
            </div>
            <div className="floating-card card-top">
              <span className="mini-icon">✦</span>
              Generative AI
            </div>
            <div className="floating-card card-bottom">
              <span className="mini-icon">⌘</span>
              Building intelligent systems
            </div>
            <div className="visual-caption">LEARN · BUILD · INNOVATE</div>
          </div>
        </section>

        <section className="quick-stats">
          <div><strong>03</strong><span>AI PROJECTS</span></div>
          <div><strong>12+</strong><span>TECHNOLOGIES</span></div>
          <div><strong>01</strong><span>AI ENGINEERING INTERNSHIP</span></div>
          <div><strong>∞</strong><span>WILLINGNESS TO LEARN</span></div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>Curious mind. <span>Creative builder.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p>
                I'm a Computer Science undergraduate at Women University
                Mardan with a growing passion for Artificial Intelligence
                and software development.
              </p>
              <p>
                Through my Generative AI Engineering internship, I've
                explored how large language models, retrieval systems,
                AI agents and multimodal models can solve practical
                problems.
              </p>
              <p>
                I enjoy learning by building projects, solving technical
                challenges and turning ideas into useful applications.
              </p>
            </div>

            <div className="about-highlight">
              <span className="highlight-icon">✧</span>
              <p className="eyebrow">MY CURRENT FOCUS</p>
              <h3>Generative AI & Intelligent Applications</h3>
              <p>Learning, experimenting and building one project at a time.</p>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">02 / TECH STACK</p>
            <h2>Tools I use to <span>build ideas.</span></h2>
            <p className="section-subtitle">
              Technologies and concepts I have worked with or am actively learning.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-chip" key={skill}>
                <span>✦</span> {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>Projects that turn <span>ideas into reality.</span></h2>
            <p className="section-subtitle">
              A selection of applications developed during my AI learning journey.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-symbol">↗</span>
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github !== '#' ? (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      GitHub Repository ↗
                    </a>
                  ) : (
                    <span className="coming-soon">GitHub link to be added</span>
                  )}

                  {project.demo !== '#' ? (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="coming-soon">Demo link to be added</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section journey-section">
          <div className="section-heading">
            <p className="eyebrow">04 / MY JOURNEY</p>
            <h2>Always learning. <span>Always growing.</span></h2>
          </div>

          <div className="journey-card">
            <div className="journey-date">2026</div>
            <div>
              <p className="project-category">GENERATIVE AI ENGINEERING</p>
              <h3>AI Engineering Internship</h3>
              <p>
                Worked on hands-on tasks involving LLM APIs, structured
                extraction, vector search, RAG pipelines, AI agents,
                multimodal vision and production-oriented application
                improvements.
              </p>
            </div>
          </div>

          <div className="journey-card">
            <div className="journey-date">2023 —</div>
            <div>
              <p className="project-category">EDUCATION</p>
              <h3>BS Computer Science</h3>
              <p>Women University Mardan, Pakistan.</p>
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <p className="eyebrow">05 / GET IN TOUCH</p>
          <h2>Have an idea? <span>Let's build it.</span></h2>
          <p>
            I'm interested in learning opportunities, collaborations
            and projects involving AI and software development.
          </p>
          <a
            className="primary-button"
            href="mailto:your-email@example.com"
          >
            Contact Me <span>↗</span>
          </a>
          <div className="contact-github">
            <a href="https://github.com/fiza-iqbal-coder" target="_blank" rel="noreferrer">
              Explore my GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">FIZA<span>.</span></a>
        <p>Designed & built with curiosity. © 2026 Fiza Iqbal.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
