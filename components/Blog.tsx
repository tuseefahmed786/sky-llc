const posts = [
  {
    title: 'The Future of AI in Business',
    category: 'AI & Technology',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cloud Migration Best Practices',
    category: 'Cloud & DevOps',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Mobile Security Essentials',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container-custom">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm uppercase tracking-[0.24em] text-primary-700">
            Latest Insights
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">Stay updated with technology trends and best practices</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="section-card overflow-hidden">
              <img src={post.image} alt={post.title} className="h-48 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-primary-700">{post.category}</p>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{post.title}</h3>
                <a href="#contact" className="mt-5 inline-flex text-sm font-semibold text-primary-600 hover:text-primary-700">
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#blog" className="btn-secondary">View All Posts</a>
        </div>
      </div>
    </section>
  );
}
