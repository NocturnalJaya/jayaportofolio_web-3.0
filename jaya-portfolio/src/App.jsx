import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Database, Figma, Terminal, Layers3, Sparkles,
  MapPin, GraduationCap, ExternalLink
} from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'FinRisk AI',
    type: 'MACHINE LEARNING · ACADEMIC PROJECT',
    description: 'A credit risk prediction concept that explores how machine learning can help assess the likelihood of payment default.',
    tags: ['Python', 'Machine Learning', 'React Native'],
    tone: 'mint',
    visual: 'risk',
    status: 'In progress',
  },
  {
    number: '02',
    name: 'SisaJadi',
    type: 'MOBILE APP · STARTUP CONCEPT',
    description: 'A platform concept connecting people with surplus food to reduce waste through a simple discovery and ordering experience.',
    tags: ['React Native', 'OpenStreetMap', 'UI/UX'],
    tone: 'blue',
    visual: 'sisa',
    status: 'Concept & prototype',
  },
  {
    number: '03',
    name: 'Bank Sampah',
    type: 'JAVA · OBJECT-ORIENTED PROGRAMMING',
    description: 'A customer management system with digital identity verification, active-status management, and fast profile lookup.',
    tags: ['Java', 'OOP', 'MySQL'],
    tone: 'violet',
    visual: 'bank',
    status: 'Academic project',
  },
]

