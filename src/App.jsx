import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "Student Management System",
    description:
      "A full-stack application to manage student records with create, view, update and delete operations.",
    stack: ["Java", "Spring Boot", "React", "Oracle"],
    live: "https://student.nagaraju.xyz",
    github: "https://github.com/nagarajugadiboyina",
    featured: true,
  },
  {
    number: "02",
    title: "Employee Management System",
    description:
      "An employee-record management application built to practise REST APIs and frontend-to-backend integration.",
    stack: ["Java", "Spring Boot", "React", "Oracle"],
    live: "",
    github: "https://github.com/nagarajugadiboyina",
  },
  {
    number: "03",
    title: "Teacher Management System",
    description:
      "A CRUD-based application for managing teacher information, with validation and API security practice.",
    stack: ["Java", "Spring Boot", "React", "Oracle"],
    live: "",
    github: "https://github.com/nagarajugadiboyina/TeacherManagement-Backend",
  },
  {
    number: "04",
    title: "Expense Tracker",
    description:
      "A simple application concept for recording and monitoring everyday expenses.",
    stack: ["Java", "Spring Boot", "React"],
    live: "",
    github: "https://github.com/nagarajugadiboyina",
  },
];

const skills = [
  { name: "Java", level: "Core programming" },
  { name: "Spring Boot", level: "REST API development" },
  { name: "React", level: "Frontend development" },
  { name: "Oracle SQL", level: "Database" },
  { name: "HTML & CSS", level: "Web fundamentals" },
  { name: "Git & GitHub", level: "Version control" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">N</span>
          <span>Nagaraju<span className="brand-dot">.</span></span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a
            className="nav-resume"
            href="https://github.com/nagarajugadiboyina"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            GitHub ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> OPEN TO OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Nagaraju<br /><span>Gadiboyina.</span></h1>
            <h2>Java Full Stack Developer</h2>
            <p className="hero-description">
              I build web applications using Java, Spring Boot, React and Oracle.
              I enjoy learning by building practical projects and solving problems.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-ghost" href="#contact">Contact me</a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/nagarajugadiboyina" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/nagaraju-gadiboyina-17287b265/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-card">
              <div className="code-top"><i /><i /><i /><span>developer.java</span></div>
              <div className="code-content">
                <p><b className="purple">public class</b> <b className="yellow">Developer</b> {"{"}</p>
                <p className="indent"><b className="purple">String</b> name = <b className="green">"Nagaraju"</b>;</p>
                <p className="indent"><b className="purple">String</b> role = <b className="green">"Java Developer"</b>;</p>
                <p className="indent"><b className="purple">String[]</b> skills = {"{"}</p>
                <p className="indent2"><b className="green">"Java", "Spring Boot"</b>,</p>
                <p className="indent2"><b className="green">"React", "Oracle"</b></p>
                <p className="indent">{"};"}</p>
                <p className="indent"><b className="purple">boolean</b> learning = <b className="yellow">true</b>;</p>
                <p>{"}"}</p>
              </div>
              <div className="code-footer"><span className="status-pulse" /> Always learning, always building</div>
            </div>
            <div className="floating-tag tag-java">☕ Java</div>
            <div className="floating-tag tag-react">⚛ React</div>
            <div className="floating-tag tag-spring">✦ Spring Boot</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Building skills.<br /><span>Building solutions.</span></h2>
          </div>
          <div className="about-content">
            <p>
              I'm Nagaraju, a Java Full Stack Developer focused on developing
              practical web applications. My work and learning combine backend
              development with Spring Boot, frontend development with React,
              and relational database work with Oracle.
            </p>
            <p>
              I believe in understanding how every layer works together — from
              the database and REST API to the user interface. I'm currently
              strengthening my development skills and looking for an opportunity
              to contribute to a development team.
            </p>
            <div className="education-card">
              <span className="education-icon">⌂</span>
              <div>
                <strong>Master of Computer Applications (MCA)</strong>
                <span>RVR & J.C. College of Engineering · Acharya Nagarjuna University</span>
              </div>
            </div>
            <div className="education-card">
              <span className="education-icon">⌂</span>
              <div>
                <strong>Bachelor of Science (B.Sc.) – MSCS</strong>
                <span>Sri Sai Degree College · Acharya Nagarjuna University</span>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-heading centered">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2>Technologies I <span>work with.</span></h2>
            <p className="section-subtitle">Tools and technologies I use while learning and building full-stack applications.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.name}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{skill.name}</h3>
                <p>{skill.level}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="projects-heading">
            <div className="section-heading">
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Things I've <span>built.</span></h2>
            </div>
            <a className="text-link" href="https://github.com/nagarajugadiboyina" target="_blank" rel="noreferrer">View GitHub profile ↗</a>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.featured ? "project-featured" : ""}`} key={project.number}>
                <div className="project-topline"><span>PROJECT / {project.number}</span><span className="project-symbol">↗</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <div className="project-links">
                  {project.live ? (
                    <a className="project-live" href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>
                  ) : (
                    <span className="coming-soon">Live demo coming soon</span>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer">Source code ↗</a>
                </div>
              </article>
            ))}
          </div>
          <p className="project-note">More projects and improvements are in progress.</p>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div>
              <p className="eyebrow">HAVE AN OPPORTUNITY?</p>
              <h2>Let's build something<br /><span>meaningful together.</span></h2>
              <p className="contact-copy">I'm interested in Java Full Stack Developer opportunities, internships and collaborative projects.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="https://www.linkedin.com/in/nagaraju-gadiboyina-17287b265/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
              <a className="button button-ghost" href="https://github.com/nagarajugadiboyina" target="_blank" rel="noreferrer">Visit GitHub ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">N</span><span>Nagaraju<span className="brand-dot">.</span></span></a>
        <p>Designed and built with React.</p>
        <span>© {new Date().getFullYear()} Nagaraju Gadiboyina</span>
      </footer>
    </>
  );
}

export default App;
