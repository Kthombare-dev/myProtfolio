import Image from "next/image";
import { CopyEmailButton } from "@/components/interactive/CopyEmailButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { InView } from "@/components/ui/InView";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <footer className="site-footer" id="contact" aria-labelledby="contact-title">
      <InView className="postcard">
        <div className="postcard-message">
          <h2 id="contact-title">Let’s talk.</h2>
          <p>Hiring, or building something? Tell me what it needs to do.</p>
        </div>
        <address className="postcard-links">
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyEmailButton email={profile.email} />
          <ExternalLink href={profile.links.github}>GitHub</ExternalLink>
          <ExternalLink href={profile.links.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={profile.resume}>Resume</ExternalLink>
        </address>
        <div className="stamp">
          <div>
            <Image
              src={profile.portrait.src}
              width={profile.portrait.width}
              height={profile.portrait.height}
              alt=""
              sizes="170px"
            />
          </div>
        </div>
        <Postmark />
      </InView>
    </footer>
  );
}

function Postmark() {
  return (
    <svg className="postmark" viewBox="0 0 200 110" aria-hidden="true">
      <circle cx="55" cy="55" r="48" />
      <circle cx="55" cy="55" r="32" />
      <text x="55" y="59">
        INDORE
      </text>
      <path d="M104 30q12-8 24 0t24 0t24 0t24 0M104 48q12-8 24 0t24 0t24 0t24 0M104 66q12-8 24 0t24 0t24 0t24 0M104 84q12-8 24 0t24 0t24 0t24 0" />
    </svg>
  );
}
