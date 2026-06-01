const reasons = [
  {
    title: 'Lightning Fast Delivery',
    description: 'Agile methodology ensures rapid, iterative progress',
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-level security standards in every project',
  },
  {
    title: 'Dedicated Teams',
    description: 'Expert developers assigned to your success',
  },
  {
    title: 'Flexible Collaboration',
    description: 'Remote-friendly process with regular progress updates',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-slate-50">
      <div className="container-custom">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm uppercase tracking-[0.24em] text-primary-700">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">What Sets Us Apart</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600 max-w-2xl">
            We don't just build software — we build partnerships that drive lasting success.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map((item) => (
            <div key={item.title} className="section-card">
              <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
