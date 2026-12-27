
import AICompanion from "./components/AICompanion";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "Visual AI Product Search",
    type: "ARTIFICIAL INTELLIGENCE",
    description:
      "An e-commerce project exploring visual product search and intelligent recommendations.",
    status: "Developed",
  },
  {
    number: "02",
    title: "Academy Management SaaS",
    type: "SAAS · WEB DEVELOPMENT",
    description:
      "A platform concept for simplifying student management and academy operations.",
    status: "In progress",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    type: "REACT · FRONTEND",
    description:
      "A personal digital space to showcase my projects, skills and journey.",
    status: "Building",
  },
];

function App() {
  return (
    <>
      <nav className="navbar">
        <a href="#home" className="logo">AS<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">LET'S TALK ↗</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow"></div>

          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              WELCOME TO MY DIGITAL WORLD
            </div>

            <p className="hello">Hello, I'm</p>
            <h1>Asad <span>Sharif.</span></h1>

            <h2>
              Building digital experiences
              <br />
              through <span>technology & creativity.</span>
            </h2>

            <p className="hero-description">
              Exploring web development, artificial intelligence and
              machine learning. Turning ideas into meaningful digital
              experiences.
            </p>

            <div className="hero-actions">
              <a href="#work" className="primary-button">
                EXPLORE MY WORK ↗
              </a>
              <a href="#contact" className="secondary-button">
                GET IN TOUCH
              </a>
            </div>

            <div className="hero-meta">
              <span>BASED IN PAKISTAN</span>
              <span>AI · WEB · TECHNOLOGY</span>
            </div>
          </div>

          <div className="portrait">
            <img
              src="/images/profile.jpg"
              alt="Portrait of Asad Sharif"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <div className="portrait-fallback">
              <div className="portrait-circle">AS</div>
              <p>YOUR PORTRAIT</p>
              <small>Add your photo later</small>
            </div>
            <div className="portrait-caption">
              <span>ASAD SHARIF</span>
              <span>CREATIVE TECHNOLOGIST</span>
            </div>
          </div>

          <a href="#about" className="scroll-link">
            ↓ &nbsp; SCROLL TO DISCOVER
          </a>

          <span className="hero-counter">01 / 04</span>
        </section>

        <section className="section about" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <h2>
            Curious mind.
            <br />
            <span>Creative thinking.</span>
          </h2>

          <div className="about-text">
            <p className="about-lead">
              I believe technology becomes powerful when it solves
              meaningful problems.
            </p>
            <p>
              I'm an aspiring developer interested in building modern
              applications, exploring artificial intelligence and
              learning how technology can create better experiences.
              I enjoy experimenting, developing projects and learning
              something new every day.
            </p>
          </div>
        </section>

        <section className="section projects" id="work">
          <div className="section-label">02 / SELECTED PROJECTS</div>
          <h2>Ideas into <span>reality.</span></h2>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <span className="project-number">{project.number}</span>

                <div className="project-details">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <span className="project-status">{project.status}</span>
                <span className="project-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-label">03 / MY TOOLKIT</div>
          <h2>Learning. Building. <span>Growing.</span></h2>

          <div className="skill-grid">
            {[
              "HTML & CSS",
              "JavaScript",
              "React",
              "Python",
              "Machine Learning",
              "Artificial Intelligence",
              "Git & GitHub",
              "Web Development",
            ].map((skill, index) => (
              <div className="skill" key={skill}>
                <span>0{index + 1}</span>
                {skill}
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="section-label">04 / CONTACT</div>
          <p className="contact-small">HAVE A PROJECT IN MIND?</p>
          <h2>Let's create something <span>great.</span></h2>
          <p className="contact-description">
            I'm open to learning, collaboration and interesting opportunities.
          </p>

          <a href="mailto:your-email@example.com" className="primary-button">
            SAY HELLO ↗
          </a>

          <div className="socials">
            <a href="https://github.com/asadsharif6424-blip" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/asadsharif6424/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">AS<span>.</span></a>
        <p>Designed & built with curiosity.</p>
        <span>© 2026 ASAD SHARIF</span>
      </footer>
       <AICompanion /> 
    </>
  );
}

export default App;
