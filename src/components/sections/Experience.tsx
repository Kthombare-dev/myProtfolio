import { ExternalLink } from "@/components/ui/ExternalLink";
import { InView } from "@/components/ui/InView";
import { RichText } from "@/components/ui/RichText";
import { Tape } from "@/components/ui/Tape";
import { certificates, education, jobs, projectsDelivered, type Job } from "@/content/experience";
import { cssVars } from "@/lib/css-vars";
import { formatMonth } from "@/lib/dates";

const COMMAND = "git log --graph career";

export function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Where I’ve worked</h2>
      <InView className="terminal">
        <div className="terminal-bar">ketan@indore: ~/career</div>
        <div className="terminal-body">
          <p className="prompt">
            <i>$</i>
            <span className="command" style={cssVars({ "--characters": COMMAND.length })}>
              {COMMAND}
            </span>
          </p>
          <ol>
            {jobs.map((job) => (
              <JobEntry key={job.company} job={job} />
            ))}
          </ol>
        </div>
        <p className="terminal-footer">
          <span>
            <i>$</i> ls projects | wc -l
          </span>
          <span>
            <b>{projectsDelivered}</b> projects delivered
          </span>
        </p>
      </InView>
      <EducationCard />
    </section>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <li>
      <div className="job-heading">
        <h3>{job.company}</h3>
        <span className="job-dates">
          <time dateTime={job.start}>{formatMonth(job.start)}</time> –{" "}
          {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : "Present"}
        </span>
      </div>
      <p className="job-role">
        {job.role} · {job.type}
        {job.certificate && (
          <>
            {" "}
            <ExternalLink href={job.certificate} aria-label={`${job.company} certificate`}>
              certificate
            </ExternalLink>
          </>
        )}
      </p>
      <ul>
        {job.points.map((point) => (
          <li key={point}>
            <RichText>{point}</RichText>
          </li>
        ))}
      </ul>
    </li>
  );
}

function EducationCard() {
  return (
    <div className="education graph-paper">
      <Tape style={{ left: "50%", marginLeft: -60, top: -16, transform: "rotate(-2deg)" }} />
      <h3>{education.degree}</h3>
      <p>
        {education.school}, {education.city}
        <br />
        {education.years}, {education.grade}
      </p>
      <h3>Certified in</h3>
      <p className="certificates">
        {certificates.map(({ name, url }) => (
          <ExternalLink key={url} href={url}>
            {name}
          </ExternalLink>
        ))}
      </p>
    </div>
  );
}
