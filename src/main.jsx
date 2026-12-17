import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig, useReducedMotion } from 'motion/react';
import '@fontsource-variable/space-grotesk/wght.css';
import '@fontsource-variable/inter/wght.css';
import { ProjectMotion, TeamReveal } from './MotionDemos';
import BlurText from './BlurText';
import CountUp from './CountUp';
import './style.css';

const art = (file) => `${import.meta.env.BASE_URL}art/${file}`;
const email = 'mailto:contact@mahmoudouf.com';

const projects = [
  {
    label: 'Aethyros',
    image: 'aethyros.png',
    alt: 'Aethyros desktop app interface',
    description: 'Product website for an AI workspace.',
    stack: 'Product design · Frontend',
    url: 'https://github.com/mahmoud0x01/aethyros-site',
  },
  {
    label: 'Security portfolio',
    image: 'security-portfolio.jpg',
    alt: 'English home page of the Mahmoud Ouf security portfolio',
    description: 'A bilingual site with interactive research write-ups.',
    stack: 'Hugo · Responsive UI',
    url: 'https://mahmoudouf.com/',
  },
  {
    label: 'The coffee reel',
    image: 'coffee.jpg',
    alt: 'Coffee scene rendered for the how.brief series',
    description: 'A browser-rendered 3D scene for a science reel.',
    stack: 'Three.js · Creative coding',
    url: 'https://github.com/mahmoud0x01/howbrief-media-skill',
  },
];

const capabilities = [
  ['research', 'Interface design', 'I turn product ideas into layouts, reusable patterns, and states.'],
  ['wireframe', 'Frontend development', 'I build responsive interfaces with React, TypeScript, and CSS.'],
  ['design', 'Creative motion', 'I use Motion and Three.js for interaction, animation, and browser-rendered scenes.'],
  ['prototype', 'Prototyping', 'I take Figma designs into working demos you can test in the browser.'],
];

function Decoration({ file, className }) {
  return <img className={className} src={art(file + '.svg')} alt="" aria-hidden="true" />;
}

function Action({ href, children }) {
  return <span className="action-wrap">
    <a className="action" href={href}>{children}</a>
    <Decoration className="action-rays" file="action-rays" />
  </span>;
}

function Brand() {
  return <a className="brand" href="#top" aria-label="Mahmoud Ouf, home">
    <Decoration file="star" />
    <span>Mahmoud Ouf</span>
  </a>;
}

function Project({ project }) {
  const { label, image, alt, description, stack, url } = project;
  return <article className="project">
    <Decoration className="project-border" file="project-frame" />
    <a className="project-link" href={url}>
      <img className={`project-image ${image === 'coffee.jpg' ? 'coffee-image' : ''}`} src={art(image)} alt={alt} loading="lazy" />
      <div className="project-text">
        <h3>{label}</h3>
        <p>{description}</p>
        <span>{stack}</span>
      </div>
      <Decoration className="project-arrow" file="project-arrow" />
    </a>
  </article>;
}

function Portfolio() {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header" id="top">
      <nav className="nav" aria-label="Main navigation">
        <Brand />
        <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>
          <Decoration file="menu" />
        </button>
        <div className="nav-links" id="nav-links" data-open={menuOpen} onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            event.currentTarget.previousElementSibling.focus();
          }
        }}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About me</a>
          <a className="highlight" href="#work" onClick={() => setMenuOpen(false)}>Portfolio</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Hire me</a>
        </div>
      </nav>
    </header>

    <main id="main">
      <section className="hero" aria-labelledby="intro-title">
        <div className="hero-inner container">
          <div className="hero-copy">
            <h1 id="intro-title">I design &amp; build<br /> <span className="highlight">web interfaces</span></h1>
            <p>I’m Mahmoud Ouf, a frontend developer and designer. I take web interfaces from Figma to production.</p>
            <Action href="#work">See portfolio</Action>
          </div>
          <div className="portrait">
            <div className="portrait-note" aria-hidden="true"><span>hi, I’m Mahmoud</span><Decoration file="arrow" /></div>
            <Decoration className="portrait-border" file="portrait-frame" />
            <Decoration className="portrait-dot portrait-dot-a" file="portrait-dot" />
            <Decoration className="portrait-dot portrait-dot-b" file="portrait-dot" />
            <img className="portrait-image" src={art('mahmoud.webp')} alt="Mahmoud Ouf" fetchPriority="high" />
            <span className="portrait-badge"><Decoration file="portrait-badge" /></span>
            <Decoration className="portrait-spark" file="portrait-spark" />
          </div>
        </div>
      </section>

      <ul className="tools" aria-label="Tools and technologies">
        {['Figma', 'React', 'TypeScript', 'Motion', 'Three.js'].map((tool) => <li key={tool}>{tool}</li>)}
      </ul>

      <section className="about container" id="about" aria-labelledby="about-title">
        <h2 id="about-title">What I design<br />and build <Decoration file="capability-smile" /></h2>
        <div className="capabilities">
          <div className="figures">
            <p><strong>{reduced ? "5+" : <CountUp to={5} suffix="+" duration={0.8} />}</strong><span>Years practicing software development</span></p>
            <p><strong>{reduced ? "3" : <CountUp to={3} duration={0.65} />}</strong><span>Selected projects</span></p>
          </div>
          <div className="capability-grid">
            {capabilities.map(([icon, title, description]) => <article className="capability" key={title}>
              <span className="capability-icon"><Decoration file={icon} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#work">See work <span aria-hidden="true">↘</span></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="work container" id="work" aria-labelledby="work-title">
        <div className="work-heading">
          <h2 id="work-title">
            {reduced ? 'My portfolio' : <BlurText text="My portfolio" animateBy="words" delay={100} className="work-title-text" />}
          </h2>
          <Decoration file="underline" />
        </div>
        <div className="project-grid">
          {projects.map((project) => <Project key={project.label} project={project} />)}
          <article className="project motion-project">
            <Decoration className="project-border" file="project-frame" />
            <ProjectMotion />
            <div className="project-text"><h3>Motion study</h3><p>A Figma animation running in the browser.</p><span>8-second loop · Motion</span></div>
          </article>
        </div>
      </section>

      <section className="team container" aria-labelledby="team-title">
        <div className="team-copy">
          <h2 id="team-title">Meet my team</h2>
          <Decoration file="team-doodle" />
          <p>Me, Claude Code, Codex, five years of practice, and a steady supply of coffee.</p>
        </div>
        <TeamReveal />
      </section>

      <section className="contact container" id="contact" aria-labelledby="contact-title">
        <div className="contact-card">
          <h2 id="contact-title">Let’s build something together</h2>
          <p>Have a frontend role or a project in mind? Tell me what you’re working on.</p>
          <Action href={email}>Send a message</Action>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-inner">
        <Brand />
        <a className="design-credit" href="https://www.figma.com/community/file/1329012896288066125">Layout by Zainab Nisa</a>
        <nav aria-label="Social links">
          <a href="https://github.com/mahmoud0x01">GitHub</a>
          <a href="https://www.linkedin.com/in/mahmoud0x01/">LinkedIn</a>
        </nav>
      </div>
    </footer>
  </MotionConfig>;
}

createRoot(document.getElementById('root')).render(<Portfolio />);
