export default function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden bg-slate-50">
      <div className="container-custom rounded-[2rem] bg-white p-12 shadow-premium">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6 text-slate-900">
            <span className="inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm uppercase tracking-[0.24em] text-primary-700">
              🚀 Let's Build Something Amazing
            </span>
            <h2 className="text-4xl font-bold">Ready to Transform Your Business?</h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Join 200+ companies that trust Sky Satellite Upgrade LLC to deliver exceptional results.
            </p>
            <div className="space-y-3 text-slate-600">
              <p>Free Consultation</p>
              <p>NDA Protection</p>
              <p>Expert Team</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <a href="#contact" className="btn-primary">Schedule a Consultation</a>
            <a href="tel:+14438541096" className="btn-secondary">Explore Our Services</a>
            <p className="text-sm text-slate-500">Response time: Within 24 hours • No commitment required</p>
          </div>
        </div>
      </div>
    </section>
  );
}
