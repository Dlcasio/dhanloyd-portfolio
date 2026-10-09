const links = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-hairline bg-ink/80 backdrop-blur">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 h-16">
        <a
          href="#top"
          className="font-mono text-sm text-text tracking-tight"
        >
          <span className="text-amber">~/</span>dhanloyd-casio
        </a>
        <ul className="hidden sm:flex items-center gap-6 font-mono text-sm text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-accent transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/Dhanloyd_Casio_Resume.docx"
          download
          className="font-mono text-sm px-4 py-2 rounded border border-accent text-accent hover:bg-accent hover:text-ink transition-colors"
        >
          resume.pdf
        </a>
      </nav>
    </header>
  );
}
