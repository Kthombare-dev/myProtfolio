import { SkillsKeyboard } from "@/components/interactive/SkillsKeyboard";

export function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">What I work with</h2>
      <SkillsKeyboard />
    </section>
  );
}
