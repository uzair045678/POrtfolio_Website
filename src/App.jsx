import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Gamepad2,
  Code2,
  Cpu,
  Box,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiFiverr, SiUpwork } from "react-icons/si";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "./Hero.jsx";
import LazyVideo from "./LazyVideo.jsx";
import ProjectModal from "./ProjectModal.jsx";
import useProjectRoute from "./useProjectRoute.js";
import { projectList, featuredProjects, getProject } from "./projects.js";

const skills = [
  { icon: <Gamepad2 />, title: "Engines & Languages", items: ["Unity (2D/3D, AR, VR)", "Unreal Engine (BP, C++)", "C#", "C++", "Python"] },
  { icon: <Cpu />, title: "XR & Networking", items: ["Photon / Mirror", "Netcode for GameObjects", "Firebase", "Vuforia", "XR Toolkit", "AR Foundation", "Meta XR SDK"] },
  { icon: <Box />, title: "Concepts & Tools", items: ["OOP", "Multiplayer Networking", "Client-Server Arch", "Git / GitHub", "GitLab", "Jira", "Blender", "Figma"] },
  { icon: <Code2 />, title: "VR / AR Development", items: ["VR Development", "AR Development", "XR Interaction", "3D Simulation", "WebAR"] },
];

export default function App() {
  const { activeProject, openProject, closeProject } = useProjectRoute();

  return (
    <>
      <main>
        <style>{css}</style>
        <Navbar />
        <Hero />
        <WhoIAm />
        <FeaturedProjects onOpen={openProject} />
        <Portfolio onOpen={openProject} />
        <Skills />
        <Contact />
        <Footer />
      </main>
      <ProjectModal
        project={activeProject}
        onClose={closeProject}
        onNavigate={openProject}
      />
    </>
  );
}

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "portfolio", label: "Portfolio" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <a href="#home" className="logo">Uzair Ahmad<span> - Portfolio</span></a>
      <nav aria-label="Primary navigation">
        {navLinks.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "true" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}

function WhoIAm() {
  return (
    <section id="about" className="section about">
      <p className="label">ABOUT</p>
      <h2 className="sectionTitle">Who <span>I Am</span></h2>
      <div className="aboutGrid">
        <div className="aboutCard large">
          <p>
            I'm an XR &amp; Software Developer with 3+ years of experience building interactive applications, simulations, and real-time systems using Unity and Unreal Engine. I enjoy solving practical problems by combining existing technologies, APIs, networking, and immersive interfaces into complete working solutions.
          </p>
          <div className="contactLine"><Mail size={16} /> <a className="contactLink" href="mailto:uzair12ahmad34@gmail.com">uzair12ahmad34@gmail.com</a></div>
          <div className="contactLine"><Phone size={16} /> <a className="contactLink" href="tel:+923341574422">+92-3341574422</a></div>
          <div className="contactLine"><MapPin size={16} /> Islamabad, Pakistan</div>
          <div className="contactLine">
            <a href="https://www.linkedin.com/in/uzair-ahmad-mirza-b939a21a2/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)" }}>LinkedIn</a>
            <span style={{ color: "var(--muted)" }}> / </span>
            <a href="https://github.com/uzair045678" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)" }}>GitHub</a>
            <span style={{ color: "var(--muted)" }}> / </span>
            <a href="https://www.fiverr.com/insightpro_862?public_mode=AD" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)" }}>Fiverr</a>
            <span style={{ color: "var(--muted)" }}> / </span>
            <a href="https://www.upwork.com/freelancers/~01316287666907ead0?mp_source=share" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cyan)" }}>Upwork</a>
          </div>
        </div>
        <div className="aboutSide">
          <Stat icon={<Briefcase />} value="3+" label="Years Experience" />
          <Stat icon={<Code2 />} value="20+" label="Projects Completed" />
          <Stat small icon={<MapPin />} value="Islamabad" label="Pakistan" />
          <Stat small icon={<Cpu />} value="XR / AR / VR" label="Focus Areas" />
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label, small = false }) {
  return <div className={`stat${small ? " statSmall" : ""}`}><span>{icon}</span><h3>{value}</h3><p>{label}</p></div>;
}

