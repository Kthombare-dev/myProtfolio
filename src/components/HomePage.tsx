import { Header } from "@/components/layout/Header";
import { InitialSection } from "@/components/interactive/InitialSection";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Leadership } from "@/components/sections/Leadership";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { JsonLd } from "@/components/ui/JsonLd";
import { structuredData } from "@/lib/structured-data";
import type { SectionId } from "@/lib/site";

export function HomePage({ openAt }: { openAt?: SectionId }) {
  return (
    <>
      <JsonLd data={structuredData} />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Leadership />
      </main>
      <Contact />
      {openAt && <InitialSection id={openAt} />}
    </>
  );
}
