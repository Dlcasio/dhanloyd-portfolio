"use client";

import { useEffect, useState } from "react";

const LINES = [
  { prompt: "whoami", output: "Dhanloyd Casio" },
  { prompt: "role --current", output: "Full-Stack Developer" },
  {
    prompt: "location",
    output: "Zamboanga Sibugay, PH → remote, worldwide",
  },
  {
    prompt: "stack --primary",
    output: "React · Next.js · TypeScript · Node.js · .NET",
  },
];

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= LINES.length) {
      setDone(true);
      return;
    }
    const current = LINES[lineIndex].output;
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 22);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 380);
    return () => clearTimeout(t);
  }, [lineIndex, charIndex]);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-16 bg-dot-grid"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/40 to-ink pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-6 py-20 grid lg:grid-cols-[1.1fr,1fr] gap-12 items-center">
        <div>
          <p className="font-mono text-sm text-amber mb-4">
            $ OFFICIAL_STATUS — open to remote work
          </p>
          <h1 className="font-display font-semibold text-5xl sm:text-6xl leading-[1.05] mb-6">
            Building full-stack
            <br />
            products that ship.
          </h1>
          <p className="text-muted text-lg max-w-md mb-8">
            I design and build production web applications end to end —
            from PostgreSQL schema to polished React interface — and I've
            taught 320+ students to do the same.
          </p>
          <div className="flex flex-wrap gap-4 mb-6">
            <a
              href="#projects"
              className="px-5 py-3 rounded bg-accent text-ink font-medium hover:brightness-110 transition"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="px-5 py-3 rounded border border-hairline text-text hover:border-accent transition"
            >
              Get in touch
            </a>
          </div>
          <p className="font-mono text-xs text-muted">
            Open to contract or full-time · GMT+8, flexible overlap with US hours
          </p>
        </div>

        <div className="rounded-lg border border-hairline bg-panel shadow-2xl shadow-black/40 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-hairline bg-panel2">
            <span className="w-3 h-3 rounded-full bg-[#F5A623]" />
            <span className="w-3 h-3 rounded-full bg-[#2F6FED]" />
            <span className="w-3 h-3 rounded-full bg-hairline" />
            <span className="ml-3 font-mono text-xs text-muted">
              zsh — dhanloyd@portfolio
            </span>
          </div>
          <div className="p-5 font-mono text-sm space-y-3 min-h-[220px]">
            {LINES.slice(0, lineIndex + (done ? 0 : 1)).map((line, i) => {
              const isCurrent = i === lineIndex && !done;
              const output = isCurrent
                ? line.output.slice(0, charIndex)
                : line.output;
              return (
                <div key={line.prompt}>
                  <div className="text-muted">
                    <span className="text-amber">➜</span> {line.prompt}
                  </div>
                  <div className="text-text pl-4">
                    {output}
                    {isCurrent && <span className="cursor-blink" />}
                  </div>
                </div>
              );
            })}
            {done && (
              <div className="text-muted">
                <span className="text-amber">➜</span>{" "}
                <span className="cursor-blink" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
