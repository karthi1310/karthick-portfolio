import { useEffect, useRef, useState } from "react";
import "./App.css";

const skills = [
  "Python", "Django", "React.js", "JavaScript", "MySQL", "HTML", "CSS", "Git", "GitHub", "REST API", "Postman", "MySQL Workbench"
];

const projects = [
  {
    number: "01",
    title: "Expense Tracking Application",
    tech: "MERN Stack",
    description: "A full-stack expense tracking application for managing daily expenses and financial records.",
    tags: ["React", "MongoDB", "Context API", "Tailwind CSS"]
  },
  {
    number: "02",
    title: "E-Commerce Management System",
    tech: "SQL / MySQL",
    description: "A relational database solution for products, customers, orders, payments and reporting.",
    tags: ["MySQL", "JOINs", "Subqueries", "Views"]
  },
  {
    number: "03",
    title: "To-Do List Management App",
    tech: "Python / Django",
    description: "A lightweight task management application for creating, completing and deleting daily tasks.",
    tags: ["Python", "Django", "CRUD", "Responsive UI"]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const imageRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleImageMove = (event) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -16;
    imageRef.current.style.setProperty("--rx", `${y}deg`);
    imageRef.current.style.setProperty("--ry", `${x}deg`);
  };

  const resetImage = () => {
    imageRef.current?.style.setProperty("--rx", "0deg");
    imageRef.current?.style.setProperty("--ry", "0deg");
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <header className="topbar">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Go home">
          KS<span>.</span>
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {["home", "about", "skills", "experience", "projects", "contact"].map(item => (
            <button key={item} className={activeSection === item ? "active" : ""} onClick={() => scrollTo(item)}>
              {item}
            </button>
          ))}
        </nav>
        <div className="top-actions">
          <button className="theme-btn" onClick={() => setDarkMode(v => !v)} aria-label="Toggle theme">
            {darkMode ? "☼" : "☾"}
          </button>
          <button className="menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">☰</button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="availability"><span /> Available for opportunities</div>
              <p className="kicker">PYTHON FULL STACK DEVELOPER</p>
              <h1>Hi, I'm <span>Karthick.</span><br />I build <em>digital experiences.</em></h1>
              <p className="hero-lead">Python, Django, React.js and MySQL developer focused on building clean, responsive and practical web applications.</p>
              <div className="hero-actions">
                <button className="btn primary" onClick={() => scrollTo("projects")}>Explore my work <span>↗</span></button>
                <a className="btn ghost" href="mailto:smkarthi2003@gmail.com">Let's talk <span>→</span></a>
              </div>
              <div className="quick-stats">
                <div><strong>Full Stack</strong><span>Development</span></div>
                <div><strong>Python</strong><span>Backend</span></div>
                <div><strong>React</strong><span>Frontend</span></div>
              </div>
            </div>

            <div className="portrait-stage">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit-dot dot-one" />
              <div className="orbit-dot dot-two" />
              <div className="code-pill pill-one">&lt;Python /&gt;</div>
              <div className="code-pill pill-two">React.js</div>
              <div
                ref={imageRef}
                className="portrait-wrap"
                onMouseMove={handleImageMove}
                onMouseLeave={resetImage}
              >
                <div className="portrait-ring" />
                <img src="/profile.webp" alt="Karthick profile" className="portrait" />
              </div>
              <div className="portrait-caption"><span>01</span> Developer / Creator</div>
            </div>
          </div>
          <button className="scroll-hint" onClick={() => scrollTo("about")}>Scroll to explore ↓</button>
        </section>

        <section id="about" className="section-pad section">
          <div className="section-label">01 — ABOUT</div>
          <div className="section-grid">
            <div><h2>Turning ideas into <span>useful software.</span></h2></div>
            <div className="section-copy">
              <p>I am a Python Full Stack Developer with hands-on experience across frontend, backend and database development.</p>
              <p>I enjoy creating responsive interfaces, building backend functionality, working with APIs and designing reliable database solutions.</p>
              <div className="mini-cards">
                <div><b>01</b><span>Clean UI</span></div>
                <div><b>02</b><span>Scalable APIs</span></div>
                <div><b>03</b><span>SQL & Data</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad section tinted">
          <div className="section-label">02 — SKILLS</div>
          <div className="section-head-row"><h2>My <span>toolkit.</span></h2><p>Technologies I use to turn concepts into working products.</p></div>
          <div className="skills-grid">
            {skills.map((skill, i) => <div className="skill" key={skill}><small>{String(i + 1).padStart(2, "0")}</small><strong>{skill}</strong><span>↗</span></div>)}
          </div>
        </section>

        <section id="experience" className="section-pad section">
          <div className="section-label">03 — EXPERIENCE</div>
          <div className="experience-list">
            <article className="experience-card"><div className="exp-year">APR 2026<br />PRESENT</div><div><h3>Python Full Stack Developer</h3><h4>BDreamz Global Solutions Pvt. Ltd.</h4><p>Developed and maintained web applications using Python, Django, React.js, HTML, CSS and MySQL. Integrated REST APIs, database operations and frontend components while debugging and improving applications.</p></div><span className="exp-arrow">↗</span></article>
            <article className="experience-card"><div className="exp-year">FEB 2026</div><div><h3>Python Developer — Intern</h3><h4>Kmine IT Solution</h4><p>Assisted with Python application development, MySQL database operations, CRUD functionality, database queries and Git/GitHub based source-code management.</p></div><span className="exp-arrow">↗</span></article>
          </div>
        </section>

        <section id="projects" className="section-pad section tinted">
          <div className="section-label">04 — SELECTED WORK</div>
          <div className="section-head-row"><h2>Things I've <span>built.</span></h2><p>Selected projects from my development journey.</p></div>
          <div className="projects-grid">
            {projects.map(project => <article className="project-card" key={project.number}><div className="project-top"><span>{project.number}</span><span>{project.tech}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button onClick={() => scrollTo("contact")} className="project-link">Discuss project <span>↗</span></button></article>)}
          </div>
        </section>

        <section id="contact" className="contact section-pad">
          <div className="contact-card">
            <div className="section-label">05 — CONTACT</div>
            <h2>Let's build something <span>great.</span></h2>
            <p>Open to Python Full Stack Developer opportunities, projects and professional collaborations.</p>
            <a href="mailto:smkarthi2003@gmail.com" className="email-link">smkarthi2003@gmail.com <span>↗</span></a>
            <div className="contact-meta"><span>Chennai, India</span><span>+91 8825685143</span><span>Python • Django • React</span></div>
          </div>
        </section>
      </main>

      <footer><span>© 2026 Karthick S.</span><span>Designed & built with React.js</span><button onClick={() => scrollTo("home")}>Back to top ↑</button></footer>
    </div>
  );
}

export default App;
