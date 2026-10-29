import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PortfolioError } from "@/components/layout/portfolio-error";
import { PortfolioLoading } from "@/components/layout/portfolio-loading";
import { About } from "@/components/sections/about";
import { Background } from "@/components/sections/background";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { getPortfolioData } from "@/lib/portfolio-data";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-backdrop" aria-hidden="true" />
      <Suspense fallback={<PortfolioLoading />}>
        <PortfolioContent />
      </Suspense>
    </>
  );
}

async function PortfolioContent() {
  const { profile, projects, profileError, projectsError } =
    await getPortfolioData();

  if (!profile || profileError) {
    return <PortfolioError />;
  }

  const githubUrl = profile.socials.find(
    (social) => social.platform === "github",
  )?.url;

  return (
    <>
      <Navbar profile={profile} />
      <main id="main" className="flex-1">
        <Hero profile={profile} projects={projects} />
        <About profile={profile} projects={projects} />
        <Skills profile={profile} />
        <Background profile={profile} />
        <Projects
          projects={projects}
          githubUrl={githubUrl}
          error={projectsError}
        />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
