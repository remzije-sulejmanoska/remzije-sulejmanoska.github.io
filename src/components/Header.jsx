export default function Header() {
  const links = [
    { href: '#publications', label: 'Publications' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8">
      <a href="#top" className="font-serif text-lg font-semibold text-ink">
        Remzije Sulejmanoska
      </a>
      <nav className="hidden gap-6 text-sm text-ink-soft sm:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hover:text-ink">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
