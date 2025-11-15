import Link from 'next/link';

export default function Home() {
  const projects = [
    {
      title: 'Portfolio Site Redesign',
      desc: 'Faster load times and clearer case studies',
      href: '#',
    },
    {
      title: 'Taskify — Productivity App',
      desc: 'Lightweight task manager with offline capability',
      href: '#',
    },
    {
      title: 'Docs Hub',
      desc: 'Documentation site with MDX components',
      href: '#',
    },
  ];

  return (
    <div className='max-w-4xl mx-auto p-6'>
      <header className='mb-8'>
        <h1 className='text-3xl font-bold'>Your Name</h1>
        <p className='text-slate-600'>
          Designer & Developer building simple, useful web apps.
        </p>
        <nav className='mt-3 space-x-4'>
          <Link href='/'>Home</Link>
          <Link href='/blog'>Blog</Link>
        </nav>
      </header>

      <section className='mb-8'>
        <h2 className='text-2xl font-semibold'>Selected Projects</h2>
        <div className='grid sm:grid-cols-2 gap-4 mt-4'>
          {projects.map((p) => (
            <article key={p.title} className='p-4 border rounded'>
              <h4 className='font-semibold'>{p.title}</h4>
              <p className='text-sm text-slate-600'>{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id='contact' className='mt-8'>
        <h3 className='text-xl font-medium'>Contact</h3>
        <p className='mt-2 text-slate-600'>
          Email:{' '}
          <a href='mailto:you@example.com' className='underline'>
            you@example.com
          </a>
        </p>
      </section>
    </div>
  );
}
