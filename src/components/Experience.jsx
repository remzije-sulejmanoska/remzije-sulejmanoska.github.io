const experience = [
  {
    role: 'STEM, Programming & Robotics Instructor',
    org: 'Center for Education and Innovative Learning – STEMLab',
    location: 'Tetovo, North Macedonia',
    dates: 'Jan 2026 – Present',
    current: true,
    bullets: []
  },
  {
    role: 'Data Scientist Intern',
    org: 'UBS',
    location: 'Zurich, Switzerland',
    dates: 'Jul 2025 – Oct 2025',
    bullets: [
      'Applied machine learning algorithms (XGBoost, neural networks) across supervised, unsupervised, and reinforcement learning paradigms, building Python-based solutions with Pandas, scikit-learn, TensorFlow, and PyTorch.',
      'Presented data-driven insights to internal stakeholders, translating complex analysis into clear, actionable recommendations.'
    ]
  },
  {
    role: 'Data Scientist',
    org: 'EUTech Engineers Association',
    location: 'Madrid, Spain',
    dates: 'Jul 2024 – Dec 2024',
    bullets: [
      'Worked on an IoT-focused data project, using Python and SQL to process sensor data and identify the most relevant variables for analysis.',
      'Built a predictive model grounded in mathematical study of the underlying data patterns.'
    ]
  },
  {
    role: 'Computer Systems Administration',
    org: 'EUTech Engineers Association',
    location: 'Madrid, Spain',
    dates: 'Jul 2023 – Sep 2023',
    bullets: []
  }
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="font-serif text-2xl font-semibold text-ink">Experience</h2>

      <ol className="mt-10 border-l border-line pl-8">
        {experience.map((e) => (
          <li key={e.role + e.org} className="relative pb-10 last:pb-0">
            <span
              className={`absolute -left-[calc(2rem+4.5px)] top-1.5 h-[9px] w-[9px] rounded-full ${
                e.current ? 'bg-cobalt' : 'border-2 border-line bg-paper'
              }`}
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-medium text-ink">{e.role}</p>
              <p className="text-sm text-muted">{e.dates}</p>
            </div>
            <p className="mt-0.5 text-sm text-ink-soft">
              {e.org} · {e.location}
            </p>
            {e.bullets.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-[14px] leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-4 border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink">Education</h2>
        <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="font-medium text-ink">B.Sc. Computer Science</p>
            <p className="text-sm text-ink-soft">University of Tetova · GPA 10.00/10.00</p>
          </div>
          <p className="text-sm text-muted">Oct 2022 – Jul 2026</p>
        </div>
        <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-ink-soft">
          Bachelor's thesis: <em>"Explainability and Security in Machine Learning:
          A Comparative Analysis of SHAP and LIME through an Interactive Web Platform."</em>
        </p>
      </div>
    </section>
  );
}
