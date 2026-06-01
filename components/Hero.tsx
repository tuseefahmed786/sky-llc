export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16 pb-24 bg-white">
      <div className="container-custom relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-3 rounded-full border border-primary-500/30 bg-primary-100/80 px-4 py-2 text-sm text-primary-700">
            🚀 Trusted Technology Partner
          </span>
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
              Transform Your Business with Innovation
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Cutting-edge technology solutions that drive growth, enhance efficiency, and deliver measurable results.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href="#contact" className="btn-primary">Get Started</a>
            <a href="#services" className="btn-secondary">View Our Services</a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="section-card">
              <p className="text-sm uppercase tracking-[0.24em] text-primary-600">Team collaboration</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">Built with care and clear communication</h3>
            </div>
            <div className="section-card">
              <p className="text-sm uppercase tracking-[0.24em] text-primary-600">Technology Solutions</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">Active Client Projects</h3>
              <p className="mt-3 text-slate-600">Agile Delivery Process • 100% Transparent Communication • Focused On Quality Delivery</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-100 to-slate-200 p-6 shadow-glow">
            <div className="relative h-[520px] w-full rounded-[1.75rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
                alt="Professional office workspace with desks and computers"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-6 rounded-3xl bg-white/95 border border-slate-200 p-6 text-slate-900 shadow-xl backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.24em] text-primary-600">Featured</p>
              <h2 className="mt-3 text-2xl font-semibold">Sky Satellite Upgrade LLC</h2>
              <p className="mt-2 max-w-xs text-slate-600">A technology partner for modern teams who want growth, reliability, and speed.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
