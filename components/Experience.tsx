const roles = [
  {
    date: "Aug 2025 – Dec 2025",
    title: "Software Developer",
    org: "WAP IT — Remote, Philippines",
    points: [
      "Architected and shipped full-stack web applications now serving hundreds of thousands of active users",
      "Designed RESTful APIs with JWT authentication that improved data throughput and reduced client-server overhead",
      "Built a reusable React/TypeScript component library that significantly cut new feature development time",
    ],
  },
  {
    date: "Aug 2023 – Mar 2025",
    title: "Computer Instructor — Programming & Systems Development",
    org: "Dr. Aurelio Mendoza Memorial Colleges — Ipil, Zamboanga Sibugay",
    points: [
      "Taught web development, OOP, and system design to 320+ students across 8 sections of 40 each",
      "Guided classes through building complete full-stack CRUD applications from wireframe to deployment",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-t border-hairline">
      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-[auto,1fr] gap-10">
        <p className="font-mono text-sm text-amber whitespace-nowrap">
          // experience
        </p>
        <div className="max-w-2xl space-y-10">
          {roles.map((r) => (
            <div
              key={r.title}
              className="relative pl-6 border-l border-hairline"
            >
              <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent" />
              <p className="font-mono text-xs text-muted mb-1">{r.date}</p>
              <h3 className="font-display font-semibold text-xl text-text">
                {r.title}
              </h3>
              <p className="text-muted text-sm mb-3">{r.org}</p>
              <ul className="space-y-2">
                {r.points.map((p) => (
                  <li key={p} className="text-muted text-[15px] leading-relaxed pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-amber">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
