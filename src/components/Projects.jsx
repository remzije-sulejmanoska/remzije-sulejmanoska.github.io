const projects = [
  {
    name: 'xai-explorer',
    subtitle: 'Explainable AI platform — SHAP vs LIME',
    description:
      "Bachelor's thesis project: an interactive web platform comparing SHAP and LIME explainability methods on a student-performance prediction model. Introduces an original Feature Risk Score and a membership inference attack simulation to quantify what model explanations leak about training data.",
    tags: ['Python', 'scikit-learn', 'SHAP', 'LIME', 'Flask'],
    href: 'https://github.com/remzije-sulejmanoska/xai-explorer'
  },
  {
    name: 'campus-pulse',
    subtitle: 'ML-based enrollment forecasting',
    description:
      'K-Means clustering, a leakage-free trend classifier evaluated with Leave-One-Out cross-validation, and short-term enrollment forecasting on University of Tetova data. Basis for the WSEAS paper above.',
    tags: ['Python', 'scikit-learn', 'pandas', 'NumPy'],
    href: 'https://github.com/remzije-sulejmanoska/campus-pulse'
  },
  {
    name: 'agri-system',
    subtitle: 'AI-ready IoT smart irrigation platform',
    description:
      'IoT-based smart irrigation and farm management platform combining ESP32 sensors with a PHP/MySQL web app for real-time monitoring and automated irrigation logic, with a validated hardware prototype. Basis for the SoftCOM 2026 paper above.',
    tags: ['ESP32', 'Arduino', 'PHP', 'MySQL'],
    href: 'https://github.com/remzije-sulejmanoska/agri-system'
  },
  {
    name: 'online-doctor-platform',
    subtitle: 'Full-stack telehealth application',
    description:
      'A telehealth platform built end-to-end from a formal software engineering process — feasibility study, UML modeling, a Z formal specification — through to a working system with a symptom-checking engine, doctor booking, and role-based dashboards.',
    tags: ['Node.js', 'Express', 'React', 'SQLite', 'JWT'],
    href: 'https://github.com/remzije-sulejmanoska/online-doctor-platform'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="font-serif text-2xl font-semibold text-ink">Projects</h2>
      <p className="mt-2 max-w-prose text-[15px] text-muted">
        Most of my research becomes working software rather than staying a report.
      </p>

      <div className="mt-8 space-y-10">
        {projects.map((p) => (
          <article key={p.name} className="group relative border-t border-line pt-6 pl-5">
            <span className="absolute -left-px top-6 h-0 w-px bg-cobalt transition-all duration-300 group-hover:h-[calc(100%-2rem)]" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-xl font-medium text-ink transition-colors group-hover:text-cobalt-dark">{p.name}</h3>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
              >
                View on GitHub
              </a>
            </div>
            <p className="mt-1 text-sm text-ink-soft">{p.subtitle}</p>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink-soft">
              {p.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
