import { useState, useRef, useEffect } from 'react'
import profile from './assets/profile.jpg'
import smartiLogo from './assets/smartiapps.png'
import univLogo from './assets/thiruvalluvar.png'

const API_URL = 'http://localhost:5000/api/chat'

function Tab({ label, active, onClick }) {
  return (
    <button className={`tab ${active ? 'tab--active' : ''}`} onClick={onClick}>
      {label}
    </button>
  )
}

function SectionHeader({ index, file, title }) {
  return (
    <div className="section-header">
      <span className="section-header__comment">// {index}_{file}.py</span>
      <h2 className="section-header__title">{title}<span className="cursor">_</span></h2>
    </div>
  )
}

function WindowChrome({ filename }) {
  return (
    <div className="window-bar">
      <span className="dot dot--red" />
      <span className="dot dot--amber" />
      <span className="dot dot--teal" />
      <span className="window-bar__name">{filename}</span>
    </div>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let stars = []
    let raf

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.min(260, Math.floor((canvas.width * canvas.height) / 6000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        baseAlpha: Math.random() * 0.5 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005,
      }))
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      stars.forEach((s) => {
        const twinkle = reducedMotion ? s.baseAlpha : s.baseAlpha + Math.sin(t * s.speed + s.phase) * 0.35
        const alpha = Math.max(0, Math.min(1, twinkle))
        ctx.beginPath()
        if (s.r > 1.4) {
          ctx.shadowBlur = 6
          ctx.shadowColor = 'rgba(180, 200, 255, 0.9)'
        } else {
          ctx.shadowBlur = 0
        }
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.fill()
      })
      if (!reducedMotion) raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    draw(0)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="starfield" aria-hidden="true">
      <div className="galaxy-band" />
      <canvas ref={canvasRef} />
    </div>
  )
}

