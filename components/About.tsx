export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container-custom grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-primary-200 bg-primary-100/80 px-4 py-2 text-sm text-primary-700">Office workspace</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">About Sky Satellite Upgrade LLC</h2>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            A Technology Partner You Can Grow With. We are a Clarksburg-based technology company focused on building practical digital solutions for modern businesses.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="section-card">
              <h3 className="text-lg font-semibold text-slate-900">Clear and honest communication</h3>
            </div>
            <div className="section-card">
              <h3 className="text-lg font-semibold text-slate-900">Client-focused approach</h3>
            </div>
            <div className="section-card">
              <h3 className="text-lg font-semibold text-slate-900">Cutting-edge technology</h3>
            </div>
            <div className="section-card">
              <h3 className="text-lg font-semibold text-slate-900">Hands-on support from day one</h3>
            </div>
          </div>
          <a href="#contact" className="btn-secondary">Learn More About Us</a>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] bg-white border border-slate-200 shadow-glow">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
            alt="About Sky Satellite Upgrade LLC"
            className="h-[520px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
