import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { SiFigma, SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";

const PROFILE = { name: "Janith", email: "janithdil78@gmail.com", location: "Sri Lanka" };

const skills = [
  { icon: SiTypescript, name: "TypeScript", label: "Typed systems", level: 92, color: "#3178c6" },
  { icon: SiReact, name: "React", label: "UI engineering", level: 94, color: "#61dafb" },
  { icon: SiNodedotjs, name: "Node.js", label: "APIs & services", level: 86, color: "#5fa04e" },
  { icon: SiFigma, name: "Product UI", label: "Design systems", level: 89, color: "#f24e1e" },
];

const projects = [
  { id: "01", title: "Ember Coffee", type: "Commerce / Hospitality", className: "project--coffee project--hero", category: "commerce", blurb: "A warm ordering and table-booking experience for an independent coffee bar.", tags: ["React", "Motion", "Booking"] },
  { id: "02", title: "Verdant", type: "Catalogue / Lifestyle", className: "project--plants project--tall", category: "commerce", blurb: "An editorial plant catalogue with care guides, discovery, and favourites.", tags: ["Search", "Catalogue", "Local data"] },
  { id: "03", title: "Roam Atlas", type: "Travel / Discovery", className: "project--travel", category: "experience", blurb: "A visual destination explorer with filters and compact itinerary building.", tags: ["Maps UI", "Filters", "Responsive"] },
  { id: "04", title: "Pulse Training", type: "Fitness / Dashboard", className: "project--fitness", category: "experience", blurb: "Workout discovery, live metrics, progress rings, and session planning.", tags: ["Dashboard", "Charts", "Motion"] },
  { id: "05", title: "Aura Skin", type: "Commerce / Beauty", className: "project--aura project--wide", category: "commerce", blurb: "A quiet skincare store with routine builder, ingredient glossary, and cart.", tags: ["Storefront", "Quiz UI", "Cart"] },
  { id: "06", title: "Mono Player", type: "Music / Interaction", className: "project--music", category: "experience", blurb: "A tactile music discovery concept with animated playback and queue views.", tags: ["Web Audio", "Player UI", "Gestures"] },
];

const ease = [0.22, 1, 0.36, 1];
const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.75, delay, ease }}>{children}</motion.div>;
}

function ThemeToggle({ theme, onToggle }) {
  return <button className="theme-toggle" type="button" onClick={onToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><motion.span initial={false} animate={{ rotate: theme === "dark" ? 180 : 0 }}>{theme === "dark" ? "☀" : "☾"}</motion.span><span>{theme === "dark" ? "Light" : "Dark"}</span></button>;
}

function Header({ theme, onTheme }) {
  const [open, setOpen] = useState(false);
  const navItems = [["Home", "#top"], ["About", "#about"], ["Portfolio", "#work"], ["Services", "#services"], ["Contact", "#contact"]];
  return <header className="header wrap">
    <a className="logo" href="#top" aria-label="Janith home"><span>J</span><strong>Janith</strong><small>Software Engineer</small></a>
    <nav className="nav" aria-label="Primary navigation">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    <div className="header-actions"><ThemeToggle theme={theme} onToggle={onTheme} /><a className="pill pill--red" href="#contact">Let’s talk <Arrow diagonal /></a><button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><i /><i /></button></div>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<Arrow /></a>)}</motion.nav>}</AnimatePresence>
  </header>;
}

function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  return <section className="hero wrap" id="top" ref={heroRef}>
    <motion.div className="hero-copy" style={{ y: copyY }}>
      <motion.p className="kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>Hello, I’m Janith</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease }}>I <span>build</span><br />digital products.</motion.h1>
      <motion.p className="hero-lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>Software engineer creating fast, accessible interfaces and dynamic web experiences with a designer’s eye.</motion.p>
      <motion.div className="hero-buttons" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .58 }}><a className="pill pill--red" href="#work">View my work <Arrow /></a><a className="pill pill--outline" href={`mailto:${PROFILE.email}`}>Hire me <Arrow diagonal /></a></motion.div>
      <div className="hero-meta"><span><i /> Available for select projects</span><span>{PROFILE.location} · GMT+5:30</span></div>
    </motion.div>
    <motion.div className="hero-portrait" style={{ y: photoY }} initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .85, delay: .18, ease }}>
      <motion.div className="red-shape" animate={{ borderRadius: ["34% 66% 48% 52%", "54% 46% 62% 38%", "34% 66% 48% 52%"] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <div className="portrait-frame"><img src="/profilepic-upscaled.png" alt="Janith, software engineer" /></div>
      <motion.div className="floating-note note-one" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}><strong>UI</strong><span>with intent</span></motion.div>
      <motion.div className="floating-note note-two" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.8, repeat: Infinity }}><span>Build</span><strong>Better.</strong></motion.div>
      <span className="portrait-scribble">Code it.<br />Shape it.<br /><b>Ship it.</b></span>
    </motion.div>
    <a className="scroll-down" href="#skills">Scroll down <span>↓</span></a>
  </section>;
}

function Skills() {
  return <section className="skills-section wrap" id="skills">
    <Reveal className="section-intro"><p className="kicker red">My toolkit</p><h2>Engineering skills that<br />bring ideas to life.</h2><p>I combine robust frontend systems, careful interaction design, and practical backend thinking.</p><a className="text-button" href="#services">Explore services <Arrow /></a></Reveal>
    <div className="skill-grid">{skills.map((skill, index) => { const Icon = skill.icon; return <motion.article className="skill-card" key={skill.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08, ease }} whileHover={{ y: -8 }}><span className="skill-mark" style={{ "--icon-color": skill.color }}><Icon aria-hidden="true" /></span><h3>{skill.name}</h3><p>{skill.label}</p><div className="skill-level"><motion.i initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: .9, delay: .15 + index * .08, ease }} /><span>{skill.level}%</span></div></motion.article>; })}</div>
  </section>;
}

