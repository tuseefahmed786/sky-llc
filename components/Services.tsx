import Image from 'next/image';

const services = [
  {
    title: 'Web Development',
    description: 'Custom web applications built with cutting-edge technologies',
    imageSrc: '/services/web-development.svg',
    imageAlt: 'Web development graphic',
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile solutions',
    imageSrc: '/services/mobile-app-development.svg',
    imageAlt: 'Mobile app development graphic',
  },
  {
    title: 'Software Development',
    description: 'Enterprise-grade software tailored to your needs',
    imageSrc: '/services/software-development.svg',
    imageAlt: 'Software development graphic',
  },
  {
    title: 'UI/UX Design',
    description: 'Beautiful, user-centric design experiences',
    imageSrc: '/services/ui-ux-design.svg',
    imageAlt: 'UI/UX design graphic',
  },
  {
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure and automation',
    imageSrc: '/services/cloud-devops.svg',
    imageAlt: 'Cloud and DevOps graphic',
  },
  {
    title: 'Cybersecurity',
    description: 'Protect your business from digital threats',
    imageSrc: '/services/cybersecurity.svg',
    imageAlt: 'Cybersecurity graphic',
  },
  {
    title: 'AI & Data Solutions',
    description: 'Harness the power of AI and data analytics',
    imageSrc: '/services/ai-data-solutions.svg',
    imageAlt: 'AI and data solutions graphic',
  },
  {
    title: 'Digital Marketing',
    description: 'Drive growth with data-driven marketing strategies',
    imageSrc: '/services/digital-marketing.svg',
    imageAlt: 'Digital marketing graphic',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container-custom">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm uppercase tracking-[0.24em] text-primary-700">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">Comprehensive technology solutions to help your business thrive in the digital age</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="section-card">
              <div className="mb-6 rounded-3xl bg-primary-50 p-5 shadow-sm">
                <Image
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  width={120}
                  height={120}
                  className="mx-auto"
                />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#contact" className="btn-primary">View All Services</a>
        </div>
      </div>
    </section>
  );
}
