import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { SectionLink } from "@/components/interactive/SectionLink";
import { Tape } from "@/components/ui/Tape";
import { TOP_ID } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="missing-page">
        <div className="graph-paper">
          <Tape style={{ left: "50%", marginLeft: -60, top: -16, transform: "rotate(-2deg)" }} />
          <h1>This page isn’t here.</h1>
          <p>The link may be old, or the address may have a typo.</p>
          <SectionLink className="button" href="/" sectionId={TOP_ID}>
            Go to the home page
          </SectionLink>
        </div>
      </main>
    </>
  );
}
