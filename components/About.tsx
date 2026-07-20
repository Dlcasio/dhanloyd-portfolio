import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="border-t border-hairline">
      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-[auto,1fr] gap-10">
        <p className="font-mono text-sm text-amber whitespace-nowrap">
          // about
        </p>
        <div className="grid sm:grid-cols-[auto,1fr] gap-8 items-start max-w-2xl">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-lg overflow-hidden border border-hairline shrink-0 mx-auto sm:mx-0">
            <Image
              src="/profile.jpg"
              alt="Dhanloyd Casio"
              width={256}
              height={256}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-5 text-muted text-lg leading-relaxed">
            <p>
              I'm a full-stack developer from Zamboanga Sibugay, Philippines,
              with a background that spans both building software and
              teaching it. I graduated with a BS in Information Technology
              from Dr. Aurelio Mendoza Memorial Colleges in 2018, and have
              since worked as a computer instructor and, most recently, as a
              software developer at{" "}
              <span className="text-text">WAP IT</span>, where I architected
              full-stack applications now serving hundreds of thousands of
              active users.
            </p>
            <p>
              My day-to-day sits across the whole stack: designing RESTful
              APIs with JWT authentication, shaping PostgreSQL schemas that
              hold up under concurrent load, and building React/TypeScript
              interfaces and component libraries that keep feature work fast.
            </p>
            <p>
              Before that, I spent a year and a half as a programming
              instructor, guiding{" "}
              <span className="text-text">320+ students</span> across 8
              sections through building complete full-stack CRUD applications
              from wireframe to deployment — an experience that shapes how I
              write code today: clearly, and in a way someone else could pick
              up.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}