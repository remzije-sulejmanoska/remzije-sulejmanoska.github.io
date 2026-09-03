export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-16">
      <div className="border-t border-line pt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink">Get in touch</h2>
        <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink-soft">
          I'm looking toward graduate study in Data Science and Artificial
          Intelligence, and I'm always glad to hear from researchers and
          practitioners working on interpretability, privacy, and applied ML.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href="mailto:remzije.sulejmanoska@gmail.com" className="text-ink underline decoration-line underline-offset-4 hover:decoration-cobalt">
            remzije.sulejmanoska@gmail.com
          </a>
          <a href="https://github.com/remzije-sulejmanoska" target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-cobalt">
            github.com/remzije-sulejmanoska
          </a>
          <a href="https://www.linkedin.com/in/remzije-sulejmanoska" target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-cobalt">
            linkedin.com/in/remzije-sulejmanoska
          </a>
        </div>
      </div>

      <div className="mt-16 border-t border-line pt-8">
        <p className="font-serif text-lg text-ink">
          Explainable AI <span className="text-cobalt">·</span> Trustworthy ML{' '}
          <span className="text-cobalt">·</span> Data Science
        </p>
        <p className="mt-3 text-xs text-muted">
          Tetovo, North Macedonia · {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
