const interests = [
  {
    title: 'Explainable & Trustworthy AI',
    description:
      'Interpretability methods (SHAP, LIME) and what they actually reveal — including what they leak. My thesis introduced an original Feature Risk Score and a membership inference attack simulation to quantify explanation-based privacy risk.'
  },
  {
    title: 'Applied Machine Learning for Real-World Systems',
    description:
      'Taking ML past benchmark datasets into systems that make real decisions — enrollment forecasting, IoT-driven agriculture, and healthcare triage.'
  },
  {
    title: 'From Specification to Deployment',
    description:
      'Formal specification and engineering discipline as a foundation for models and software that are auditable end to end, not just accurate.'
  }
];

export default function ResearchInterests() {
  return (
    <section id="research" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="font-serif text-2xl font-semibold text-ink">Research Interests</h2>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {interests.map((i) => (
          <div key={i.title} className="border-t border-line pt-5">
            <h3 className="font-serif text-lg font-medium text-ink">{i.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{i.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
