import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Background } from "@/components/sections/background";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { githubUrl, profile, projects } from "@/lib/portfolio-data";

/**
 * The entire portfolio is one static page. All content is imported from the
 * local JSON files at build time, so no loading boundary or server fetch is
 * required.
 */
export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-backdrop" aria-hidden="true" />

      <Navbar profile={profile} />

      <main id="main" className="flex-1">
        <Hero profile={profile} projects={projects} />
        <About profile={profile} projects={projects} />
        <Skills profile={profile} projects={projects} />
        <Projects projects={projects} githubUrl={githubUrl} />
        <Background profile={profile} />
        <Contact profile={profile} />
      </main>

      <Footer profile={profile} />
    </>
  );
}
