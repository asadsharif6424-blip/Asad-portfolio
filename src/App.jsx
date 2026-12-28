
import { useEffect, useState } from "react";
import AICompanion from "./components/AICompanion";
import ContactWidget from "./components/ContactWidget";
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

const headlines = [
  "Building Intelligent Experiences.",
  "Exploring Artificial Intelligence.",
  "Creating Digital Experiences.",
  "Turning Ideas Into Reality.",
  "Building The Future With Technology.",
];

function App() {
  const [headlineIndex, setHeadlineIndex] = useState(0);

  // CHANGE HEADLINE EVERY 5 SECONDS
  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex(
        (current) => (current + 1) % headlines.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // INTERACTIVE CURSOR GLOW
  useEffect(() => {
    const handleMouseMove = (event) => {
      document.body.style.setProperty(
        "--mouse-x",
        `${event.clientX}px`
      );

      document.body.style.setProperty(
        "--mouse-y",
        `${event.clientY}px`
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // ANIMATE SECTIONS WHEN THEY ENTER THE SCREEN
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const sections = document.querySelectorAll(".animated-section");

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          AS<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          LET'S TALK ↗
        </a>
      </nav>

      <main>
        {/* CINEMATIC HERO */}
        <section className="cinematic-hero" id="home">
          <div className="cinematic-background"></div>
          <div className="cinematic-overlay"></div>

          <div className="cinematic-content">
            <p className="cinematic-eyebrow">
              AI & SOFTWARE ENGINEERING
            </p>

            <h1
              className="hero-animated-title rotating-headline"
              key={headlineIndex}
            >
              {headlines[headlineIndex]}
            </h1>

            <p className="cinematic-description hero-subtitle">
              I'm Asad Sharif, an aspiring developer exploring
              artificial intelligence, software engineering
              and modern web technologies.
            </p>

            <a
              href="#contact"
              className="cinematic-button hero-button-animated"
            >
              WORK WITH ME ↗
            </a>

            <div className="cinematic-meta">
              <span>BASED IN PAKISTAN</span>
              <span>AI · WEB · TECHNOLOGY</span>
            </div>
          </div>

          {/* PORTRAIT */}
          <div className="cinematic-portrait">
            <img
              src="/images/profile.jpg"
              alt="Portrait of Asad Sharif"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="cinematic-bottom-glow"></div>

          <a href="#about" className="cinematic-scroll">
            SCROLL TO DISCOVER ↓
          </a>
        </section>

        {/* ABOUT */}
        <section
          className="section about animated-section"
          id="about"
        >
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

        {/* PROJECTS */}
        <section
          className="section projects animated-section"
          id="work"
        >
          <div className="section-label">02 / SELECTED PROJECTS</div>

          <h2>
            Ideas into <span>reality.</span>
          </h2>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-details">
                  <span className="project-type">
                    {project.type}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>
                </div>

                <span className="project-status">
                  {project.status}
                </span>

                <span className="project-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section
          className="section skills animated-section"
          id="skills"
        >
          <div className="section-label">03 / MY TOOLKIT</div>

          <h2>
            Learning. Building. <span>Growing.</span>
          </h2>

          <div className="skill-grid">
            {[
              "HTML & CSS",
              "Numpy & Pandas",
              "Data Analysis",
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

        {/* CONTACT */}
        <section
          className="contact animated-section"
          id="contact"
        >
          <div className="section-label">04 / CONTACT</div>

          <p className="contact-small">
            HAVE A PROJECT IN MIND?
          </p>

          <h2>
            Let's create something <span>great.</span>
          </h2>

          <p className="contact-description">
            I'm open to learning, collaboration and interesting opportunities.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="primary-button"
          >
            SAY HELLO ↗
          </a>

          <div className="socials">
            <a
              href="https://github.com/asadsharif6424-blip"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/asadsharif6424/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <a href="#home" className="logo">
          AS<span>.</span>
        </a>

        <p>Designed & built with curiosity.</p>

        <span>© 2026 ASAD SHARIF</span>
      </footer>

      {/* PREMIUM CONTACT WIDGET */}
      <ContactWidget />

      {/* NOVA AI CHATBOT */}
      <AICompanion />
    </>
  );
}

export default App;