function About() {
  return <section className="about wrap" id="about">
    <Reveal className="about-visual"><div className="about-blob" /><img src="/profilepic-upscaled.png" alt="Janith portrait" /><motion.div className="experience-card" whileHover={{ rotate: -3, scale: 1.03 }}><span>✦</span><strong>Product<br />minded</strong><small>Engineering + design</small></motion.div></Reveal>
    <Reveal className="about-content" delay={.1}><p className="kicker red">About me</p><h2>I’m Janith,<br /><span>software engineer.</span></h2><p>I enjoy turning complex product requirements into clear, responsive experiences. My work lives at the intersection of code, interface design, motion, and practical problem solving.</p><div className="about-values"><div><strong>Fast</strong><span>Short feedback loops</span></div><div><strong>Clear</strong><span>Intentional interfaces</span></div><div><strong>Solid</strong><span>Maintainable systems</span></div></div><a className="pill pill--red" href="#contact">Let’s work together <Arrow /></a></Reveal>
  </section>;
}

function ProjectArtwork({ project }) {
  if (project.id === "01") return <div className="art coffee-art"><span>Small batch / Colombo</span><strong>EMBER</strong><i /><b>coffee</b></div>;
  if (project.id === "02") return <div className="art plant-art"><i /><i /><i /><span>Verdant</span><strong>Grow something<br />beautiful.</strong></div>;
  if (project.id === "03") return <div className="art travel-art"><i /><strong>ROAM</strong><span>Find your next horizon</span></div>;
  if (project.id === "04") return <div className="art fitness-art"><span>Active energy</span><strong>624</strong><small>KCAL</small><div>{[35,58,44,77,66,92,73].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></div>;
  if (project.id === "05") return <div className="art aura-art"><span>Skin, simplified.</span><strong>Quiet care.<br />Visible results.</strong><i>AURA<small>03 / DEW</small></i></div>;
  return <div className="art music-art"><span>Now playing</span><strong>Afterglow</strong><div className="disc"><i /></div><button aria-label="Play">▶</button></div>;
}

function Work() {
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => projects.filter((project) => filter === "all" || project.category === filter), [filter]);
  return <section className="work wrap" id="work">
    <Reveal className="work-heading"><div><p className="kicker red">Selected portfolio</p><h2>Six ideas.<br /><span>Three-day scope.</span></h2></div><p>Compact concepts designed to demonstrate hierarchy, interaction, responsive thinking, and real product judgement.</p></Reveal>
    <div className="filter-bar">{["all", "commerce", "experience"].map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}<span>{item === "all" ? "06" : "03"}</span></button>)}</div>
    <motion.div className="project-grid" layout><AnimatePresence mode="popLayout">{filtered.map((project) => <motion.article className={`project-card ${project.className}`} key={project.id} layout initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .45, ease }} whileHover="hover"><div className="project-media"><span className="project-no">{project.id}</span><ProjectArtwork project={project} /><motion.span className="project-open" variants={{ hover: { rotate: 45, scale: 1.08 } }}>＋</motion.span></div><div className="project-copy"><div><p>{project.type}</p><h3>{project.title}</h3><span>{project.blurb}</span></div><ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div></motion.article>)}</AnimatePresence></motion.div>
  </section>;
}

function Services() {
  const services = [["01", "Interface engineering", "Responsive React interfaces, component systems, accessibility, and performance."], ["02", "Product prototyping", "Clickable, testable product concepts built quickly enough to learn from."], ["03", "Motion & interaction", "Purposeful animation systems that guide attention and add tactile feedback."]];
  return <section className="services wrap" id="services"><Reveal className="services-title"><p className="kicker red">Services</p><h2>From rough brief<br />to working product.</h2></Reveal><div className="service-list">{services.map(([number, title, text], index) => <motion.article key={number} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .1, ease }}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><Arrow diagonal /></motion.article>)}</div></section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  function submit(event) { event.preventDefault(); const data = new FormData(event.currentTarget); const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`); const body = encodeURIComponent(`Hi ${PROFILE.name},\n\n${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`); window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`; setSent(true); }
  return <section className="contact wrap" id="contact"><Reveal className="contact-card"><div><p className="kicker">Let’s talk</p><h2>Got a project<br />in mind?</h2><p>Tell me what you’re building or where you’re stuck. Let’s create something genuinely useful.</p><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}<Arrow diagonal /></a></div><form onSubmit={submit}><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@company.com" /></label><label>Project<textarea name="message" required rows="3" placeholder="A short description…" /></label><button className="pill pill--light" type="submit">Send enquiry <Arrow /></button>{sent && <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Your email app should open now.</motion.small>}</form></Reveal></section>;
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 22, mass: .25 });
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("portfolio-theme", theme); }, [theme]);
  return <><motion.div className="progress" style={{ scaleX }} /><Header theme={theme} onTheme={() => setTheme(theme === "dark" ? "light" : "dark")} /><main><Hero /><Skills /><About /><Work /><Services /><Contact /></main><footer className="footer wrap"><a className="logo" href="#top"><span>J</span><strong>Janith</strong></a><p>Designed and engineered with intention.</p><div><a href="#top">Back to top ↑</a><span>© {new Date().getFullYear()}</span></div></footer></>;
}

export default App;
