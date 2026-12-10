import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dhanloyd Casio",
  jobTitle: ["Full Stack Developer", "ICT Instructor"],
  url: "https://dhanloyd-portfolio.vercel.app",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Zamboanga Sibugay",
    addressCountry: "PH",
  },
  sameAs: [
    "https://github.com/Dlcasio",
    "https://www.linkedin.com/in/dhanloyd-casio",
  ],
};

export default function Home() {
  return (
    <main className="bg-ink text-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}