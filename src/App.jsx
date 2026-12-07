import { useEffect, useState } from 'react';

/*
  Layout & copy follow the user's reference images in Pictures/
  ("11.png" hero + "Obsidian Portfolio Showcase.png"), unchanged.
  Gallery photos are used as-is from public/images/ (SHA-256 verified copies):
    hero-workspace.png  = Screenshot 2026-12-07 183458.png
    about-staircase.png = Screenshot 2026-12-07 183731.png
    office.png          = Screenshot 2026-12-07 183603.png
*/

/* ---------- scroll reveal ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const NAV = [
  ['Home', '#hero'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

const SKILLS = [
  { icon: '</>', title: 'Programming', items: 'C, C++, Python, JavaScript, Java' },
  { icon: '▦', title: 'Frontend', items: 'React, HTML, CSS' },
  { icon: '⬡', title: '3D Development', items: 'Three.js, React Three Fiber' },
  { icon: '✦', title: 'Tools', items: 'Git, VS Code, Blender' },
];

const PROJECTS = [
  {
    title: '3D Porsche Experience',
    desc: 'Interactive 3D car showcase',
    tags: ['React', 'Three.js', 'GSAP'],
  },
  {
    title: 'Ocean Explorer',
    desc: '3D underwater experience',
    tags: ['Three.js', 'React'],
  },
  {
    title: 'AI Chat Assistant',
    desc: 'Smart chatbot interface',
    tags: ['React', 'Gemini AI'],
  },
];

const TIMELINE_ABOUT = [
  ['Education', "Alva's Institute of Engineering and Technology (2nd Year)"],
  ['Interests', '3D Development, AI, Problem Solving'],
  ['Goals', 'Contribute to innovative technology'],
];

export default function App() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState('Programming');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Hello Mohit');
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:mohit.schoolezy@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      {/* ---------- NAV ---------- */}
      <header className="nav">
        <a className="logo" href="#hero"><span className="logo-mark">⬡</span> OBSIDIAN</a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? '✕' : '☰'}
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="btn small ghost" href="/Mohit-Verma-Resume.pdf" download>Download Résumé ↓</a>
        </nav>
      </header>

      {/* ---------- HERO ---------- */}
      <section id="hero" className="hero hero-photo">
        {/* 3D animation clip 01 — drop the Flow MP4 at public/videos/01-hero-workspace.mp4
            Poster (your gallery photo, unchanged) shows until / if the clip is missing. */}
        <video
          className="hero-bg-img"
          autoPlay muted loop playsInline preload="metadata"
          poster="/images/hero-workspace.png"
          src="/videos/01-hero-workspace.mp4"
          aria-label="Animated 3D tech workspace"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow fade-up" style={{ animationDelay: '.1s' }}>CSE STUDENT &nbsp;•&nbsp; DEVELOPER &nbsp;•&nbsp; 3D ENTHUSIAST</p>
          <h1 className="fade-up" style={{ animationDelay: '.25s' }}>Mohit Verma</h1>
          <p className="hero-tagline fade-up" style={{ animationDelay: '.4s' }}>
            Building Digital Experiences<br />
            Through <strong>Code</strong>, Engineering and <strong>Creativity</strong>.
          </p>
          <div className="hero-actions fade-up" style={{ animationDelay: '.55s' }}>
            <a className="btn primary" href="#projects">Explore Projects →</a>
            <a className="btn ghost" href="#about">About Me</a>
          </div>
          <div className="hero-socials fade-up" style={{ animationDelay: '.7s' }}>
            <a href="https://github.com/MohitVerms019" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
            <span aria-hidden="true">|</span>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
            <span aria-hidden="true">|</span>
            <a href="mailto:mohit.schoolezy@gmail.com" aria-label="Email">Email</a>
          </div>
        </div>
        <a className="scroll-hint" href="#about">◯ <span>Scroll to explore</span></a>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="section">
        <div className="about-layout">
          <div className="about-text reveal">
            <p className="eyebrow">ABOUT ME</p>
            <h2>Who I Am</h2>
            <p>
              I&apos;m Mohit Verma, a Computer Science Engineering student with a passion for
              development, design and cutting-edge technologies. I love building interactive
              web experiences and exploring the endless possibilities of 3D on the web.
            </p>
            <a className="btn ghost small" href="#education">My Journey →</a>
            {/* 3D animation clip 03 — public/videos/03-journey-staircase.mp4 (poster = your staircase photo) */}
            <video
              className="about-img"
              autoPlay muted loop playsInline preload="metadata"
              poster="/images/about-staircase.png"
              src="/videos/03-journey-staircase.mp4"
              aria-label="Ascending concrete staircase"
            />
          </div>
          <div className="timeline reveal">
            {TIMELINE_ABOUT.map(([title, text]) => (
              <div key={title} className="timeline-item">
                <span className="dot" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section id="skills" className="section alt">
        <p className="eyebrow reveal">TECHNICAL SKILLS</p>
        <h2 className="reveal">My Tech Stack</h2>
        <p className="section-lead reveal">Tools and technologies I work with to bring ideas to life.</p>
        <div className="skills-grid">
          {SKILLS.map((s) => (
            <button
              key={s.title}
              type="button"
              className={`skill-row-card reveal ${activeSkill === s.title ? 'active' : ''}`}
              onMouseEnter={() => setActiveSkill(s.title)}
              onFocus={() => setActiveSkill(s.title)}
              onClick={() => setActiveSkill(s.title)}
            >
              <span className="skill-icon" aria-hidden="true">{s.icon}</span>
              <span className="skill-row-text">
                <strong>{s.title}</strong>
                <span>{s.items}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="skill-detail reveal">
          {SKILLS.find((s) => s.title === activeSkill)?.title} — {SKILLS.find((s) => s.title === activeSkill)?.items}
        </p>
        {/* 3D animation clip 02 — public/videos/02-skills-orbit.mp4 */}
        <video
          className="section-video reveal"
          autoPlay muted loop playsInline preload="metadata"
          poster="/images/hero-workspace.png"
          src="/videos/02-skills-orbit.mp4"
          aria-label="Rotating chrome sphere with orbital rings"
        />
        <a className="btn primary small reveal" href="#projects">Explore Skills →</a>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="section">
        <p className="eyebrow reveal">FEATURED PROJECTS</p>
        <h2 className="reveal">My Projects</h2>
        <p className="section-lead reveal">
          A collection of creative and technical projects showcasing my development skills.
        </p>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <article key={p.title} className="project-card reveal">
              <div className="project-visual" aria-hidden="true">
                <span className="project-index">0{i + 1}</span>
                <span className="project-visual-title">{p.title}</span>
              </div>
              <div className="project-body">
                <h3>{p.title} <span className="project-arrow">↗</span></h3>
                <p>{p.desc}</p>
                <div className="tags">
                  {p.tags.map((t) => <span key={t} className="tag-pill">{t}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
        <a className="btn ghost small reveal view-all" href="#contact">View All Projects →</a>
      </section>

      {/* ---------- EDUCATION ---------- */}
      <section id="education" className="section alt">
        <div className="about-layout">
          <div className="reveal">
            <p className="eyebrow">EDUCATION &amp; JOURNEY</p>
            <h2>My Education</h2>
            <p className="section-lead">Academic journey and milestones in my learning path.</p>
            <a className="btn ghost small" href="#contact">View Timeline →</a>
            {/* 3D animation clip 04 — public/videos/04-education-office.mp4 (poster = your office photo) */}
            <video
              className="about-img"
              autoPlay muted loop playsInline preload="metadata"
              poster="/images/office.png"
              src="/videos/04-education-office.mp4"
              aria-label="Modern monochrome office workspace with large windows"
            />
          </div>
          <div className="timeline reveal">
            <div className="timeline-item">
              <span className="dot" />
              <div>
                <p className="timeline-date">2024 – Present</p>
                <h3>Alva&apos;s Institute of Engineering and Technology</h3>
                <p>Computer Science Engineering (2nd Year)</p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="dot" />
              <div>
                <h3>Focus Areas</h3>
                <p>Software Development &nbsp;•&nbsp; 3D Web Technologies</p>
                <p>Data Structures &amp; Algorithms</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="section">
        {/* 3D animation clip 05 — public/videos/05-obsidian-hero-globe.mp4 (recreation of 11.png scene, poster = that picture) */}
        <video
          className="section-video reveal"
          autoPlay muted loop playsInline preload="metadata"
          poster="/images/obsidian-hero.png"
          src="/videos/05-obsidian-hero-globe.mp4"
          aria-label="Dark penthouse workspace with floating chrome globe hologram"
        />
        <div className="contact-layout">
          <div className="reveal">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Let&apos;s Connect</h2>
            <p className="section-lead">
              Have a project in mind or want to collaborate?<br />Feel free to reach out.
            </p>
            <ul className="contact-list">
              <li>✉ <a href="mailto:mohit.schoolezy@gmail.com">mohit.schoolezy@gmail.com</a></li>
              <li>◎ <a href="https://github.com/MohitVerms019" target="_blank" rel="noreferrer">GitHub</a></li>
              <li>▣ <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>
          <form className="contact-form reveal" onSubmit={handleSend}>
            <div className="form-row">
              <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <textarea required rows="5" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button className="btn primary form-btn" type="submit">Send Message →</button>
            {sent && <p className="form-note">Opening your email app to send to mohit.schoolezy@gmail.com — just press Send there.</p>}
          </form>
        </div>
      </section>

      {/* ---------- SHOWCASE (Clip 06 — montage recreation of the showcase collage) ---------- */}
      <section className="section showcase-section" aria-label="Portfolio showcase">
        <p className="eyebrow reveal">OBSIDIAN — SHOWCASE</p>
        {/* 3D animation clip 06 — public/videos/06-obsidian-showcase.mp4 (poster = showcase collage) */}
        <video
          className="section-video reveal"
          autoPlay muted loop playsInline preload="metadata"
          poster="/images/obsidian-showcase.png"
          src="/videos/06-obsidian-showcase.mp4"
          aria-label="Portfolio showcase montage"
        />
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Mohit Verma · OBSIDIAN · Alva&apos;s Institute of Engineering and Technology</p>
        <p className="fine">Images used exactly as supplied from your gallery — no edits made to the files.</p>
      </footer>
    </>
  );
}
