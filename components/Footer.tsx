const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#industries', label: 'Industries' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

const services = [
  'Web Development',
  'Mobile App Development',
  'Software Development',
  'UI/UX Design',
  'Cloud & DevOps',
  'Cybersecurity',
];

export default function Footer() {
  return (
    <footer className="py-16 bg-slate-100 text-slate-700">
      <div className="container-custom grid gap-12 lg:grid-cols-[1fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">Sky Satellite Upgrade LLC</h3>
          <p className="max-w-md leading-7 text-slate-600">
            Transforming businesses through innovative technology solutions.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-slate-900 mb-4">Services</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-slate-900 mb-4">Quick Links</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-slate-900 transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-custom mt-12 border-t border-slate-200 pt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between text-sm text-slate-500">
        <p>© 2026 Sky Satellite Upgrade LLC. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-6">
          <a href="#" className="hover:text-slate-900">Privacy Policy</a>
          <a href="#" className="hover:text-slate-900">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}