const skills = [
  { icon: Code2, name: 'Frontend', items: 'HTML · CSS · JavaScript · React' },
  { icon: Database, name: 'Backend & Data', items: 'Node.js · Express · MySQL · SQL' },
  { icon: Figma, name: 'Design', items: 'Figma · UI/UX · Prototyping' },
  { icon: Terminal, name: 'Programming', items: 'Java · Python · Git · Linux' },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="noise" />
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">J<span>.</span></span>
            <span>JAYA<span className="brand-muted"> / PORTFOLIO</span></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#work" onClick={closeMenu}>Projects</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#contact" className="nav-contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14} /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-grid">
            <motion.div className="hero-copy" initial="hidden" animate="show" variants={reveal}>
              <div className="eyebrow"><span className="live-dot" /> AVAILABLE FOR COLLABORATION</div>
              <h1>Curious mind.<br /> <span className="gradient-text">Creative</span> builder<span className="accent-dot">.</span></h1>
              <p className="hero-description">
                Hey, I'm <strong>Jaya</strong> — an Informatics student who enjoys turning ideas into thoughtful digital experiences.
                I build for the web, explore technology, and keep learning by making things.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
                <a className="text-link" href="#about">A little about me <ArrowDown size={15} /></a>
              </div>
              <div className="hero-meta">
                <span><MapPin size={14} /> Malang, Indonesia</span>
                <span className="meta-divider" />
                <span><GraduationCap size={15} /> Informatics @ UMM</span>
              </div>
            </motion.div>

            <motion.div className="hero-art" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .2 }}>
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="hero-glow" />
              <div className="code-window">
                <div className="window-top">
                  <div className="window-dots"><i /><i /><i /></div>
                  <span>jaya.tsx</span>
                  <span className="window-lock">●</span>
                </div>
                <div className="code-content">
                  <div><span className="line-no">01</span><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {'{'}</div>
                  <div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="syntax-green">'Jaya'</span>,</div>
                  <div><span className="line-no">03</span>&nbsp;&nbsp;focus: <span className="syntax-green">'Web & AI'</span>,</div>
                  <div><span className="line-no">04</span>&nbsp;&nbsp;mindset: <span className="syntax-green">'Always learning'</span>,</div>
                  <div><span className="line-no">05</span>&nbsp;&nbsp;coffee: <span className="syntax-orange">true</span>,</div>
                  <div><span className="line-no">06</span>{'}'};</div>
                  <div className="code-cursor"><span className="line-no">07</span><span className="cursor-block" /></div>
                </div>
                <div className="window-footer"><span><span className="footer-dot" /> TypeScript</span><span>UTF-8&nbsp; · &nbsp;LF</span></div>
              </div>
              <div className="float-chip chip-top"><Sparkles size={14} /> Building ideas</div>
              <div className="float-chip chip-bottom"><span className="chip-pulse" /> Learning in public</div>
              <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
            </motion.div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>01 — 04</span></div>
        </section>

        <section className="about-section section container" id="about">
          <motion.div className="section-heading" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
            <span className="section-kicker">01 / ABOUT ME</span>
            <h2>Building things,<br /><span className="muted-heading">one idea at a time.</span></h2>
          </motion.div>
          <div className="about-grid">
            <motion.div className="about-copy" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
              <p className="large-copy">I’m driven by the intersection of <span className="inline-accent">technology, design,</span> and problem solving.</p>
              <p>Currently studying Informatics Engineering at Universitas Muhammadiyah Malang. I enjoy exploring how products work — from the interface people touch to the logic behind the scenes.</p>
              <p>My current playground includes frontend development, databases, Java, and machine learning. I believe the best way to learn is to stay curious and keep shipping small projects.</p>
              <a className="inline-link" href="#contact">More about my journey <ArrowRight size={15} /></a>
            </motion.div>
            <motion.div className="about-card" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
              <div className="about-card-top"><span className="tiny-label">A QUICK SNAPSHOT</span><span className="card-star">✳</span></div>
              <div className="snapshot-row"><span className="snapshot-label">CURRENTLY</span><strong>Informatics Student</strong></div>
              <div className="snapshot-row"><span className="snapshot-label">UNIVERSITY</span><strong>Universitas Muhammadiyah Malang</strong></div>
              <div className="snapshot-row"><span className="snapshot-label">INTERESTS</span><strong>Web Dev · UI/UX · AI/ML</strong></div>
              <div className="snapshot-row"><span className="snapshot-label">BEYOND CODE</span><strong>Design · Anime · Books · Music</strong></div>
              <div className="card-bottom-note"><span className="live-dot" /> OPEN TO LEARNING & COLLABORATION</div>
            </motion.div>
          </div>
        </section>

        <section className="work-section section" id="work">
          <div className="container">
            <motion.div className="section-heading work-heading" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
              <div><span className="section-kicker">02 / SELECTED WORK</span><h2>Ideas in <span className="gradient-text">progress.</span></h2></div>
              <p>A few projects and experiments<br />from my learning journey.</p>
            </motion.div>
            <div className="project-list">
              {projects.map((project, index) => (
                <motion.article className="project-card" key={project.number} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={reveal} transition={{ delay: index * .08 }}>
                  <div className={`project-visual ${project.tone}`}>
                    <div className={`visual-inner ${project.visual}`}>
                      {project.visual === 'risk' && <><div className="visual-label">RISK / INSIGHT</div><div className="risk-score"><strong>82</strong><span>MODEL<br />CONFIDENCE</span></div><div className="risk-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="visual-caption">PREDICTIVE ANALYTICS</div></>}
                      {project.visual === 'sisa' && <><div className="sisa-top"><span>sisajadi.</span><span>✳</span></div><div className="sisa-circle">SISA<span>JADI</span></div><div className="sisa-bottom">GOOD FOOD. LESS WASTE.</div></>}
                      {project.visual === 'bank' && <><div className="bank-top"><span>♧ BANK SAMPAH</span><span>● ONLINE</span></div><div className="bank-card"><span>MEMBER PROFILE</span><strong>JD-2025-001</strong><div className="bank-lines"><i /><i /><i /></div><span className="verified">✓ VERIFIED</span></div><div className="bank-footer">CUSTOMER MANAGEMENT SYSTEM</div></>}
                    </div>
                    <span className="project-index">{project.number}</span>
                  </div>
                  <div className="project-info">
                    <div className="project-type">{project.type}</div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <div className="project-status"><span>{project.status}</span><ArrowUpRight size={17} /></div>
                  </div>
                </motion.article>
              ))}
            </div>
            <div className="work-footnote"><span>✳</span> More experiments, more things to build. This is just the beginning.</div>
          </div>
        </section>

        <section className="skills-section section container" id="skills">
          <motion.div className="section-heading" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
            <span className="section-kicker">03 / TOOLKIT</span>
            <h2>Tools I <span className="muted-heading">work with.</span></h2>
          </motion.div>
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const Icon = skill.icon
              return <motion.div className="skill-card" key={skill.name} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .07 }}>
                <div className="skill-icon"><Icon size={20} /></div>
                <h3>{skill.name}</h3>
                <p>{skill.items}</p>
                <span className="skill-arrow"><ArrowUpRight size={16} /></span>
              </motion.div>
            })}
          </div>
          <div className="learning-strip"><Layers3 size={17} /><span>ALWAYS EXPLORING</span><div className="strip-line" /><p>Currently diving deeper into React, software architecture & machine learning.</p></div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="container contact-inner">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
              <span className="section-kicker">04 / GET IN TOUCH</span>
              <h2>Have an idea?<br /><span className="gradient-text">Let's make it real.</span></h2>
              <p className="contact-copy">Always happy to connect, exchange ideas, or collaborate on something interesting.</p>
              <a className="button button-primary contact-button" href="mailto:hello@example.com">Say hello <Mail size={17} /></a>
              <div className="social-links">
                <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              </div>
            </motion.div>
            <div className="contact-decoration" aria-hidden="true"><div className="decoration-ring ring-a" /><div className="decoration-ring ring-b" /><div className="decoration-core">J<span>.</span></div><span className="deco-caption">LET'S BUILD<br />SOMETHING GOOD</span></div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">J<span>.</span></span><span>JAYA<span className="brand-muted"> / PORTFOLIO</span></span></a>
        <span>DESIGNED & BUILT WITH CURIOSITY <span className="footer-heart">✳</span></span>
        <span>© {new Date().getFullYear()} JAYA</span>
      </footer>
    </div>
  )
}

export default App
