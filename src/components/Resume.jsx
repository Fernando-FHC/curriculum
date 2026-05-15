import { resumeData } from '../data/resumeData'
import styles from './Resume.module.css'

export default function Resume() {
  const { name, title, tagline, contact, summary, experience, education, skills, languages, certifications } = resumeData

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.avatar}>
          {name.split(' ').slice(0, 2).map(n => n[0]).join('')}
        </div>
        <h1 className={styles.sidebarName}>{name}</h1>
        <p className={styles.sidebarTitle}>{title}</p>

        <div className={styles.sidebarDivider} />

        <section className={styles.sidebarSection}>
          <h2 className={styles.sidebarHeading}>Contato</h2>
          <ul className={styles.contactList}>
            <li><span className={styles.contactIcon}>✉</span>{contact.email}</li>
            <li><span className={styles.contactIcon}>◎</span>{contact.phone}</li>
            <li><span className={styles.contactIcon}>⌖</span>{contact.location}</li>
            <li><span className={styles.contactIcon}>↗</span>{contact.linkedin}</li>
            <li><span className={styles.contactIcon}>◈</span>{contact.github}</li>
          </ul>
        </section>

        <div className={styles.sidebarDivider} />

        <section className={styles.sidebarSection}>
          <h2 className={styles.sidebarHeading}>Idiomas</h2>
          <ul className={styles.langList}>
            {languages.map(l => (
              <li key={l.lang} className={styles.langItem}>
                <span>{l.lang}</span>
                <span className={styles.langLevel}>{l.level}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.sidebarDivider} />

        <section className={styles.sidebarSection}>
          <h2 className={styles.sidebarHeading}>Certificações</h2>
          <ul className={styles.certList}>
            {certifications.map(c => (
              <li key={c} className={styles.certItem}>{c}</li>
            ))}
          </ul>
        </section>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.tagline}>{tagline}</p>
          <p className={styles.summary}>{summary}</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionTitleText}>Experiência</span>
          </h2>
          <div className={styles.timeline}>
            {experience.map((job, i) => (
              <div key={i} className={styles.job}>
                <div className={styles.jobHeader}>
                  <div>
                    <h3 className={styles.jobRole}>{job.role}</h3>
                    <p className={styles.jobCompany}>{job.company} <span className={styles.jobLocation}>— {job.location}</span></p>
                  </div>
                  <span className={styles.jobPeriod}>{job.period}</span>
                </div>
                <ul className={styles.achievements}>
                  {job.achievements.map((a, j) => (
                    <li key={j} className={styles.achievement}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionTitleText}>Formação</span>
          </h2>
          <div className={styles.eduList}>
            {education.map((edu, i) => (
              <div key={i} className={styles.eduItem}>
                <div className={styles.eduMain}>
                  <h3 className={styles.eduDegree}>{edu.degree}</h3>
                  <p className={styles.eduSchool}>{edu.school}</p>
                  {edu.note && <p className={styles.eduNote}>{edu.note}</p>}
                </div>
                <span className={styles.eduPeriod}>{edu.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionTitleText}>Habilidades</span>
          </h2>
          <div className={styles.skillsGrid}>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className={styles.skillGroup}>
                <h3 className={styles.skillCategory}>{categoryLabel(category)}</h3>
                <div className={styles.skillTags}>
                  {items.map(skill => (
                    <span key={skill} className={styles.tag}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

function categoryLabel(key) {
  const map = {
    languages: 'Linguagens',
    frontend: 'Frontend',
    backend: 'Backend',
    infra: 'Infra & DevOps',
    practices: 'Práticas',
  }
  return map[key] || key
}
