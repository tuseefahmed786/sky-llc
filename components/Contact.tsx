export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container-custom grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-start">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm uppercase tracking-[0.24em] text-primary-700">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Talk to our team and start your next project</h2>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Reach out for a free consultation, project estimate, or to learn how Sky Satellite Upgrade LLC can help your business grow.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="section-card">
              <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Address</p>
              <p className="mt-3 text-slate-900">12221 Elm Forest Court, Unit M, Clarksburg, MD 20871</p>
            </div>
            <div className="section-card">
              <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Phone</p>
              <p className="mt-3 text-slate-900">443 854 1096</p>
            </div>
            <div className="section-card sm:col-span-2">
              <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Email</p>
              <p className="mt-3 text-slate-900">skysatellite.upgrade@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] overflow-hidden border border-slate-200 shadow-glow bg-white">
          <iframe
            title="Sky Satellite Upgrade LLC Office Location"
            src="https://www.google.com/maps?q=12221+Elm+Forest+Court,+Unit+M,+Clarksburg,+MD+20871&output=embed"
            width="100%"
            height="520"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
