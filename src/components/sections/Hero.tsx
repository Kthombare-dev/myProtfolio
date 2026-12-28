import { HeroEntrance } from "@/components/interactive/HeroEntrance";
import { LanyardBadge } from "@/components/interactive/LanyardBadge";
import { Portrait } from "@/components/interactive/Portrait";
import { SectionLink } from "@/components/interactive/SectionLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { RichText } from "@/components/ui/RichText";
import { Tape } from "@/components/ui/Tape";
import { profile } from "@/content/profile";
import { TOP_ID } from "@/lib/site";

const UNDERLINE = "M4 17C90 6 230 3 394 10C290 13 150 19 62 31C160 25 250 24 330 28";

export function Hero() {
  return (
    <section className="hero" id={TOP_ID} aria-label="Introduction">
      <div className="hero-paper graph-paper">
        <Tape style={{ left: "38%", top: -18, transform: "rotate(1.5deg)" }} />
        <h1>
          <small>
            {profile.name} · {profile.title} <i>{profile.location}</i>
          </small>{" "}
          <span className="line">I turn ideas</span>{" "}
          <span className="line">into products</span>{" "}
          <span className="line">
            <span className="underlined">
              <em>people use.</em>
              <svg
                className="pen"
                viewBox="0 0 400 40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path pathLength={1} d={UNDERLINE} />
              </svg>
            </span>
          </span>
        </h1>
        <p>{profile.introduction}</p>
        <div className="hero-actions">
          <SectionLink className="button" href="/work" sectionId="work">
            See what I’ve built
          </SectionLink>
          <ExternalLink className="arrow-link" href={profile.resume}>
            View Resume
          </ExternalLink>
        </div>
        <div className="milestones">
          <b>A few milestones</b>
          <ul>
            {profile.milestones.map((milestone) => (
              <li key={milestone}>
                <RichText>{milestone}</RichText>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Portrait />
      <LanyardBadge />
      <HeroEntrance />
    </section>
  );
}
