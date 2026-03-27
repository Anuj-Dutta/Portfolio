import SectionHeading from './SectionHeading';

export function HeroSection({ portfolio }) {
  const { profile, focusAreas } = portfolio;

  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow">Portfolio 2026</span>
        <h1>Readable code, refined interfaces, and steady product thinking.</h1>
        <p className="hero-summary">{profile.summary}</p>
        <p className="hero-intro">{profile.intro}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects
          </a>
          <a className="button button-secondary" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>

        <div className="quick-meta">
          <span>{profile.location}</span>
          <span>{profile.availability}</span>
        </div>
      </div>

      <aside className="hero-panel">
        <div className="portrait-card">
          <img src={profile.profileImage} alt={`${profile.name} portrait`} />
        </div>
        <div className="focus-card">
          <p>Current focus</p>
          <ul>
            {focusAreas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  );
}

export function StatsSection({ highlights }) {
  return (
    <section className="stats-grid" aria-label="Portfolio highlights">
      {highlights.map((item) => (
        <article className="stat-card" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </article>
      ))}
    </section>
  );
}

export function AboutSection({ portfolio }) {
  return (
    <section className="content-section" id="about">
      <SectionHeading
        eyebrow="About"
        title="A portfolio that explains the work clearly."
        description="This rebuild focuses on cleaner storytelling, stronger visual structure, and a codebase that is easier to maintain."
      />

      <div className="about-layout">
        <div className="panel">
          {portfolio.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="stacked-panels">
          <article className="panel accent-panel">
            <h3>What I bring</h3>
            <ul className="plain-list">
              <li>Practical frontend development with React.</li>
              <li>Interest in polished, responsive interfaces.</li>
              <li>Growth mindset backed by project work.</li>
            </ul>
          </article>

          <article className="panel">
            <h3>Certifications</h3>
            <ul className="plain-list">
              {portfolio.certifications.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>
                    {item.issuer} • {item.year}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function EducationSection({ education }) {
  return (
    <section className="content-section alt-section" id="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic journey and current growth."
        description="The structure here stays compact so the information is quick to scan without losing detail."
      />

      <div className="card-grid">
        {education.map((item) => (
          <article className="panel detail-card" key={item.title}>
            <span className="badge">{item.score}</span>
            <h3>{item.title}</h3>
            <p className="card-title">{item.institution}</p>
            <p className="card-meta">{item.meta}</p>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SkillsSection({ skillGroups }) {
  return (
    <section className="content-section" id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="Tools and technologies I work with."
        description="Grouped by area so the stack feels easier to understand at a glance."
      />

      <div className="card-grid">
        {skillGroups.map((group) => (
          <article className="panel" key={group.title}>
            <h3>{group.title}</h3>
            <div className="tag-group">
              {group.items.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectsSection({ projects }) {
  return (
    <section className="content-section alt-section" id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work with clearer structure."
        description="Each project card highlights the outcome, stack, and next action without overwhelming the page."
      />

      <div className="project-grid">
        {projects.map((project) => (
          <article className="panel project-card" key={project.name}>
            <div className="project-topline">
              <span className="badge">{project.status}</span>
              <h3>{project.name}</h3>
            </div>
            <p>{project.description}</p>
            <div className="tag-group">
              {project.stack.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="project-links">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TimelineSection({ timeline }) {
  return (
    <section className="content-section" id="experience">
      <SectionHeading
        eyebrow="Timeline"
        title="What I am doing right now."
        description="Instead of a filler experience section, the page now communicates active learning and current momentum honestly."
      />

      <div className="timeline">
        {timeline.map((item) => (
          <article className="timeline-item" key={item.title}>
            <span className="timeline-dot" />
            <div className="panel">
              <p className="card-meta">{item.period}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ profile, links }) {
  return (
    <section className="content-section contact-section" id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Open for opportunities and meaningful collaboration."
        description="The contact area is intentionally simple so recruiters and collaborators can reach out quickly."
      />

      <div className="contact-layout">
        <article className="panel contact-card">
          <h3>Reach out directly</h3>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
          <p>{profile.location}</p>
        </article>

        <article className="panel contact-card">
          <h3>Find me online</h3>
          <div className="social-links">
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
