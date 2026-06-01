const technologies = [
  'React',
  'Node.js',
  'Python',
  'AWS',
  'Docker',
  'Kubernetes',
  'TypeScript',
  'Next.js',
  'Flutter',
  'PostgreSQL',
  'MongoDB',
  'GraphQL',
  'TensorFlow',
  'Azure',
  'React Native',
  'Vue.js',
  'Go',
  'Redis',
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-white">
      <div className="container-custom">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm uppercase tracking-[0.24em] text-primary-700">
            Technologies We Master
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">Cutting-edge tools and frameworks to build the future</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {technologies.map((technology) => (
            <div key={technology} className="section-card flex items-center justify-between">
              <p className="text-lg font-medium text-slate-900">{technology}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
