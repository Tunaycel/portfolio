import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { ResearchFeature } from "@/components/ResearchFeature";
import { Contact } from "@/components/Contact";
import { catalog as projects } from "@/lib/catalog";
import { ArrowIcon } from "@/components/ArrowIcon";
const featured = new Set(["pazarpilot", "waymark"]);
export default function Home() {
  return (
    <div className="tour">
      <Header />
      <main id="main">
        <Hero
          projects={projects
            .slice()
            .sort((a, b) => Number(featured.has(b.slug)) - Number(featured.has(a.slug)))
            .map(({ name, summary, stack }) => ({ name, summary, stack }))}
        />
        <Work
          projects={projects.map(({ slug, name, category, summary, role, diagram }) => ({
            href: "/work/" + slug,
            name,
            category,
            summary,
            role,
            diagram,
          }))}
        />
        <ResearchFeature />
        <About />
        <Contact />
      </main>
      <footer className="container footer">
        <span>© {new Date().getFullYear()} Hüseyin Tunay Çelik</span>
        <a href="https://www.linkedin.com/in/huseyin-tunay-celik/">
          LinkedIn <ArrowIcon />
        </a>
      </footer>
    </div>
  );
}
