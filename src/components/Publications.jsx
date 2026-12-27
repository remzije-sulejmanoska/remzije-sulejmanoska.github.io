
const publications = [
  {
    title:
      'Design and Prototype Validation of an AI-Ready IoT Platform for Tobacco Irrigation',
    venue: 'IEEE — SoftCOM 2026',
    date: '2026',
    description:
      'Designed and validated a hardware prototype for an AI-ready IoT smart irrigation system using ESP32 sensors, covering sensor integration, real-time data collection, and a system architecture built to support future AI-driven irrigation decisions.',
    authors: 'R. Sulejmanoska, F. Halili, M. Kasa Halili',
    status:
      'Published in IEEE Xplore · Split, Croatia · September 17–19, 2026',
    link: 'https://ieeexplore.ieee.org/document/11761168'
  },
  {
    title:
      'Data-Driven Analysis of Student Enrollment Trends Using Machine Learning Algorithms: A Case Study of the University of Tetova',
    venue:
      'WSEAS Transactions on Advances in Engineering Education, Vol. 23',
    date: '2026, pp. 73–80',
    description:
      'Applied K-Means clustering and a leakage-free trend classification model, evaluated using Leave-One-Out Cross-Validation, to analyze enrollment patterns at the University of Tetova and produce short-term enrollment forecasts.',
    authors:
      'R. Sulejmanoska, F. Halili, M. Kasa Halili, A. Rustemi, G. Xhaferi',
    status: 'Published',
    link: 'https://doi.org/10.37394/232010.2026.23.7'
  }
];

export default function Publications() {
  return (
    <section id="publications" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="font-serif text-2xl font-semibold text-ink">
        Publications
      </h2>

      <div className="mt-8 space-y-10">
        {publications.map((p) => (
          <article
            key={p.title}
            className="group relative border-t border-line pt-6 pl-5"
          >
            <span className="absolute -left-px top-6 h-0 w-px bg-cobalt transition-all duration-300 group-hover:h-[calc(100%-2rem)]" />

            <h3 className="font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-cobalt-dark">
              {p.title}
            </h3>

            <p className="mt-2 text-sm text-cobalt">
              {p.venue}, {p.date}
            </p>

            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink-soft">
              {p.description}
            </p>

            <p className="mt-3 text-sm text-muted">
              <strong>{p.authors}</strong> · {p.status}
              {p.link && (
                <>
                  {' · '}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
                  >
                    {p.link.includes('doi.org') ? 'View DOI' : 'View paper'}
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