function App() {
  const [navActive, setNavActive] = useState('home')
  useReveal()

  const sections = [
    { id: 'home', label: 'home.jsx' },
    { id: 'about', label: 'about.md' },
    { id: 'skills', label: 'skills.json' },
    { id: 'experience', label: 'experience.log' },
    { id: 'projects', label: 'projects/' },
    { id: 'contact', label: 'contact.sh' },
  ]

  const scrollTo = (id) => {
    setNavActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    const onScroll = () => {
      const offsets = sections
        .map((s) => {
          const el = document.getElementById(s.id)
          if (!el) return null
          return { id: s.id, top: el.getBoundingClientRect().top }
        })
        .filter(Boolean)
      const passed = offsets.filter((o) => o.top <= 140)
      const current = passed.length > 0 ? passed[passed.length - 1] : offsets[0]
      if (current) setNavActive(current.id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="app">
      <Starfield />
      <nav className="navbar">
        <div className="navbar__brand">
          bhavadharani<span className="accent">.dev</span>
        </div>
        <div className="navbar__tabs">
          {sections.map((s) => (
            <Tab key={s.id} label={s.label} active={navActive === s.id} onClick={() => scrollTo(s.id)} />
          ))}
        </div>
      </nav>

      <Hero scrollTo={scrollTo} />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <ChatWidget />
      <Contact />

      <footer className="footer">
        <span>© 2026 Bhavadharani M — built with React + Python</span>
      </footer>
    </div>
  )
}

function Hero({ scrollTo }) {
  const lines = [
    '$ who am i',
    '> Bhavadharani M — software engineer',
    '$ stack --list',
    '> Python · Django · React.js · AI/ML· Data science',
    '$ status',
    '> Open to Software Engineer / AI-ML Developer roles',
  ]
  return (
    <header id="home" className="hero">
      <div className="hero__terminal">
        <WindowChrome filename="terminal — zsh" />
        <div className="hero__body">
          <div className="hero__photo-wrap">
            <img src={profile} alt="Bhavadharani M" className="hero__photo" />
          </div>
          <div className="hero__text">
            {lines.map((line, i) => (
              <p key={i} className={line.startsWith('$') ? 'hero__cmd' : 'hero__out'}>
                {line}
              </p>
            ))}
            <p className="hero__out hero__out--blink">
              <span className="cursor">_</span>
            </p>
          </div>
        </div>
        <div className="hero__cta">
          <button className="btn btn--primary" onClick={() => scrollTo('projects')}>
            View projects
          </button>
          <button className="btn btn--ghost" onClick={() => scrollTo('contact')}>
            Get in touch
          </button>
        </div>
      </div>
    </header>
  )
}

function About() {
  return (
    <section id="about" className="section reveal">
      <SectionHeader index="01" file="about" title="About" />
      
<div className="card prose">
  <p>
    Software engineer with trainee experience in designing and developing web applications using
    <span className="mono"> Python</span>, <span className="mono">Flask</span>,
    <span className="mono"> React.js</span>, <span className="mono"> Angular</span>,
    <span className="mono"> JavaScript</span>, and <span className="mono"> SQL</span>. I enjoy building scalable, user-friendly applications and writing clean, maintainable code.
  </p>

  <p>
    I have hands-on experience developing AI and Machine Learning applications using Python, including predictive models and intelligent web applications. 
  </p>

   At Smartiapps Technology, I work on a Cricket Analytics platform,using angular.
    As a quick learner and collaborative team player, I am seeking opportunities to contribute to innovative projects, enhance my technical expertise, and grow as a Software Developer while delivering impactful software solutions.
  </div>


    </section>
  )
}

function Skills() {
  const groups = [
    { label: 'languages', items: ['Python', 'JavaScript', 'SQL'] },
    { label: 'frameworks', items: ['Django', 'React.js', 'Angular'] },
    { label: 'ai_ml', items: ['Scikit-learn', 'Pandas','numpy', 'Matplotlib', 'Logistic Regression', 'Random Forest'] },
    { label: 'frontend', items: ['HTML5', 'CSS3', 'Material UI', 'Responsive Design'] },
    { label: 'tools', items: ['Git', 'GitHub', 'Postman', 'Jupyter', 'VS Code'] },
    { label: 'database', items: ['MySQL'] },
  ]
  return (
    <section id="skills" className="section reveal">
      <SectionHeader index="02" file="skills" title="Skills" />
      <div className="card code-block">
        <WindowChrome filename="skills.json" />
        <pre className="code-pre">
          <code>
            {'{\n'}
            {groups.map((g, i) => (
              <span key={g.label}>
                {'  '}
                <span className="tok-key">"{g.label}"</span>: [
                {g.items.map((it, j) => (
                  <span key={it}>
                    <span className="tok-str">"{it}"</span>
                    {j < g.items.length - 1 ? ', ' : ''}
                  </span>
                ))}
                ]{i < groups.length - 1 ? ',' : ''}
                {'\n'}
              </span>
            ))}
            {'}'}
          </code>
        </pre>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section reveal">
      <SectionHeader index="03" file="experience" title="Experience" />
      <div className="card">
        <div className="exp-row">
          <div className="exp-meta">
            <span className="exp-date">Jan 2025 — Nov 2025</span>
            <span className="badge">Chennai</span>
          </div>
          <div className="exp-body">
              <div className="exp-title-row">
              <img src={smartiLogo} alt="Smartiapps Technology" className="org-logo org-logo--wide" />
              <h3>Software Engineer Trainee · Smartiapps Technology</h3>
            </div>
            <ul>
              <li>Built interactive data visualizations and dashboards for a Cricket Analytics platform using angular, enabling real-time player and match performance insights.</li>
              <li>Developed responsive front-end UI components, improving data readability for non-technical stakeholders.</li>
              <li>Collaborated cross-functionally to gather requirements, design backend data models, and ship features on schedule.</li>
              <li>Applied data preprocessing and statistical analysis to raw cricket datasets to generate actionable insights.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ filename, period, stack, points }) {
  return (
       
    
    <div className="card project-card">
      <WindowChrome filename={filename} />
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="badge badge--amber">{period}</span>
        </div>
        <p className="mono stack-line">{stack}</p>
        <ul>
          {points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}


function Projects() {
  return (
    <section id="projects" className="section reveal">
      <SectionHeader index="04" file="projects" title="Projects" />
      <div className="project-grid reveal-stagger reveal">
        <ProjectCard
          filename="AI-Based Health Prediction.ipynb"
          period="mar 2026 – jun 2026"
          stack="Python · flask · groq · sqlAlchemy"
         points={[
                     'Developed an AI-powered patient health prediction system using Python and Flask.',
                     'Analyzed patient blood test results to generate health predictions and insights.',
                     'Integrated the Groq AI API to provide intelligent analysis and personalized health recommendations.',
                     'Built a user-friendly web interface for uploading patient reports and viewing AI-generated predictions in real time.',
                    ]}
        />
        <ProjectCard
          filename="student score prediction/models.py"
          period="jan 2026 – feb 2026"
          stack="Python · pandas · 'Scikit-learn · 'Matplotlib' · CSS3 · JavaScript"
            points={[
                   'Developed a student score prediction system using Python, Flask, and Machine Learning.',
                   'Predicted exam scores based on study hours using a Linear Regression model.',
                   'Visualized the relationship between study hours and predicted marks using Matplotlib charts.',
                   'Built a user-friendly web interface for real-time score prediction and result visualization.',
                  ]}
        />
        <ProjectCard
          filename="flower_store/cart.js"
          period="Feb 2024 – Mar 2024"
          stack="HTML5 · CSS3 · JavaScript · Git"
          points={[
            'Built a responsive e-commerce app with product listings, search/filter, and a shopping cart.',
            'Optimized page-load performance and interaction flow with a clean UI.',
          ]}
        />
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section reveal">
      <SectionHeader index="05" file="education" title="Education & Certifications" />
      <div className="card two-col">
        <div>
          <div className="edu-title-row">
            <img src={univLogo} alt="Thiruvalluvar University" className="org-logo org-logo--badge" />
            <div>
              <h3>B.Sc. Computer Science</h3>
              <p className="muted">Thiruvalluvar University · Jun 2019 – Jul 2022 · 74%</p>
            </div>
          </div>
        </div>
        <div>
          <h3>Certifications</h3>
          <ul>
            <li>Full-Stack Python Development — completed</li>
            <li>IBM Data Science &amp; AI/ML — in progress</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function ChatWidget() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi, I'm Bhavadharani's portfolio assistant. Ask me about my skills, projects, or experience." },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const chatWindowRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    const container = chatWindowRef.current
    if (container) container.scrollTop = container.scrollHeight
  }, [messages])

  const send = async () => {
    const text = input.trim()
    if (!text) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      const data = await res.json()
      setMessages((m) => [...m, { from: 'bot', text: data.reply }])
    } catch (e) {
      setMessages((m) => [
        ...m,
        { from: 'bot', text: 'Backend not running. Start the Flask server (see README) to enable live answers.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="chat" className="section reveal">
      <SectionHeader index="06" file="ask_me" title="Ask my portfolio" />
      <div className="card chat-card">
        <WindowChrome filename="ai_assistant.py — scikit-learn" />
        <div className="chat-window" ref={chatWindowRef}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg chat-msg--${m.from}`}>
              <span className="chat-msg__prefix">{m.from === 'bot' ? 'bot>' : 'you>'}</span> {m.text}
            </div>
          ))}
          {loading && <div className="chat-msg chat-msg--bot">bot{'>'} typing…</div>}
        </div>
        <div className="chat-input-row">
          <input
            className="chat-input"
            placeholder="e.g. tell me about your projects"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
          />
          <button className="btn btn--primary" onClick={send}>
            Send
          </button>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section reveal">
      <SectionHeader index="07" file="contact" title="Get in touch" />
      <div className="card contact-card">
        <a className="contact-link" href="mailto:bhavadharanimayavan2003@gmail.com">
          bhavadharanimayavan2003@gmail.com
        </a>
        <a className="contact-link" href="tel:9786465563">
          +91 97864 65563
        </a>
        <a className="contact-link" href="https://www.linkedin.com/in/bhavadharani-m-05541a318" target="_blank" rel="noreferrer">
          linkedin.com/in/bhavadharani-m
        </a>
        <a className="contact-link" href="https://github.com/bhavadharanimayavan" target="_blank" rel="noreferrer">
          github.com/bhavadharanimayavan
        </a>
        <span className="contact-link contact-link--muted">Chennai, India</span>
      </div>
    </section>
  )
}

export default App