function Skills() {
  return (
    <section id="skills" className="section skills">
      <p className="label">EXPERTISE</p>
      <h2 className="sectionTitle">Technical <span>Skills</span></h2>
      <div className="skillsGrid">
        {skills.map((skill) => (
          <div className="skillCard" key={skill.title}>
            <h3><span>{skill.icon}</span>{skill.title}</h3>
            <div className="skillTags">
              {skill.items.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const portfolioTags = [
  "All",
  ...new Set(projectList.flatMap((project) => project.tags)),
];

function Portfolio({ onOpen }) {
  const [activeTag, setActiveTag] = useState("All");

  // Deep link: /?filter=Unity opens the portfolio pre-filtered and scrolled
  // into view. Read in an effect (not during render) so the prerendered HTML
  // still hydrates with "All" first — same pattern as useProjectRoute.
  useEffect(() => {
    const sync = () => {
      const filter = new URLSearchParams(window.location.search).get("filter");
      if (!filter || filter === "All" || !portfolioTags.includes(filter)) return;
      setActiveTag(filter);
      // Instant, not smooth: the card layout animation cancels a smooth scroll.
      document.getElementById("portfolio")?.scrollIntoView({ behavior: "instant", block: "start" });
    };
    sync();
  }, []);

  const selectTag = (tag) => {
    setActiveTag(tag);
    const url = new URL(window.location.href);
    if (tag === "All") url.searchParams.delete("filter");
    else url.searchParams.set("filter", tag);
    window.history.replaceState(window.history.state, "", url);
  };

  const visibleProjects = activeTag === "All"
    ? projectList
    : projectList.filter((project) => project.tags.includes(activeTag));

  return (
    <section id="portfolio" className="section portfolio">
      <p className="label">PORTFOLIO</p>
      <h2 className="sectionTitle">Portfolio <span>Projects</span></h2>
      <div className="categoryFilters" role="group" aria-label="Filter portfolio projects by category">
        {portfolioTags.map((tag) => (
          <button
            className={`categoryFilter${activeTag === tag ? " active" : ""}`}
            type="button"
            aria-pressed={activeTag === tag}
            onClick={() => selectTag(tag)}
            key={tag}
          >
            {tag}
          </button>
        ))}
      </div>
      <motion.div className="projectGrid" layout>
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.div
              className="projectGridItem"
              key={project.slug}
              layout
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <ProjectCard project={project} onOpen={onOpen} />
            </motion.div>
          ))}
        </AnimatePresence>
        {activeTag === "All" && visibleProjects.length % 3 !== 0 && (
          <a
            className="projectMoreTile"
            href="https://github.com/uzair045678"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="moreTileLabel">GITHUB</span>
            <strong>More projects on GitHub</strong>
            <span>Browse repositories and code.</span>
            <em>github.com/uzair045678 <ArrowRight size={16} /></em>
          </a>
        )}
      </motion.div>
    </section>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="projectCard">
      <div className="projectMedia">
        {project.video ? (
          <LazyVideo src={project.video} poster={project.image} title={project.title} />
        ) : (
          <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
        )}
      </div>
      {project.category ? <span className="projectTypeBadge">{project.category}</span> : null}
      <h3>{project.title}</h3>
      <p className="projectCardDesc">{project.desc}</p>
      <div className="tags" aria-label="Project technologies">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <span className="viewProject" aria-hidden="true">
        Read case study <ArrowRight />
      </span>
      <button
        className="cardHitArea"
        type="button"
        aria-haspopup="dialog"
        aria-label={`View project: ${project.title}`}
        onClick={() => onOpen(project.slug)}
      />
    </article>
  );
}

function FeaturedProjects({ onOpen }) {
  return (
    <section className="section featured">
      <p className="label">FEATURED</p>
      <h2 className="sectionTitle">Featured <span>Projects</span></h2>
      <div className="videoGrid">
        {featuredProjects.map((slug) => {
          const project = getProject(slug);
          if (!project) return null;
          return (
            <motion.article
              className="videoCard"
              key={project.slug}
              initial={{ scale: 0.96 }}
              whileInView={{ scale: 1 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <div className="videoBox">
                {project.video ? (
                  <LazyVideo src={project.video} poster={project.image} title={project.title} />
                ) : (
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                )}
              </div>
              {project.category ? <span className="projectTypeBadge">{project.category}</span> : null}
              <h3>{project.title}</h3>
              <p className="projectCardDesc">{project.desc}</p>
              <div className="tags" aria-label="Project technologies">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <span className="viewProject" aria-hidden="true">
                Read case study <ArrowRight />
              </span>
              <button
                className="cardHitArea"
                type="button"
                aria-haspopup="dialog"
                aria-label={`View project: ${project.title}`}
                onClick={() => onOpen(project.slug)}
              />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

const CONTACT_EMAIL = "uzair12ahmad34@gmail.com";

function Contact() {
  const [status, setStatus] = useState("idle");
  const [mailtoHref, setMailtoHref] = useState(`mailto:${CONTACT_EMAIL}`);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Pre-fill an email draft so a failed request never loses what was typed.
    const contactLines = [data.name, data.email, data.phone].filter(Boolean).join("\n");
    const body = contactLines ? `${data.message}\n\n${contactLines}` : String(data.message || "");
    const subject = data.subject || "Portfolio enquiry";
    setMailtoHref(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setStatus("sending");

    try {
      // FormSubmit's AJAX endpoint sometimes stalls; 10s cap so the form
      // fails into the email fallback instead of hanging on "Sending…".
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: "New portfolio contact message",
        }),
        signal: AbortSignal.timeout(10000),
      });
      // FormSubmit can answer 200 with { success: "false" } when it rejects a submission.
      const result = await response.json().catch(() => ({}));
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || "Form submission failed");
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section contact">
      <p className="label">CONTACT</p>
      <h2 className="sectionTitle">Contact <span>Me</span></h2>
      <p className="contactIntro">Have a project or role in mind? Send a message and I'll get back to you.</p>
      <form className="contactForm" action={`https://formsubmit.co/${CONTACT_EMAIL}`} method="POST" onSubmit={submit}>
        <div className="inputGroup">
          <label className="srOnly" htmlFor="contact-name">Full name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Full Name" required />
          <label className="srOnly" htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Email Address" required />
          <label className="srOnly" htmlFor="contact-phone">Phone number</label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone Number" />
          <label className="srOnly" htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" type="text" placeholder="Subject" />
        </div>
        <div className="messageGroup">
          <label className="srOnly" htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" name="message" placeholder="Your Message" required />
          <button className="btn primary" type="submit" disabled={status === "sending"}><Send size={16} /> {status === "sending" ? "Sending…" : "Send Message"}</button>
          {status === "success" && <p className="formStatus" role="status">Message sent successfully.</p>}
          {status === "error" && (
            <p className="formStatus error" role="alert">
              Message could not be sent. Please try again or <a href={mailtoHref}>email me directly</a> ({CONTACT_EMAIL}).
            </p>
          )}
        </div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <Socials />
      <nav className="footerLinks" aria-label="Footer navigation">
        <a href="#home">Home</a>
        <a href="#about">About Me</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <p>© Uzair Ahmad Mirza | All Rights Reserved</p>
    </footer>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href="https://linkedin.com/in/uzair-ahmad-mirza-b939a21a2" target="_blank" rel="noopener noreferrer" aria-label="Uzair Ahmad Mirza on LinkedIn"><FaLinkedin size={26} aria-hidden="true" /></a>
      <a href="https://github.com/uzair045678" target="_blank" rel="noopener noreferrer" aria-label="Uzair Ahmad Mirza on GitHub"><FaGithub size={26} aria-hidden="true" /></a>
      <a href="https://www.fiverr.com/insightpro_862?public_mode=AD" target="_blank" rel="noopener noreferrer" aria-label="Uzair Ahmad Mirza on Fiverr"><SiFiverr size={26} aria-hidden="true" /></a>
      <a href="https://www.upwork.com/freelancers/~01316287666907ead0?mp_source=share" target="_blank" rel="noopener noreferrer" aria-label="Uzair Ahmad Mirza on Upwork"><SiUpwork size={26} aria-hidden="true" /></a>
    </div>
  );
}

const css = `
:root {
  --bg: #050505;
  --card: #111;
  --card2: #151515;
  --text: #fff;
  --muted: #b9b9b9;
  --cyan: #00fff0;
  --purple: #8f4dff;
  --border: rgba(0,255,240,.35);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--text); font-family: Inter, Arial, sans-serif; }
a { color: inherit; text-decoration: none; }
.section { padding: 90px 12%; scroll-margin-top: 100px; }
.srOnly { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible { outline: 3px solid var(--cyan); outline-offset: 4px; }
.label { color: var(--cyan); letter-spacing: 3px; font-size: 12px; text-align: center; margin: 0 0 8px; }
.sectionTitle { text-align: center; font-size: clamp(36px, 5vw, 64px); margin: 0 0 55px; line-height: 1; }
.sectionTitle span, .logo span, .hero h1 span, .hero h2 span { color: var(--cyan); text-shadow: 0 0 30px rgba(0,255,240,.55); }
.navbar { position: sticky; top: 0; z-index: 20; display: flex; justify-content: space-between; align-items: center; padding: 24px 12%; background: rgba(5,5,5,.94); border-bottom: 1px solid rgba(255,255,255,.05); }
.logo { font-size: 28px; font-weight: 800; }
nav { display: flex; gap: 34px; }
nav a { min-height: 44px; padding: 8px 4px; display: inline-flex; align-items: center; font-size: 15px; transition: .3s; }
nav a:hover, nav a:focus-visible { color: var(--cyan); }
nav a.active { color: var(--cyan); position: relative; }
nav a.active::after { content: ""; position: absolute; left: 0; right: 0; bottom: 6px; height: 2px; border-radius: 2px; background: var(--cyan); box-shadow: 0 0 12px var(--cyan); }
.hero { min-height: 80vh; display: grid; grid-template-columns: 1.05fr .95fr; gap: 80px; align-items: center; }
.hero h1 { font-size: clamp(44px, 6vw, 78px); margin: 0; }
.hero h2 { font-size: clamp(26px, 4vw, 42px); margin: 8px 0 20px; }
.typeCursor { color: var(--cyan); font-weight: 400; animation: caretBlink 1s step-end infinite; }
@keyframes caretBlink { 50% { opacity: 0; } }
.hero p { max-width: 650px; color: #d4d4d4; line-height: 1.8; font-weight: 500; font-size: 17px; }
.heroImageWrap { position: relative; justify-self: center; width: min(430px, 100%, 82vw); aspect-ratio: 1; border-radius: 50%; padding: 7px; background: var(--cyan); box-shadow: 0 0 38px rgba(0,255,240,.7); }
.openToWorkBadge { position: absolute; top: 18px; right: 18px; z-index: 3; display: inline-flex; align-items: center; gap: 10px; padding: 11px 20px; border: 2px solid var(--cyan); border-radius: 999px; background: var(--cyan); color: #050505; box-shadow: 0 0 28px rgba(0,255,240,.55); font-size: 17px; font-weight: 800; line-height: 1.2; letter-spacing: .4px; white-space: nowrap; }
.openToWorkDot { width: 12px; height: 12px; flex-shrink: 0; border-radius: 50%; background: #050505; box-shadow: 0 0 0 4px rgba(5,5,5,.12); }
.heroCanvasWrap { position: relative; width: 100%; height: 100%; border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 50% 32%, rgba(0,255,240,.30), rgba(0,255,240,.06) 58%, transparent 76%); }
.heroCanvasWrap canvas { display: block; width: 100% !important; height: 100% !important; }
.heroFallbackImg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: center bottom; transition: opacity 0.6s; z-index: 1; }
.heroFallbackImg.loaded { opacity: 0; pointer-events: none; }
.heroCanvasInner { width: 100%; height: 100%; opacity: 0; transition: opacity 0.6s; }
.heroCanvasInner.loaded { opacity: 1; }
.heroCanvasLayer { width: 100%; height: 100%; }
.socials { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin: 28px 0; }
.socials a { width: 52px; height: 52px; display: grid; place-items: center; border: 2px solid var(--cyan); border-radius: 50%; color: var(--cyan); transition: .3s; }
.socials a:hover { background: var(--cyan); color: #000; box-shadow: 0 0 25px var(--cyan); transform: translateY(-4px); }
.buttons { display: flex; gap: 14px; flex-wrap: wrap; }
.btn { border: 1px solid var(--cyan); border-radius: 999px; padding: 13px 28px; font-weight: 800; letter-spacing: 1px; display: inline-flex; gap: 8px; align-items: center; justify-content: center; cursor: pointer; }
.primary { background: var(--cyan); color: #000; box-shadow: 0 0 25px rgba(0,255,240,.65); }
.outline { color: var(--cyan); background: transparent; }
.about { background: #080808; }
.aboutGrid { display: grid; grid-template-columns: 1.45fr 1fr; gap: 22px; max-width: 1050px; margin: auto; }
.aboutGrid > * { min-width: 0; }
.aboutSide { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 22px; min-width: 0; }
.stat.statSmall { padding: 22px 12px; }
.stat.statSmall h3 { font-size: 21px; letter-spacing: .2px; white-space: nowrap; }
.aboutCard, .stat, .skillCard, .projectCard, .videoCard { background: linear-gradient(145deg, var(--card), #0b0b0b); border: 1px solid rgba(255,255,255,.1); border-radius: 16px; }
.aboutCard.large { padding: 32px; }
.aboutCard p { color: var(--muted); line-height: 1.8; }
.contactLine { margin-top: 16px; padding: 12px 14px; background: var(--card2); border-radius: 8px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 10px; align-items: center; overflow-wrap: anywhere; font-size: 14px; }
.contactLine svg { flex: 0 0 auto; color: var(--cyan); }
.contactLink { color: var(--text); text-decoration: underline; text-decoration-color: rgba(0,255,240,.45); text-underline-offset: 3px; transition: color .2s; }
.contactLink:hover { color: var(--cyan); }
.stat { min-height: 150px; display: grid; place-items: center; text-align: center; padding: 22px; }
.stat span { width: 42px; height: 42px; border-radius: 10px; background: rgba(0,255,240,.12); color: var(--cyan); display: grid; place-items: center; }
.stat h3 { font-size: 30px; margin: 10px 0 0; }
.stat p { margin: 4px 0 0; color: var(--muted); }
.skillsGrid, .projectGrid, .videoGrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px; }
.skillCard { padding: 28px; }
.skillCard h3 { display: flex; align-items: center; gap: 14px; margin-top: 0; }
.skillCard h3 span { color: var(--cyan); width: 42px; height: 42px; display: grid; place-items: center; background: rgba(0,255,240,.1); border-radius: 12px; }
.skillTags, .tags { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
.skillTags span, .tags span { background: #1c1c1c; border: 1px solid rgba(255,255,255,.09); border-radius: 7px; padding: 9px 13px; color: var(--muted); font-size: 14px; }
.portfolio { background: #101010; }
.categoryFilters { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin: -20px auto 36px; }
.categoryFilter { flex: 0 0 auto; min-height: 42px; padding: 10px 20px; border: 1px solid rgba(255,255,255,.14); border-radius: 999px; background: #191919; color: var(--muted); font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; transition: background-color .25s, border-color .25s, color .25s, box-shadow .25s, transform .25s; }
.categoryFilter:hover { color: var(--text); border-color: var(--border); transform: translateY(-2px); }
.categoryFilter.active { background: var(--cyan); border-color: var(--cyan); color: #050505; box-shadow: 0 0 22px rgba(0,255,240,.28); }
.projectGrid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.projectGridItem { display: block; height: 100%; min-width: 0; }
.projectCard, .videoCard { padding: 28px; transition: .3s; }
.projectCard { height: 100%; }
.projectCard, .videoCard { position: relative; display: flex; flex-direction: column; align-items: stretch; text-align: left; }
.cardHitArea { position: absolute; inset: 0; z-index: 1; border: 0; border-radius: inherit; padding: 0; background: transparent; cursor: pointer; }
.cardHitArea:focus-visible { outline: 3px solid var(--cyan); outline-offset: 4px; }
.projectCard:hover, .videoCard:hover { transform: translateY(-8px); border-color: var(--border); box-shadow: 0 0 25px rgba(0,255,240,.12); }
.projectCard img, .videoBox img { transition: transform .35s ease; }
.projectCard:hover img, .videoCard:hover .videoBox img { transform: scale(1.06); }
.videoPlaceholder .videoThumb { transition: transform .35s ease, filter .3s; }
.videoPlaceholder:hover .videoThumb { transform: scale(1.06); filter: brightness(.5); }
/* Keeps the inline play button above the stretched card hit area. */
.projectCard .videoPlaceholder, .projectCard video, .videoCard .videoBox { position: relative; z-index: 2; }
.projectCard img, .projectCard .videoPlaceholder { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; border: 1px solid var(--border); }
.projectCard video { width: 100%; border-radius: 12px; border: 1px solid var(--border); }
.projectCard h3, .videoCard h3 { font-size: clamp(24px, 1.9vw, 27px); margin: 16px 0 14px; line-height: 1.2; min-height: 2.4em; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; transition: color .3s; }
.projectCard:hover h3, .videoCard:hover h3 { color: var(--cyan); }
.projectMedia { position: relative; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; }
.projectMedia:has(> video) { aspect-ratio: auto; }
.projectTypeBadge { align-self: flex-start; display: inline-block; max-width: 100%; margin-top: 20px; padding: 6px 12px; border: 1px solid rgba(0,255,240,.35); border-radius: 14px; background: rgba(0,255,240,.07); color: var(--cyan); font-size: 10.5px; font-weight: 800; letter-spacing: 1.4px; line-height: 1.4; text-transform: uppercase; white-space: normal; text-align: left; }
.projectCard p, .videoCard p { color: var(--muted); line-height: 1.6; }
/* Card descriptions stay at three lines; the full case study lives in the modal. */
.projectCardDesc { margin: 0; font-size: 15.5px; line-height: 1.6; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; min-height: 4.8em; }
.projectCard .tags, .videoCard .tags { margin: 22px 0; }
.viewProject { display: inline-flex; align-items: center; gap: 8px; margin-top: auto; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.08); color: var(--cyan); font-size: 14.5px; font-weight: 700; letter-spacing: .4px; }
.viewProject svg { width: 17px; height: 17px; transition: transform .3s; }
.projectCard:hover .viewProject svg, .videoCard:hover .viewProject svg { transform: translateX(4px); }
.projectMoreTile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 32px; border: 1px dashed rgba(0,255,240,.3); border-radius: 16px; text-align: center; color: var(--text); transition: .3s; }
.projectMoreTile:hover { border-color: var(--cyan); background: rgba(0,255,240,.04); box-shadow: 0 0 25px rgba(0,255,240,.12); }
.projectMoreTile strong { font-size: 20px; }
.projectMoreTile > span:not(.moreTileLabel) { color: var(--muted); font-size: 14px; line-height: 1.6; }
.projectMoreTile em { display: inline-flex; align-items: center; gap: 8px; margin-top: 4px; color: var(--cyan); font-style: normal; font-weight: 700; font-size: 14px; letter-spacing: .3px; }
.moreTileLabel { color: var(--cyan); font-size: 12px; font-weight: 700; letter-spacing: 3px; }
.modalBackdrop { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: 5vh 4vw; background: rgba(0,0,0,.82); backdrop-filter: blur(8px); }
.modalPanel { position: relative; display: flex; flex-direction: column; width: min(1250px, 88vw); max-height: 90vh; background: linear-gradient(160deg, #121212, #080808); border: 1px solid var(--border); border-radius: 20px; box-shadow: 0 0 60px rgba(0,255,240,.14); overflow: hidden; }
.modalClose { position: absolute; top: 14px; right: 14px; z-index: 2; width: 44px; height: 44px; display: grid; place-items: center; background: rgba(5,5,5,.75); border: 1px solid var(--border); border-radius: 50%; color: var(--cyan); cursor: pointer; transition: .25s; }
.modalClose:hover { background: var(--cyan); color: #000; transform: rotate(90deg); }
.modalScroll { overflow-y: auto; overscroll-behavior: contain; padding: 44px clamp(20px, 4vw, 52px) 36px; scrollbar-width: thin; scrollbar-color: rgba(0,255,240,.35) transparent; }
.modalScroll::-webkit-scrollbar { width: 8px; }
.modalScroll::-webkit-scrollbar-track { background: transparent; }
.modalScroll::-webkit-scrollbar-thumb { background: rgba(0,255,240,.32); border-radius: 999px; }
.modalScroll::-webkit-scrollbar-thumb:hover { background: rgba(0,255,240,.55); }
.modalHeader h2 { font-size: clamp(30px, 3.8vw, 46px); margin: 0 0 14px; line-height: 1.15; padding-right: 56px; }
.modalHeader .projectTypeBadge { margin: 0 56px 14px 0; max-width: calc(100% - 56px); }
.modalDesc { color: var(--muted); line-height: 1.7; font-size: 19px; margin: 0; max-width: 78ch; }
.modalHero { margin: 30px 0 6px; }
.modalHero > img { display: block; width: auto; height: auto; max-width: 100%; max-height: 80vh; margin: 0 auto; border-radius: 14px; border: 1px solid var(--border); background: #000; }
.modalHero .videoPlaceholder { width: 100%; aspect-ratio: 16 / 9; border-radius: 14px; border: 1px solid var(--border); background: #000; }
.modalHero video { width: 100%; border-radius: 14px; border: 1px solid var(--border); background: #000; }
.modalSection { margin-top: 34px; padding-top: 28px; border-top: 1px solid rgba(255,255,255,.08); }
.modalSectionTitle { font-size: 16px; letter-spacing: 2.5px; text-transform: uppercase; color: var(--cyan); margin: 0 0 14px; }
.modalSection p { color: var(--muted); line-height: 1.8; font-size: 18px; margin: 0; max-width: 82ch; }
.modalList { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; max-width: 82ch; }
.modalList li { position: relative; padding-left: 28px; color: var(--muted); line-height: 1.7; font-size: 18px; }
.modalList li::before { content: ""; position: absolute; left: 0; top: .66em; width: 10px; height: 10px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 10px rgba(0,255,240,.7); }
.modalSubTitle { font-size: 17px; font-weight: 700; letter-spacing: .4px; color: #fff; margin: 24px 0 14px; }
.modalMeta { display: grid; gap: 1px; margin: 26px 0 0; padding: 0; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.08); border-radius: 12px; overflow: hidden; }
.modalMetaRow { display: grid; grid-template-columns: minmax(104px, 170px) 1fr; gap: 18px; padding: 15px 20px; background: #0d0d0d; }
.modalMetaRow dt { margin: 0; color: var(--cyan); font-size: 14px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; padding-top: 3px; }
.modalMetaRow dd { margin: 0; color: #e8e8e8; font-size: 17px; line-height: 1.6; }
.modalFlow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 20px 0 0; padding: 0; list-style: none; }
.modalFlowGroup + .modalFlowGroup { margin-top: 26px; }
.modalFlowGroup > .modalSubTitle { margin: 0 0 12px; }
.modalFlowGroup > .modalSubTitle + .modalFlow { margin-top: 0; }
.modalFlowStep { display: inline-flex; align-items: center; gap: 8px; }
.modalFlowChip { display: inline-flex; align-items: center; padding: 11px 18px; border: 1px solid rgba(0,255,240,.35); border-radius: 9px; background: rgba(0,255,240,.07); color: #e8fbfa; font-size: 15px; font-weight: 600; white-space: nowrap; }
.modalFlowArrow { color: var(--cyan); flex: none; width: 18px; height: 18px; opacity: .75; }
.modalTail { margin-top: 34px; padding-top: 28px; border-top: 1px solid rgba(255,255,255,.08); }
.modalTail .modalHero { margin: 0; }
.modalTail .tags { margin-top: 24px; }
/* Modal tag chips are bumped locally; .tags is shared with the Skills grid. */
.modalHeader .tags span, .modalTail .tags span { font-size: 15px; padding: 10px 15px; }
.modalGallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.modalArchitectureGallery { grid-template-columns: minmax(0, 1fr); margin-top: 22px; }
.modalArchitectureGallery .modalFigure { padding: 12px; border: 1px solid rgba(255,255,255,.1); border-radius: 14px; background: #050505; }
.modalFigure { margin: 0; }
.modalFigure img, .modalFigure video { width: 100%; border-radius: 12px; border: 1px solid rgba(255,255,255,.1); background: #000; }
.modalFigure figcaption { margin-top: 10px; color: var(--muted); font-size: 15px; }
.modalLinks { display: flex; flex-wrap: wrap; gap: 12px; }
.modalLink { display: inline-flex; align-items: center; gap: 9px; min-height: 48px; padding: 13px 22px; background: #1c1c1c; border: 1px solid var(--border); border-radius: 10px; color: var(--cyan); font-weight: 700; font-size: 16px; transition: .25s; }
.modalLink:hover { background: rgba(0,255,240,.12); }
.modalNav { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-top: 34px; padding-top: 26px; border-top: 1px solid rgba(255,255,255,.08); }
.modalNavBtn { display: inline-flex; align-items: center; gap: 10px; max-width: 46%; padding: 13px 18px; background: #1a1a1a; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; color: var(--text); font: inherit; font-size: 16px; text-align: left; cursor: pointer; transition: .25s; }
.modalNavBtn.next { text-align: right; }
.modalNavBtn:hover { border-color: var(--border); color: var(--cyan); }
.modalNavBtn span { display: flex; flex-direction: column; min-width: 0; }
.modalNavBtn small { color: var(--muted); font-size: 12px; letter-spacing: 2px; text-transform: uppercase; }
.modalNavBtn svg { flex: 0 0 auto; width: 20px; height: 20px; }
.modalNavBtn span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.featured { background: radial-gradient(circle at center, rgba(0,255,240,.06), transparent 45%), #050505; }
.videoGrid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.videoBox { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,255,255,.08); }
.videoBox video, .videoBox img { width: 100%; height: 210px; object-fit: cover; display: block; }
.videoBox .videoPlaceholder { width: 100%; height: 210px; }
.videoPlaceholder { position: relative; padding: 0; background: transparent; color: inherit; font: inherit; cursor: pointer; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.videoThumb { width: 100%; height: 100%; object-fit: cover; display: block; filter: brightness(.7); }
.videoPlaceholder:hover .playIcon { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
.playIcon { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); color: white; opacity: .8; pointer-events: none; transition: .3s; width: 56px; height: 56px; }
.contact { background: #050505; }
.contactIntro { max-width: 560px; margin: 0 auto 42px; text-align: center; color: var(--muted); line-height: 1.7; }
.contactForm { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; max-width: 1050px; margin: auto; }
.videoCard { background: linear-gradient(145deg, #0f1c1b, #0b0b0b); border-color: rgba(0,255,240,.17); }
.inputGroup { display: grid; gap: 22px; }
input, textarea { width: 100%; background: #101414; color: white; border: 1.5px solid rgba(0,255,240,.22); border-radius: 18px; padding: 22px; font-size: 16px; outline: none; transition: border-color .2s, box-shadow .2s, background-color .2s; }
input::placeholder, textarea::placeholder { color: #7b8a8a; }
input:focus, textarea:focus { border-color: var(--cyan); background: #0d1212; box-shadow: 0 0 0 3px rgba(0,255,240,.12), 0 0 22px rgba(0,255,240,.12); }
textarea { min-height: 248px; resize: vertical; }
.messageGroup { display: grid; gap: 26px; justify-items: center; }
.formStatus { margin: 0; color: var(--cyan); text-align: center; overflow-wrap: anywhere; }
.formStatus.error { color: #ff7b7b; }
.formStatus a { color: var(--cyan); text-decoration: underline; text-underline-offset: 3px; }
.contactForm button:disabled { cursor: wait; opacity: .7; }
footer { background: linear-gradient(180deg, rgba(0,255,240,.06), rgba(17,17,17,0) 45%), #111; border-top: 1px solid var(--border); text-align: center; padding: 40px 12%; }
footer .socials { justify-content: center; margin-top: 0; }
.footerLinks { display: flex; justify-content: center; gap: 32px; flex-wrap: wrap; margin: 24px 0 34px; }
footer p { margin: 0; }
@media (min-width: 981px) and (max-width: 1120px) {
  .stat.statSmall h3 { font-size: 17px; }
}
@media (min-width: 981px) and (max-width: 1365px) {
  .projectGrid, .videoGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 980px) {
  .navbar { padding: 18px 6%; flex-direction: column; gap: 18px; }
  nav { gap: 18px; flex-wrap: wrap; justify-content: center; }
  .section { padding: 70px 6%; scroll-margin-top: 150px; }
  .hero { grid-template-columns: 1fr; text-align: center; gap: 45px; }
  .heroText p { margin-inline: auto; }
  .heroImageWrap { margin-top: 20px; }
  .socials, .buttons { justify-content: center; }
  .aboutGrid, .skillsGrid, .projectGrid, .videoGrid, .contactForm { grid-template-columns: 1fr; }
  .aboutCard.large { grid-row: auto; }
}
@media (max-width: 560px) {
  .navbar { position: static; }
  nav { gap: 4px 10px; }
  nav a { padding-inline: 3px; font-size: 14px; }
  .logo { font-size: 24px; }
  .section { scroll-margin-top: 20px; }
  .sectionTitle { margin-bottom: 35px; }
  .categoryFilters { justify-content: flex-start; flex-wrap: nowrap; overflow-x: auto; margin: -8px -6vw 30px; padding: 4px 6vw 12px; scrollbar-width: thin; scrollbar-color: var(--cyan) transparent; }
  .categoryFilter { min-height: 44px; }
  .heroImageWrap { width: min(280px, 100%); }
  .aboutCard.large, .projectCard, .videoCard, .skillCard { padding: 20px; }
  .modalBackdrop { padding: 0; place-items: stretch; }
  .modalPanel { width: 100%; max-height: 100vh; height: 100%; border-radius: 0; border: 0; }
  .modalScroll { padding: 34px 20px 28px; }
  .modalHeader h2 { padding-right: 56px; font-size: 30px; }
  .stat.statSmall h3 { font-size: 16px; white-space: nowrap; }
  .modalMetaRow { grid-template-columns: 1fr; gap: 5px; padding: 14px 17px; }
  .modalMetaRow dt { padding-top: 0; }
  .modalNavBtn { max-width: 100%; }
  input, textarea { border-radius: 14px; padding: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
