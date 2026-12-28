export const intents = [
  {
    id: "hiring",
    label: "I’m hiring",
    subject: "Let’s talk about an opportunity",
    placeholder: "Tell me a little about the role, your team, or what you’re looking for...",
  },
  {
    id: "project",
    label: "I have a project",
    subject: "Let’s build something together",
    placeholder:
      "Tell me about your idea, the problem you’re solving, or what you’d like to build...",
  },
  {
    id: "hello",
    label: "Just saying hello",
    subject: "A little note from your portfolio",
    placeholder: "Something caught your attention? I’d love to hear about it...",
  },
] as const;

export type Intent = (typeof intents)[number];
