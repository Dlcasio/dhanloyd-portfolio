import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} Dhanloyd Casio. Built with Next.js.
        </p>
        <Socials />
      </div>
    </footer>
  );
}