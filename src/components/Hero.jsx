import NetworkGraphic from './NetworkGraphic';

const focus = ['Explainable AI', 'Trustworthy ML', 'Data Science', 'Applied AI'];

const stats = [
  { value: '10.00/10.00', label: 'GPA, Computer Science' },
  { value: '2', label: 'accepted papers (IEEE, Scopus)' },
  { value: '4', label: 'end-to-end ML/AI projects' }
];

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 pb-20 pt-10 sm:pt-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap gap-2">
            {focus.map((f) => (
              <span
                key={f}
                className="rounded-full border border-cobalt/25 bg-cobalt/5 px-3 py-1 text-xs text-cobalt-dark"
              >
                {f}
              </span>
            ))}
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.12] text-ink sm:text-[2.75rem]">
            I build interpretable, trustworthy machine learning — and take it
            all the way from formal specification to deployed system.
          </h1>

          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-soft">
            Computer Science graduate working at the intersection of Data
            Science and Artificial Intelligence, with research experience at
            UBS and EUTech Engineers Association.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-cobalt-dark"
            >
              Download CV
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a
              href="mailto:remzije.sulejmanoska@gmail.com"
              className="text-ink underline decoration-line underline-offset-4 hover:decoration-cobalt"
            >
              remzije.sulejmanoska@gmail.com
            </a>
            <a
              href="https://github.com/remzije-sulejmanoska"
              target="_blank"
              rel="noreferrer"
              className="text-ink underline decoration-line underline-offset-4 hover:decoration-cobalt"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/remzije-sulejmanoska"
              target="_blank"
              rel="noreferrer"
              className="text-ink underline decoration-line underline-offset-4 hover:decoration-cobalt"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mx-auto hidden w-full max-w-xs lg:block">
          <NetworkGraphic />
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="font-serif text-2xl font-semibold text-ink">{s.value}</dt>
            <dd className="mt-1 text-sm text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
