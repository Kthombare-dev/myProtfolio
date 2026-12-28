import { StudentDots } from "@/components/interactive/StudentDots";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { InView } from "@/components/ui/InView";
import { achievements, leadership } from "@/content/leadership";
import { cssVars } from "@/lib/css-vars";

const TICKET_ANGLES = ["-0.6deg", "0.4deg", "-0.3deg"];

export function Leadership() {
  return (
    <section className="leadership" id="leadership" aria-labelledby="leadership-title">
      <div className="community">
        <div>
          <h2 id="leadership-title">Where I’ve led</h2>
          <h3>
            {leadership.role}, {leadership.organization}
          </h3>
          <p>
            {leadership.school}, {leadership.period}.{" "}
            <ExternalLink
              href={leadership.certificate}
              aria-label={`${leadership.organization} certificate`}
            >
              Certificate
            </ExternalLink>
          </p>
        </div>
        <figure>
          <StudentDots count={leadership.studentsReached} />
          <figcaption>
            <noscript>{leadership.studentsReached} </noscript>students reached through the chapter
          </figcaption>
        </figure>
      </div>
      <InView className="tickets">
        {achievements.map(({ title, detail, certificate }, index) => (
          <div
            key={title}
            className="ticket"
            style={cssVars({ "--rotation": TICKET_ANGLES[index % TICKET_ANGLES.length] })}
          >
            <div>
              <b>{title}</b>
              {detail}
              {certificate && (
                <>
                  {" "}
                  <ExternalLink href={certificate.url} aria-label={certificate.label}>
                    Certificate
                  </ExternalLink>
                </>
              )}
            </div>
          </div>
        ))}
      </InView>
    </section>
  );
}
