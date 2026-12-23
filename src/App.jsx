import { useState } from 'react'
import rindyPhoto from './assets/rindy-photo.jpg'
import './App.css'

const skills = [
  {
    number: '01',
    title: 'Hardware & equipment',
    description:
      'Desktop computers, printers, peripherals, installation, maintenance, and troubleshooting.',
    tags: ['PC setup', 'Printers', 'Hardware support'],
  },
  {
    number: '02',
    title: 'Operating systems & office',
    description:
      'Windows installation, software deployment, file management, and day-to-day productivity tools.',
    tags: ['Windows', 'Microsoft Office', 'Google Workspace'],
  },
  {
    number: '03',
    title: 'Networking & diagnostics',
    description:
      'Internet and router connectivity support, Cisco networking fundamentals, and user assistance.',
    tags: ['Cisco II', 'Connectivity', 'Technical support'],
  },
  {
    number: '04',
    title: 'Development & creative tools',
    description:
      'Computer science studies with experience across programming, databases, and media software.',
    tags: ['C#', 'Python', 'PostgreSQL', 'SQL Server', 'Photoshop', 'DaVinci Resolve'],
  },
]

const experience = [
  {
    date: 'Nov 2025 — Nov 2026',
    role: 'Call Center Officer (Technical Support)',
    company: 'EZECOM',
    description:
      'Diagnosed and resolved customer internet, router, and network connectivity issues over the phone. Provided clear, step-by-step technical guidance in English and Khmer.',
    type: 'Customer support',
  },
  {
    date: 'May 2025 — Aug 2025',
    role: 'Printer and Data Verifier',
    company: 'National Election Committee (NEC)',
    description:
      'Operated, configured, and maintained high-volume printing equipment, verified system outputs, and helped keep hardware and data operations running smoothly under strict deadlines.',
    type: 'Hardware & operations',
  },
]

