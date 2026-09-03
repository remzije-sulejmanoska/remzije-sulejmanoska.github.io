const publications = [
  {
    title: 'Design and Prototype Validation of an AI-Ready IoT Platform for Tobacco Irrigation',
    venue: 'IEEE — SoftCOM 2026',
    date: '2026',
    description:
      'Designed and validated a hardware prototype for an AI-ready IoT smart irrigation system using ESP32 sensors, covering sensor integration, real-time data collection, and a system architecture built to support future AI-driven irrigation decisions.',
    authors: 'R. Sulejmanoska, F. Halili, M. Kasa Halili',
    status: 'Accepted for presentation & publication · Split, Croatia · Sept 17–19, 2026',
    link: null // TODO: add DOI / IEEE Xplore link once published
  },
  {
    title:
      'Data-Driven Analysis of Student Enrollment Trends Using Machine Learning Algorithms: A Case Study of the University of Tetova',
    venue: 'WSEAS Transactions on Advances in Engineering Education',
    date: '2026',
    description:
      'Applied K-Means clustering and a leakage-free trend classification model, evaluated with Leave-One-Out cross-validation, to analyze enrollment patterns at the University of Tetova and produce short-term enrollment forecasts.',
    authors: 'R. Sulejmanoska, F. Halili, M. Kasa Halili',
    status: 'Accepted for publication · Scopus-indexed',
    link: null // TODO: add DOI once published
  }
];

export default function Publications() {
  return (
    <section id="publications" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="font-serif text-2xl font-semibold text-ink">Publications</h2>

      <div className="mt-8 space-y-10">
        {publications.map((p) => (
          <article key={p.title} className="group relative border-t border-line pt-6 pl-5">
            <span className="absolute -left-px top-6 h-0 w-px bg-cobalt transition-all duration-300 group-hover:h-[calc(100%-2rem)]" />
            <h3 className="font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-cobalt-dark">{p.title}</h3>
            <p className="mt-2 text-sm text-cobalt">
              {p.venue}, {p.date}
            </p>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink-soft">
              {p.description}
            </p>
            <p className="mt-3 text-sm text-muted">
              {p.authors} · {p.status}
              {p.link && (
                <>
                  {' · '}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
                  >
                    View paper
                  </a>
                </>
              )}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
