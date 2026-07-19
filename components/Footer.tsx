export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted">
        <p>© {new Date().getFullYear()} Dhanloyd Casio. Built with Next.js.</p>
        <div className="flex gap-5">
          <a href="https://github.com/Dlcasio" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            github.com/Dlcasio
          </a>
          <a href="mailto:dlcasio98@gmail.com" className="hover:text-accent transition-colors">
            dlcasio98@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
