import { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#publications', label: 'Publications' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <header
      className={`sticky top-0 z-20 border-b transition-colors ${
        scrolled ? 'border-line bg-paper/85 backdrop-blur' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
        <a href="#top" className="font-serif text-lg font-semibold text-ink">
          Remzije Sulejmanoska
        </a>
        <nav className="hidden items-center gap-7 text-sm text-ink-soft sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-cobalt">
              {l.label}
            </a>
          ))}
          <a
            href="/CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-cobalt/30 px-4 py-1.5 text-cobalt-dark transition-colors hover:border-cobalt hover:bg-cobalt/5"
          >
            CV
          </a>
        </nav>
      </div>
    </header>
  );
}
