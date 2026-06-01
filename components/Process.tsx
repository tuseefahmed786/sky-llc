const steps = [
  { label: 'Discovery', description: 'We analyze your needs and define clear objectives' },
  { label: 'Planning', description: 'Strategic roadmap with timelines and milestones' },
  { label: 'Execution', description: 'Expert development with continuous communication' },
  { label: 'Delivery', description: 'Seamless launch with ongoing support' },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-slate-50">
      <div className="container-custom">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm uppercase tracking-[0.24em] text-primary-700">
            Our Process
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">How We Work</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600 max-w-2xl">
            A proven methodology that delivers exceptional results every time.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.label} className="section-card">
              <span className="text-sm font-semibold text-primary-700">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">Step 0{index + 1}</h3>
              <p className="mt-3 text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
