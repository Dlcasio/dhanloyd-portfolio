import Image from "next/image";

const raidkhalid = {
  year: "2023",
  name: "RaidKhalid & Co.",
  tagline: "Official e-commerce platform for a basketball brand",
  description:
    "End-to-end e-commerce system with a product catalog, shopping cart, order management, and admin dashboard. Deployed on Vercel with optimized PostgreSQL queries built to handle high-volume concurrent transactions.",
  stack: ["React", "Node.js", "Supabase", "PayMongo"],
  image: "/projects/cafgu.png",
  live: "https://raidkhalid-co.vercel.app/",
  code: "https://github.com/Dhanloyd/rhaidhalidco",
};

const cafgu = {
  year: "2022",
  name: "CAFGU Lending System",
  tagline: "Loan management for Bayan ng Tungawan",
  image: "/projects/raidkhalid.png",
  live: "https://tungawan-loan-hub.vercel.app/",
  code: null as string | null,
  stack: ["React", "Node.js", ".NET (C#)"],
  problem:
    "Bayan ng Tungawan's CAFGU unit tracked member loans entirely on paper — borrower records, amortization schedules, and payment collection all lived in physical ledgers. That made it slow to check a borrower's standing, easy to lose or miscopy a record, and hard to know at a glance how much was out on loan across the whole unit.",
  approach:
    "I built a lending system with a React front end and a Node.js/.NET (C#) backend, structured around the way the unit actually worked: members, borrowers, active loans, and patrol bases as first-class records instead of loose paper trails. The dashboard surfaces the numbers that mattered day to day — total members, active loans, this month's collectibles, and total loan balance — on a single screen, with quick actions to add a member or loan without digging through menus.",
  outcome:
    "Borrower records, amortization schedules, and payment tracking moved from paper to a system that's checked in seconds instead of pulled from a ledger. The unit can now see its full loan exposure and monthly collectibles at a glance, and new members or loans are entered once instead of copied across multiple paper records — cutting both processing time and the room for manual error.",
};

export default function Projects() {
  return (
    <section id="projects" className="border-t border-hairline">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <p className="font-mono text-sm text-amber mb-10">// projects</p>

        <div className="space-y-24">
          {/* CAFGU — expanded case study */}
          <div>
            <div className="flex items-baseline justify-between mb-6 flex-wrap gap-2">
              <p className="font-mono text-xs text-muted">
                {cafgu.year} — case study
              </p>
              <span className="tag font-mono text-xs px-2.5 py-1 rounded">
                featured
              </span>
            </div>

            <a
              href={cafgu.live}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg overflow-hidden border border-hairline group mb-8"
            >
              <Image
                src={cafgu.image}
                alt="CAFGU Lending System dashboard screenshot"
                width={1400}
                height={860}
                className="w-full h-auto group-hover:scale-[1.01] transition-transform duration-300"
              />
            </a>

            <h3 className="font-display font-semibold text-3xl text-text mb-2">
              {cafgu.name}
            </h3>
            <p className="text-accent text-sm mb-8">{cafgu.tagline}</p>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <p className="font-mono text-xs text-amber mb-2">
                  the problem
                </p>
                <p className="text-muted text-[15px] leading-relaxed">
                  {cafgu.problem}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-amber mb-2">
                  the approach
                </p>
                <p className="text-muted text-[15px] leading-relaxed">
                  {cafgu.approach}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-amber mb-2">
                  the outcome
                </p>
                <p className="text-muted text-[15px] leading-relaxed">
                  {cafgu.outcome}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex flex-wrap gap-2">
                {cafgu.stack.map((s) => (
                  <span
                    key={s}
                    className="tag font-mono text-xs px-2.5 py-1 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href={cafgu.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-4 py-2 rounded bg-accent text-ink font-medium hover:brightness-110 transition"
              >
                Live site ↗
              </a>
            </div>
          </div>

          {/* RaidKhalid — standard card */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <a
                href={raidkhalid.live}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg overflow-hidden border border-hairline group relative"
              >
                <Image
                  src={raidkhalid.image}
                  alt={`${raidkhalid.name} screenshot`}
                  width={1200}
                  height={750}
                  className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-300"
                />
              </a>
            </div>
            <div>
              <p className="font-mono text-xs text-muted mb-2">
                {raidkhalid.year}
              </p>
              <h3 className="font-display font-semibold text-2xl text-text mb-2">
                {raidkhalid.name}
              </h3>
              <p className="text-accent text-sm mb-4">{raidkhalid.tagline}</p>
              <p className="text-muted leading-relaxed mb-5">
                {raidkhalid.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {raidkhalid.stack.map((s) => (
                  <span
                    key={s}
                    className="tag font-mono text-xs px-2.5 py-1 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={raidkhalid.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded bg-accent text-ink font-medium hover:brightness-110 transition"
                >
                  Live site ↗
                </a>
                {raidkhalid.code && (
                  <a
                    href={raidkhalid.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm px-4 py-2 rounded border border-hairline text-text hover:border-accent transition"
                  >
                    Source ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
