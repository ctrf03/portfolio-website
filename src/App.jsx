import './App.css'
import './missing-build-test.css'

const deliberateLintTest = true

const experiences = [
  {
    role: 'Incoming Infrastructure Engineering Intern (Automation)',
    organisation: 'PSA Corporation Limited',
    dates: 'January–June 2027',
    status: 'Incoming — confirmed',
    overview: 'Joining PSA for a six-month internship focused on infrastructure automation and operations assurance.',
    plannedProject: 'Planned project: Contribute to a centralised view of infrastructure assets by automating the consolidation of information from operational, asset-management, and security platforms.',
    focus: 'Expected focus: Help teams identify gaps in monitoring, backups, onboarding, and security coverage, reducing the need for manual checks across separate systems.',
  },
  {
    role: 'Software Engineer Intern',
    organisation: 'HTX',
    dates: 'June–August 2026',
    overview: 'Integrated two applications in development, bringing historical and live voice interactions into a shared interface alongside text interactions.',
    highlights: [
      'Built backend API endpoints that retrieved interaction records and transcripts through SQL-backed queries, allowing users to browse historical voice interactions.',
      'Implemented live transcript and status updates using Server-Sent Events, alongside audio streaming over WebSockets with Opus encoding to reduce audio payload size.',
      'Added recovery for missed events after temporary disconnections by comparing event IDs against records retained by the sending service. Verified recovery through simulated disconnect/reconnect tests while those events remained available.',
    ],
  },
  {
    role: 'Teaching Assistant · CS1101S, Programming Methodology I',
    organisation: 'National University of Singapore',
    dates: 'August–November 2025',
    overview: 'Supported students as they developed their programming fundamentals, helping them reason about their code and understand unfamiliar concepts.',
    highlights: [
      'Reviewed code weekly for five students, offering practical feedback on clarity, abstraction, coding standards, and efficiency.',
      'Helped explain recursion, data structures, and other programming concepts through accessible instructional material.',
    ],
  },
]

const projects = [
  {
    name: 'RepnSets',
    subtitle: 'Workout tracking app',
    problem: 'Keeping workout plans, exercise notes, and training records across separate tools makes it difficult to track progress consistently. Beginners need a starting point, while experienced gym-goers need flexibility to customise their training.',
    solution: 'Built a workout tracker that brings routine planning, workout logging, and progress tracking into one application.',
    highlights: [
      'Supports preset and custom routines, custom exercises, and per-set weight and repetition logging.',
      'Lets users add or remove exercises during workouts and record remarks to refer to in future sessions.',
      'Displays workout history, exercise statistics, and progress visualisations to help users review consistency and performance.',
    ],
  },
  {
    name: 'Chest X-ray Abnormalities Detection',
    subtitle: 'Two-stage computer vision research project',
    problem: 'Detecting abnormalities in chest X-rays requires identifying both their type and location despite class imbalance, subtle findings, and differences between radiologists’ annotations. Applying a detector to every scan also processes many normal images and can produce false-positive findings.',
    solution: 'Developed a two-stage pipeline that uses a calibrated ResNet-18 classifier to screen images before applying a YOLOv8 detector to locate and classify 14 types of abnormalities.',
    highlights: [
      'Preprocessed 15,000 DICOM images and reconciled overlapping radiologist annotations using Weighted Boxes Fusion.',
      'Compared detector configurations and tuned inference settings using validation data before evaluating on a held-out internal test set.',
      'On 2,252 held-out test images, reduced the number of scans sent to the detector by 59.24% and false-positive boxes on normal scans by 39.1% compared with the detector alone.',
    ],
  },
  {
    name: 'Cloud Portfolio',
    subtitle: 'Personal website and ongoing cloud engineering project',
    problem: 'I wanted a place to present my experience and projects while developing hands-on skills in deploying and operating a web application.',
    current: 'Current implementation: Built a responsive portfolio using React and Vite, with reusable, data-driven content sections. Development uses feature branches and pull-request review, with lint and production-build checks run locally.',
    planned: 'Planned work: Add automated CI checks, containerisation, cloud deployment, infrastructure as code, monitoring, and recovery exercises.',
  },
]

const certifications = [
  { name: 'CompTIA Security+', details: 'SY0-701 · CompTIA', dates: 'Issued August 2026 · Valid through August 2029' },
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="site-name" href="#introduction">Clinton</a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="intro section" id="introduction" aria-labelledby="intro-heading">
          <h1 id="intro-heading">Hi, I’m Clinton!</h1>
          <p className="intro-copy">I’m a Computer Science undergraduate at the National University of Singapore, interested in cloud infrastructure, DevOps, and reliability engineering. I enjoy understanding how services work together, troubleshooting problems, and making systems more dependable.</p>
          <p>Through my internship experience and personal projects, I’m developing my skills in software integration and working towards building and operating reliable cloud applications. This portfolio documents what I build and learn along the way.</p>
          <p>Outside of tech, you’ll find me working out or playing floorball.</p>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article className="experience-item" key={experience.organisation}>
                <h3>{experience.role} · {experience.organisation}</h3>
                <p className="item-meta">{experience.dates}{experience.status ? ` · ${experience.status}` : ''}</p>
                <p>{experience.overview}</p>
                {experience.plannedProject && <p>{experience.plannedProject}</p>}
                {experience.focus && <p>{experience.focus}</p>}
                {experience.highlights && <ul>{experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <h3>{project.name}</h3>
                <p className="item-meta">{project.subtitle}</p>
                {project.problem && <p><strong>Problem:</strong> {project.problem}</p>}
                {project.solution && <p><strong>Solution:</strong> {project.solution}</p>}
                {project.current && <p><strong>Current implementation:</strong> {project.current.replace('Current implementation: ', '')}</p>}
                {project.highlights && <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
                {project.planned && <p><strong>Planned work:</strong> {project.planned.replace('Planned work: ', '')}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="certifications" aria-labelledby="certifications-heading">
          <h2 id="certifications-heading">Certifications</h2>
          <div className="project-grid">
            {certifications.map((certification) => (
              <article className="project-card" key={certification.name}>
                <h3>{certification.name}</h3>
                <p>{certification.details}</p>
                <p>{certification.dates}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <p>
            <a href="mailto:clinton.tay@u.nus.edu">clinton.tay@u.nus.edu</a>
            {' · '}
            <a href="https://github.com/ctrf03" target="_blank" rel="noreferrer">GitHub</a>
            {' · '}
            <a href="https://www.linkedin.com/in/clinton-tay" target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </section>
      </main>

      <footer className="site-footer">© Clinton</footer>
    </div>
  )
}

export default App
