import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Mail,
  Download,
  Code2,
  Palette,
  Smartphone,
  FileText,
  Users,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  CAPABILITIES,
  NAV_ITEMS,
  PROJECTS,
  SITE_CONFIG,
  SKILLS,
} from "./data/portfolioData";
import SafeImage from "./components/SafeImage";
import ProjectModal from "./components/ProjectModal";
import ContactSection from "./components/ContactSection";
import "./App.css";

const CAPABILITY_ICONS = {
  development: Code2,
  design: Palette,
  responsive: Smartphone,
};

const renderSocialIcon = (type) => {
  if (type === "github") return <Code2 size={19} />;
  if (type === "linkedin") return <Users size={19} />;
  return <ArrowUpRight size={19} />;
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const contactSectionRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleDiscussProject = (subjectText) => {
    setSelectedProject(null);
    setMenuOpen(false);
    contactSectionRef.current?.prefillSubject(subjectText);

    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const reveal = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const hasHeroSocials =
    SITE_CONFIG.socialLinks.length > 0 || Boolean(SITE_CONFIG.contactEmail);

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
          aria-label="Creative Portfolio Home"
        >
          {SITE_CONFIG.brandShort}
          <span>.</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? "nav-links active" : "nav-links"}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-contact" onClick={closeMenu}>
          Let&apos;s Talk <ArrowUpRight size={16} />
        </a>
      </header>

      {/* HERO */}
      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="status-dot" aria-hidden="true"></span>
              CREATIVE FRONTEND SHOWCASE
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              CREATIVE
              <br />
              <span>PORTFOLIO.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Crafting clean, interactive, and meaningful digital experiences
              through thoughtful design and modern frontend engineering.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a href="#work" className="btn-primary">
                Explore Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="btn-secondary">
                Let&apos;s Connect
              </a>
            </motion.div>

            {hasHeroSocials && (
              <div className="social-links">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    {renderSocialIcon(social.type)}
                  </a>
                ))}
                {SITE_CONFIG.contactEmail && (
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    aria-label="Send email"
                  >
                    <Mail size={19} />
                  </a>
                )}
              </div>
            )}
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <SafeImage
              src="/images/hero.jpg"
              alt="Creative frontend workspace"
              className="hero-photo"
              loading="eager"
              fallback={null}
            />

            <motion.div
              className="orbit orbit-one"
              animate={{ rotate: 360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            />

            <motion.div
              className="orbit orbit-two"
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            />

            <motion.div
              className="hero-card"
              whileHover={{ rotate: 0, scale: 1.04 }}
              transition={{ duration: 0.35 }}
            >
              <div className="hero-card-top">
                <span>CREATIVE CRAFT</span>
                <span aria-hidden="true">✳</span>
              </div>

              <div className="hero-symbol">
                {SITE_CONFIG.brandShort}
                <span>.</span>
              </div>

              <p>DESIGN. DEVELOP. CREATE.</p>

              <div className="hero-card-bottom">
                <span>FOCUS</span>
                <strong>WEB &amp; INTERFACES</strong>
              </div>
            </motion.div>

            <motion.div
              className="floating-tag tag-one"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              aria-hidden="true"
            >
              {"<code />"}
            </motion.div>

            <motion.div
              className="floating-tag tag-two"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              aria-hidden="true"
            >
              ✦ CREATIVE
            </motion.div>
          </motion.div>

          <a href="#about" className="scroll-indicator">
            <span aria-hidden="true"></span> SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <motion.div
            className="section-heading"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">01 — ABOUT</p>
            <h2>
              Thoughtful craft behind <span>every detail.</span>
            </h2>
          </motion.div>

          <div className="about-grid">
            <motion.div
              className="about-intro"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="about-big-text">
                Great digital experiences begin with{" "}
                <span>curiosity and clarity.</span>
              </p>
            </motion.div>

            <motion.div
              className="about-details"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p>
                Creative Portfolio highlights modern frontend development
                focused on clean architecture, responsive layouts, and intuitive
                user interfaces across every screen size.
              </p>

              <p>
                Every concept brings together structured visual hierarchy,
                purposeful motion, and maintainable code to turn ideas into
                polished digital products.
              </p>

              <div className="about-stats">
                <div>
                  <h3>03+</h3>
                  <span>FEATURED PROJECTS</span>
                </div>
                <div>
                  <h3>09+</h3>
                  <span>CORE TECHNOLOGIES</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills section" id="skills">
          <motion.div
            className="section-heading"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">02 — CAPABILITIES</p>
            <h2>
              Tools used to <span>create.</span>
            </h2>
          </motion.div>

          <div className="skill-feature-grid">
            {CAPABILITIES.map((item, index) => {
              const IconComponent = CAPABILITY_ICONS[item.id] || Code2;
              return (
                <motion.div
                  className="skill-feature"
                  key={item.id}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -8 }}
                >
                  <IconComponent size={28} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="skills-list">
            {SKILLS.map((skill, index) => (
              <motion.div
                className="skill-item"
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -5, scale: 1.04 }}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="work section" id="work">
          <motion.div
            className="section-heading"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">03 — SELECTED WORK</p>
            <h2>
              Featured <span>projects.</span>
            </h2>
          </motion.div>

          <div className="projects-grid">
            {PROJECTS.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-top">
                  <span>{project.number}</span>
                  <button
                    type="button"
                    className="project-open-btn"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.name}`}
                  >
                    <ArrowUpRight size={20} />
                  </button>
                </div>

                <div
                  className="project-visual"
                  onClick={() => setSelectedProject(project)}
                >
                  <SafeImage
                    src={project.image}
                    alt={`${project.name} interface preview`}
                    className="project-image"
                    fallback={
                      <div className="project-image-fallback" aria-hidden="true">
                        <Layers size={32} strokeWidth={1.25} />
                      </div>
                    }
                  />
                  <div className="project-visual-content">
                    <span>PROJECT {project.number}</span>
                    <h3>{project.name}</h3>
                  </div>
                </div>

                <p className="project-category">{project.category}</p>
                <p className="project-description">{project.description}</p>
                <p className="project-tech">{project.tech}</p>

                <div className="project-actions">
                  <button
                    type="button"
                    className="project-link project-link-primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Details <ArrowUpRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="project-link"
                    onClick={() =>
                      handleDiscussProject(`Project Inquiry: ${project.name}`)
                    }
                  >
                    Discuss Project <Mail size={15} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* RESUME / PORTFOLIO BRIEF */}
        <section className="resume section" id="resume">
          <motion.div
            className="resume-content"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">
              {SITE_CONFIG.resumeUrl ? "04 — RESUME" : "04 — PORTFOLIO BRIEF"}
            </p>

            <h2>
              Want to explore
              <br />
              more <span>details?</span>
            </h2>

            <p>
              {SITE_CONFIG.resumeUrl
                ? "Download the document for a complete overview of capabilities, tools, and project experience."
                : "Request a structured capabilities overview, technical breakdown, or collaboration scope."}
            </p>

            {SITE_CONFIG.resumeUrl ? (
              <a
                href={SITE_CONFIG.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Download Resume <Download size={18} />
              </a>
            ) : (
              <button
                type="button"
                className="btn-primary"
                onClick={() => handleDiscussProject("Portfolio Brief Request")}
              >
                Request Portfolio Brief <ArrowUpRight size={18} />
              </button>
            )}
          </motion.div>

          <motion.div
            className="resume-icon"
            initial={{ opacity: 0, rotate: -15 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            aria-hidden="true"
          >
            {SITE_CONFIG.resumeUrl ? (
              <Download size={68} strokeWidth={1} />
            ) : (
              <FileText size={68} strokeWidth={1} />
            )}
            <span>
              {SITE_CONFIG.resumeUrl ? "RESUME PDF" : "PORTFOLIO BRIEF"}
            </span>
          </motion.div>
        </section>

        {/* CONTACT */}
        <ContactSection ref={contactSectionRef} reveal={reveal} />
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo" aria-label="Creative Portfolio Home">
          {SITE_CONFIG.brandShort}
          <span>.</span>
        </a>

        <p>
          &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. Built with
          React &amp; Vite.
        </p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscuss={(projectName) =>
          handleDiscussProject(`Project Inquiry: ${projectName}`)
        }
      />
    </div>
  );
}

export default App;
