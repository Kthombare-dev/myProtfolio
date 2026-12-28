export type Diagram = {
  /** Read out by screen readers in place of the drawing. */
  label: string;
  boxes: { path: string; label: string; x: number; y: number }[];
  /** `arrow` is the drawn line; `route` is the path the moving dot follows. */
  links: { arrow: string; route: string; seconds: number }[];
  notes: { label: string; x: number; y: number }[];
};

export type Project = {
  name: string;
  context: string;
  summary: string;
  contribution: string;
  hardPart: string;
  stack: string[];
  url: string;
  screenshot: { src: string; alt: string; width: number; height: number };
  diagram: Diagram;
  /** Handwritten arrow and note drawn over the screenshot. */
  annotation?: string;
  /** Set when a company owns the product and Ketan built it as an employee. */
  owner?: { name: string };
};

export const projects: Project[] = [
  {
    name: "Collectent.ai",
    context: "Company product, Developer Bazaar Technologies",
    summary:
      "Helps law firms and collection agencies recover unpaid invoices, so people only step in when they’re needed.",
    contribution:
      "I led its development: the CRM, the API, invoice reading in several languages, reminders and AI calls.",
    hardPart:
      "A reminder must never go out twice. If sending gets cut off, the system checks the mailbox before it tries again.",
    stack: ["React", "Node.js", "Express", "MongoDB", "FastAPI", "Gemini"],
    url: "https://collectent.ai",
    screenshot: {
      src: "/images/projects/collectent.webp",
      alt: "Collectent.ai dashboard with test data: active cases, outstanding balance, daily tasks and AI voice calls",
      width: 1760,
      height: 800,
    },
    diagram: {
      label: "Invoices are read by OCR, land in the CRM and are followed up by a voice agent, on a Node.js API with MongoDB",
      boxes: [
        { path: "M5 14L88 15L88 60L4 62L4 10", label: "OCR", x: 46, y: 45 },
        { path: "M134 13L220 16L222 58L130 60L129 10", label: "CRM", x: 176, y: 45 },
        { path: "M260 15L357 16L354 61L263 58L263 10", label: "Voice", x: 309, y: 45 },
        { path: "M117 112L233 110L236 158L116 156L117 106", label: "Node.js", x: 176, y: 141 },
        { path: "M260 109L357 108L356 156L260 155L262 106", label: "MongoDB", x: 309, y: 141 },
      ],
      links: [
        { arrow: "M92 37Q109.0 31.0 126 37M116 32L126 37L116 42", route: "M92 37Q109.0 31.0 126 37", seconds: 2.03 },
        { arrow: "M224 37Q240.0 31.0 256 37M246 32L256 37L246 42", route: "M224 37Q240.0 31.0 256 37", seconds: 1.64 },
        { arrow: "M176 64Q176.0 78.0 176 104M181 94L176 104L171 94", route: "M176 64Q176.0 78.0 176 104", seconds: 2.08 },
        { arrow: "M238 133Q247.0 127.0 256 133M246 128L256 133L246 138", route: "M238 133Q247.0 127.0 256 133", seconds: 1.7 },
      ],
      notes: [
        { label: "invoices", x: 46, y: 84 },
        { label: "follow-ups", x: 309, y: 84 },
      ],
    },
    owner: { name: "Developer Bazaar Technologies" },
  },
  {
    name: "CivicLens",
    context: "Project by two, January to April 2026",
    summary:
      "Photograph a pothole or an overflowing bin and send it to the city. AI works out what it is and who should fix it.",
    contribution:
      "Most of the back end, with separate access for citizens, officers and admins.",
    hardPart:
      "A report has to go through even when the AI is down. It retries, then files the report under a general department.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Gemini"],
    url: "https://civic-lens-1.vercel.app/",
    screenshot: {
      src: "/images/projects/civiclens.webp",
      alt: "CivicLens home page beside a phone where AI has recognised a garbage dump from a photo",
      width: 1400,
      height: 739,
    },
    diagram: {
      label: "React talks to a Node.js API, which uses Gemini and MongoDB and sends live status updates back",
      boxes: [
        { path: "M5 61L86 61L90 107L5 106L1 56", label: "React", x: 46, y: 91 },
        { path: "M131 62L226 59L224 108L133 104L129 56", label: "Node.js", x: 178, y: 91 },
        { path: "M262 10L358 14L357 57L260 56L257 8", label: "Gemini", x: 308, y: 43 },
        { path: "M262 107L356 108L356 154L262 151L258 102", label: "MongoDB", x: 308, y: 137 },
      ],
      links: [
        { arrow: "M92 83Q109.0 77.0 126 83M116 78L126 83L116 88", route: "M92 83Q109.0 77.0 126 83", seconds: 1.97 },
        { arrow: "M228 72Q241.0 50.0 254 40M244 44L254 40L252 51", route: "M228 72Q241.0 50.0 254 40", seconds: 1.59 },
        { arrow: "M228 94Q241.0 104.0 254 126M252 115L254 126L244 122", route: "M228 94Q241.0 104.0 254 126", seconds: 2.04 },
      ],
      notes: [
        { label: "photo", x: 46, y: 48 },
        { label: "live status", x: 178, y: 130 },
      ],
    },
  },
  {
    name: "Vaultify",
    context: "Personal project, June 2025",
    summary: "Past exam papers in one place, with AI that explains the concepts inside them.",
    contribution:
      "The upload flow, where AI reads a paper and fills in its branch, semester and college. 50+ papers so far.",
    hardPart:
      "Stopping the AI from guessing. If it can’t read a detail clearly, it’s told to leave the field blank for the student to fill in.",
    stack: ["Next.js 14", "TypeScript", "Firebase", "Gemini"],
    url: "https://vaultify-dev.vercel.app/",
    screenshot: {
      src: "/images/projects/vaultify.webp",
      alt: "Vaultify home page with a search bar for exam papers",
      width: 1438,
      height: 708,
    },
    diagram: {
      label: "Next.js talks to Firebase and Gemini",
      boxes: [
        { path: "M7 56L113 56L112 103L6 104L5 54", label: "Next.js", x: 60, y: 89 },
        { path: "M220 10L354 8L351 57L224 56L220 6", label: "Firebase", x: 287, y: 41 },
        { path: "M224 108L354 109L350 154L221 158L219 106", label: "Gemini", x: 287, y: 141 },
      ],
      links: [
        { arrow: "M118 72Q167.0 48.0 216 36M205 34L216 36L209 44", route: "M118 72Q167.0 48.0 216 36", seconds: 1.76 },
        { arrow: "M118 92Q167.0 106.0 216 132M209 123L216 132L205 133", route: "M118 92Q167.0 106.0 216 132", seconds: 1.54 },
      ],
      notes: [
        { label: "papers", x: 150, y: 28 },
        { label: "questions", x: 146, y: 144 },
      ],
    },
    annotation: "ask it anything",
  },
];
