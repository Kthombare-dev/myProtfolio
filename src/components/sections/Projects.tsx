import Image from "next/image";
import { ProjectStack } from "@/components/interactive/ProjectStack";
import { ArchitectureSketch } from "@/components/ui/ArchitectureSketch";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { InView } from "@/components/ui/InView";
import { Tape } from "@/components/ui/Tape";
import { projects, type Project } from "@/content/projects";
import { cssVars } from "@/lib/css-vars";

export function Projects() {
  return (
    <section className="projects" id="work" aria-labelledby="work-title">
      <h2 id="work-title">Things I’ve built</h2>
      <ProjectStack>
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </ProjectStack>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isFlipped = index % 2 === 1;
  return (
    <InView
      as="article"
      className={isFlipped ? "project flip" : "project"}
      style={cssVars({ "--index": index })}
    >
      <div className="project-text">
        <h3>{project.name}</h3>
        <span className="project-context">{project.context}</span>
        <p>{project.summary}</p>
        <p className="contribution">
          <b>My part</b> {project.contribution}
        </p>
        <p className="hard-part">
          <b>The hard part</b>
          {project.hardPart}
        </p>
        <ArchitectureSketch diagram={project.diagram} />
        <p className="tech-stack">{project.stack.join(", ")}</p>
        <div className="project-links">
          <ExternalLink
            className="arrow-link"
            href={project.url}
            aria-label={`See it live: ${project.name}`}
          >
            See it live
          </ExternalLink>
        </div>
      </div>
      <div className="project-shot">
        <div className="photo">
          <Tape className="tape-left" />
          <Tape className="tape-right" />
          <Image
            {...project.screenshot}
            alt={project.screenshot.alt}
            sizes="(max-width: 820px) 90vw, 60vw"
          />
          {project.annotation && <ScreenshotNote text={project.annotation} />}
        </div>
      </div>
    </InView>
  );
}

function ScreenshotNote({ text }: { text: string }) {
  return (
    <>
      <svg className="pen" viewBox="0 0 1000 492" strokeWidth="3" aria-hidden="true">
        <path
          pathLength={1}
          d="M700 322C540 306 290 312 250 342C232 380 400 398 550 394C690 390 780 374 762 344C744 318 590 312 420 324"
        />
        <path
          pathLength={1}
          style={cssVars({ "--delay": "1.1s" })}
          d="M868 236C836 246 800 274 782 312M784 286L780 316L808 304"
        />
      </svg>
      <span className="photo-note">{text}</span>
    </>
  );
}
