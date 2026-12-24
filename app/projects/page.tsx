'use client';

const projects = [
  {
    title: 'Transformer From Scratch',
    description:
      'A custom implementation of a transformer model built from the ground up, covering tokenization, attention, positional encoding, and training flow.',
    link: 'https://github.com/zkhan122/transformer-from-scratch',
    status: 'In Progress',
  },
  {
    title: 'EverAround',
    description:
      'EverAround is an AI-powered assistive app designed to help visually impaired users better understand their surroundings in real time. It combines computer vision and multi-modal machine learning into a streamlined system optimized for low-latency performance. Users can ask questions in real time and receive immediate responses about nearby objects, layout, and context, making navigation and situational awareness more accessible and intuitive.',
    link: 'TO BE RELEASED',
    status: 'In Progress',
  },
];

const pocs = [
  {
    title: 'SpeechSpark',
    href: '/speechspark/',
    description:
      'SpeechSpark is a 100% on-device, British and London accent-tolerant early speech-practice proof of concept. Practice audio stays on the device, with zero audio upload and zero child personal data. It is designed as home-practice support alongside a grown-up. It is not a replacement for NHS Speech and Language Therapy, and it is not provided or endorsed by the NHS.',
  },
  {
    title: 'WaitRoom',
    href: '/waitroom/',
    description:
      'WaitRoom is an adult-only (18+) proof of concept for parents and carers on a CAMHS waiting list. It offers waiting-list guidance and offline family safety-planning, with UK NHS and charity citations and UK crisis routing. It is offline-first. It is not a clinical assessment and it does not provide medical advice.',
  },
];

export default function ProjectsPage() {
  return (
    <div className="container">
      <div className="projectsPage">
        <header className="projectsHeader">
          <p className="eyebrow">Projects</p>
          <h1>Research & builds</h1>
        </header>

        <div className="projectsList">
          {projects.map((project) => (
            <article key={project.title} className="projectCard">
              <div className="projectMeta">
                <span className="projectStatus">{project.status}</span>
                <h2>{project.title}</h2>
              </div>

              <p>{project.description}</p>

              {project.link === 'TO BE RELEASED' ? (
                <span className="projectLink projectLinkDisabled">To be released</span>
              ) : (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="projectLink"
                >
                  View on GitHub →
                </a>
              )}
            </article>
          ))}
        </div>

        <section className="projectsSubsection" aria-labelledby="pocs-heading">
          <header className="projectsSubsectionHeader">
            <p className="eyebrow">Proofs of concept</p>
            <h2 id="pocs-heading">POCs</h2>
            <p className="projectsSubsectionIntro">
              Early research prototypes with live previews you can open in the
              browser.
            </p>
          </header>

          <div className="projectsList">
            {pocs.map((poc) => (
              <article key={poc.title} className="projectCard">
                <div className="projectMeta">
                  <span className="projectStatus">Live preview</span>
                  <h3>{poc.title}</h3>
                </div>

                <p>{poc.description}</p>

                <a
                  href={poc.href}
                  className="projectLink"
                  aria-label={`Open ${poc.title} live preview`}
                >
                  Open live preview →
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
