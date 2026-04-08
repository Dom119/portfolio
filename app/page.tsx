import { About } from "@/components/About";
import { ContactForm } from "@/components/ContactForm";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header name={site.name} />
      <main className="flex-1">
        <Hero
          name={site.name}
          role={site.role}
          tagline={site.tagline}
          location={site.location}
        />
        <About paragraphs={site.about} skills={site.skills} />
        <Experience items={site.experience} />
        <Projects items={[...site.projects]} />
        <ContactForm email={site.email} />
      </main>
      <Footer
        name={site.name}
        github={site.social.github}
        linkedin={site.social.linkedin}
      />
    </div>
  );
}
