import { useEffect, useMemo, useState } from 'react'
import {
  education,
  profile,
  projects,
  regions,
  roles,
  skillGroups,
} from './data.js'

const PREVIEW = 4
const year = new Date().getFullYear()

const nav = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#timeline', label: 'Timeline' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('top')

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const ids = nav.map((item) => item.href.slice(1))
    const update = () => {
      const line = window.scrollY + 120
      let current = ids[0]
      for (const id of ids) {
        const section = document.getElementById(id)
        if (!section) continue
        const top = section.getBoundingClientRect().top + window.scrollY
        if (top <= line) current = id
      }
      setActive((previous) => (previous === current ? previous : current))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="shell">
      <aside className="rail">
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close menu' : 'Menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="hamburger" aria-hidden="true" />
        </button>
        <nav
          id="site-nav"
          className={menuOpen ? 'open' : undefined}
          aria-label="Primary"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href.slice(1) ? 'true' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <main id="content">
        <header className="mast" id="top">
          <div className="mast-copy">
            <h1>
              Marie
              <span>Apellanes</span>
            </h1>
            <p className="mast-meta">
              {profile.location}
              <span>{profile.title}</span>
            </p>
            <a className="gold-button" href="#contact">
              Get in touch
            </a>
          </div>
          <img
            className="portrait"
            src={`${import.meta.env.BASE_URL}portrait.jpg`}
            alt="Black and white portrait of Marie Apellanes"
          />
        </header>

        <section className="block" id="about">
          <p className="summary">{profile.summary}</p>
          <p className="years">{profile.experience}</p>
        </section>

        <Experience />

        <section className="block" id="education">
          <h2>Education</h2>
          <div className="edu-list">
            {education.map((item) => (
              <article key={item.school + item.field}>
                <h3>
                  {item.credential} - {item.field}
                </h3>
                <p>
                  {[item.school, item.place, item.date].filter(Boolean).join(' | ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="skills">
          <h2>Skills</h2>
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-row">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="block" id="projects">
          <h2>Projects</h2>
          <ol className="project-list">
            {projects.map((project) => (
              <li key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" id="timeline">
          <h2>Timeline</h2>
          <ol className="timeline">
            {roles.map((role, index) => (
              <li
                key={role.id}
                className={index % 2 === 0 ? 'side-left' : 'side-right'}
              >
                <Briefcase />
                <h3>{role.role}</h3>
                <p className="org">{role.company}</p>
                <p className="when-row">
                  <span>{role.dates}</span>
                  <a href={`#role-${role.id}`}>Read more</a>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <footer className="contact" id="contact">
          <h2>Contact</h2>
          <ul>
            {profile.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="copyright">© {year} Marie Apellanes</p>
        </footer>
      </main>

      <aside className="social" aria-label="Profiles">
        <a href={profile.links[0].href} target="_blank" rel="noreferrer">
          in
          <span className="sr-only">LinkedIn</span>
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <GitHubMark />
          <span className="sr-only">GitHub</span>
        </a>
      </aside>
    </div>
  )
}

function GitHubMark() {
  return (
    <svg className="github-mark" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.7 7.7 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  )
}

function Briefcase() {
  return (
    <svg className="case" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="1.5" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
      <path d="M3 12h18" />
    </svg>
  )
}

function Experience() {
  const [region, setRegion] = useState('All')
  const [open, setOpen] = useState(() => new Set(['deks']))

  useEffect(() => {
    const reveal = () => {
      const match = window.location.hash.match(/^#role-(.+)$/)
      if (!match) return
      const id = match[1]
      setRegion('All')
      setOpen((current) => new Set(current).add(id))
      requestAnimationFrame(() => {
        document.getElementById(`role-${id}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    }
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [])

  const visible = useMemo(
    () => (region === 'All' ? roles : roles.filter((role) => role.region === region)),
    [region],
  )

  const counts = useMemo(() => {
    const tally = { All: roles.length }
    for (const name of regions) {
      if (name === 'All') continue
      tally[name] = roles.filter((role) => role.region === name).length
    }
    return tally
  }, [])

  const toggle = (id) => {
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section className="block" id="work">
      <h2>Work history</h2>
      <div className="filters" role="group" aria-label="Filter roles by country">
        {regions.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={region === name}
            onClick={() => setRegion(name)}
          >
            {name}
            <span>{counts[name]}</span>
          </button>
        ))}
      </div>
      <div className="roles">
        {visible.map((role) => {
          const expanded = open.has(role.id)
          const shown =
            expanded || role.highlights.length <= PREVIEW
              ? role.highlights
              : role.highlights.slice(0, PREVIEW)
          return (
            <article key={role.id} id={`role-${role.id}`} className="role">
              <div className="when">
                <p>{role.duration}</p>
                <p>{role.dates}</p>
              </div>
              <div className="role-body">
                <h3>{role.role}</h3>
                <p className="company">
                  {role.company}
                  <span>
                    {role.location}
                    {role.current ? ' · Current' : ''}
                  </span>
                </p>
                {role.note ? <p className="note">{role.note}</p> : null}
                {shown.length > 0 ? (
                  <ul>
                    {shown.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {role.highlights.length > PREVIEW ? (
                  <button
                    type="button"
                    className="more"
                    aria-expanded={expanded}
                    onClick={() => toggle(role.id)}
                  >
                    {expanded ? 'Show less' : `Show all ${role.highlights.length} points`}
                  </button>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default App