const education = [
  {
    date: '2024 — Present',
    qualification: 'Bachelor of Computer Science',
    institution: 'Western University',
    detail: 'Year 3',
  },
  {
    date: '2020 — 2025',
    qualification: 'English Language Program',
    institution: 'Australian Centre for Education (ACE)',
    detail: 'Completed GEP 10',
  },
  {
    date: '2024',
    qualification: 'High School Diploma',
    institution: "Tirk L'ak High School",
    detail: '',
  },
  {
    date: '2013 — 2019',
    qualification: 'General Education · English Program',
    institution: 'Sovannaphumi School',
    detail: 'Grade 12 completed',
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="section-heading" id={id}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Rindy Rithysak, home">
            <span className="brand-mark">RR</span>
            <span className="brand-name">RINDY RITHYSAK</span>
          </a>
          <div className={`nav-links${isMenuOpen ? ' is-open' : ''}`} id="primary-navigation">
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
            <a href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</a>
            <a href="#education" onClick={() => setIsMenuOpen(false)}>Education</a>
          </div>
          <a className="nav-contact" href="#contact" onClick={() => setIsMenuOpen(false)}>
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
          <button
            className={`nav-toggle${isMenuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="availability">
              <span className="availability-dot" />
              AVAILABLE FOR IT SUPPORT OPPORTUNITIES
            </p>
            <h1>
              Making tech
              <br />
              feel <span>simple.</span>
            </h1>
            <p className="hero-intro">
              Hi, I&apos;m Sak — an IT support professional and computer
              science student who enjoys solving problems and helping people
              get back to what they do best.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Get in touch <ArrowIcon />
              </a>
              <a className="text-link" href="#experience">
                Explore my experience <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero-location">
              <span className="location-pin" aria-hidden="true">⌖</span>
              Phnom Penh, Cambodia
              <span className="location-divider" />
              English & Khmer
            </div>
          </div>

          <div className="hero-visual" aria-label="IT support profile overview">
            <div className="visual-topline">
              <span>IT SUPPORT</span>
              <span className="visual-index">PROFILE · 001</span>
            </div>
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-center">
              <img className="visual-photo" src={rindyPhoto} alt="Portrait of Rindy Rithysak" />
              <span className="visual-center-caption">RINDY RITHYSAK</span>
            </div>
            <div className="visual-card visual-card-top">
              <span className="visual-card-icon">01</span>
              <span>
                <strong>Diagnose</strong>
                <small>Find the root cause</small>
              </span>
            </div>
            <div className="visual-card visual-card-bottom">
              <span className="visual-card-icon">02</span>
              <span>
                <strong>Resolve</strong>
                <small>Make it work smoothly</small>
              </span>
            </div>
            <div className="visual-footnote">
              <span className="visual-footnote-line" />
              PEOPLE-FIRST · DETAIL-ORIENTED
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="about-label">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <span className="about-number">01 / 04</span>
          </div>
          <div className="about-content">
            <h2>
              Good support starts with <span>listening.</span>
            </h2>
            <p>
              I&apos;m a Year 3 Computer Science student at Western University
              with hands-on experience supporting customers, troubleshooting
              connectivity, and operating printing systems. I bring a calm,
              practical approach to technical problems — and explain solutions
              in a way that makes sense.
            </p>
            <div className="about-highlights">
              <div>
                <strong>2</strong>
                <span>hands-on support roles</span>
              </div>
              <div>
                <strong>2</strong>
                <span>working languages</span>
              </div>
              <div>
                <strong>CS</strong>
                <span>undergraduate student</span>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-shell" id="skills">
          <SectionHeading
            eyebrow="WHAT I BRING"
            title="Practical skills. Helpful mindset."
            description="A foundation across end-user support, systems, and tools — backed by real-world experience."
          />
          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.number}>
                <div className="skill-card-top">
                  <span className="skill-number">{skill.number}</span>
                  <span className="skill-plus" aria-hidden="true">↗</span>
                </div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <div className="skill-tags">
                  {skill.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <SectionHeading
            eyebrow="WHERE I'VE WORKED"
            title="Experience that keeps things moving."
            description="Supporting customers and teams with clear communication, reliable follow-through, and a focus on getting the details right."
          />
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className="experience-card" key={job.company}>
                <div className="experience-meta">
                  <span className="experience-index">0{index + 1}</span>
                  <span className="experience-date">{job.date}</span>
                </div>
                <div className="experience-main">
                  <p className="experience-type">{job.type}</p>
                  <h3>{job.role}</h3>
                  <p className="experience-company">{job.company}</p>
                  <p className="experience-description">{job.description}</p>
                </div>
                <span className="experience-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="education-section section-shell" id="education">
          <div className="education-heading">
            <SectionHeading
              eyebrow="THE FOUNDATION"
              title="Learning by doing."
              description="Building technical knowledge through university study and continued learning."
            />
            <div className="language-card">
              <p className="eyebrow">LANGUAGES</p>
              <div className="language-item">
                <span>Khmer</span>
                <span className="language-level">Native</span>
              </div>
              <div className="language-item">
                <span>English</span>
                <span className="language-level">Fluent · ACE GEP 10</span>
              </div>
              <p className="language-note">
                Comfortable communicating with customers and colleagues in
                both languages.
              </p>
            </div>
          </div>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={`${item.date}-${item.institution}`}>
                <span className="education-date">{item.date}</span>
                <div className="education-details">
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                </div>
                {item.detail && <span className="education-detail">{item.detail}</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="strengths-strip section-shell">
          <span className="eyebrow">HOW I WORK</span>
          <div className="strengths-list">
            <span>Quick learner</span>
            <span>Analytical thinker</span>
            <span>Team player</span>
            <span>Adaptable</span>
            <span>Detail-oriented</span>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-orb contact-orb-one" />
          <div className="contact-orb contact-orb-two" />
          <div className="contact-content">
            <p className="eyebrow">HAVE A ROLE IN MIND?</p>
            <h2>
              Let&apos;s solve
              <br />
              something <span>together.</span>
            </h2>
            <p className="contact-description">
              I&apos;m available to start immediately and open to IT support
              opportunities in Phnom Penh.
            </p>
            <a className="button button-light" href="tel:061333696">
              Call me · 061 333 696 <ArrowIcon diagonal />
            </a>
          </div>
          <div className="contact-side-note">
            <span className="contact-side-line" />
            <span>PHNOM PENH, CAMBODIA</span>
            <span>AVAILABLE NOW</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">RR</span>
          <span className="brand-name">RINDY RITHYSAK</span>
        </a>
        <p>IT support with a human touch.</p>
        <a href="#home" className="back-to-top">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
        <span className="footer-copy">Rindy Rithysak · Phnom Penh</span>
      </footer>
    </>
  )
}

export default App
