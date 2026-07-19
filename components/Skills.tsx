const groups = [
  {
    label: "core",
    items: ["React", "Next.js", "TypeScript", "Node.js / Express", "Tailwind CSS"],
  },
  {
    label: "data & backend",
    items: ["PostgreSQL", "Supabase", "PHP", ".NET / C#", "Prisma"],
  },
  {
    label: "familiar with",
    items: ["Python", "Git", "Vercel", "REST APIs", "JWT Auth", "AI / LLM integration"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-hairline">
      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-[auto,1fr] gap-10">
        <p className="font-mono text-sm text-amber whitespace-nowrap">
          // skills
        </p>
        <div className="space-y-8 max-w-2xl">
          {groups.map((g) => (
            <div key={g.label}>
              <p className="font-mono text-xs text-muted mb-3">
                --{g.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="tag font-mono text-sm px-3 py-1.5 rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
