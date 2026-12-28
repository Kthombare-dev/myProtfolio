"use client";

import { useEffect, useRef, useState } from "react";
import { skillGroups, type Skill } from "@/content/skills";

const allSkills = skillGroups.flatMap((group) => group.skills);
/** The first two groups span the full width; the rest sit side by side in pairs. */
const FULL_WIDTH_GROUPS = 2;

function groupClass(size: number, index: number) {
  const isRightHalf = index >= FULL_WIDTH_GROUPS && index % 2 === 1;
  return `keys-${size}${isRightHalf ? " keys-right" : ""}`;
}

/** Click, tap or type a letter to read where a technology was used. */
export function SkillsKeyboard() {
  const [selected, setSelected] = useState<Skill>();
  const [pressedLetter, setPressedLetter] = useState<string>();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isOnScreen = () => {
      const box = ref.current?.getBoundingClientRect();
      return box !== undefined && box.top < innerHeight * 0.8 && box.bottom > 80;
    };
    const press = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || !isOnScreen()) return;
      const letter = event.key.toLowerCase();
      const matches = allSkills.filter((skill) => skill.shortcut === letter);
      if (matches.length === 0) return;
      setPressedLetter(letter);
      // The same letter again moves on to the next skill that uses it.
      setSelected((current) => {
        const position = current ? matches.indexOf(current) : -1;
        return matches[(position + 1) % matches.length];
      });
    };
    const release = () => setPressedLetter(undefined);

    addEventListener("keydown", press);
    addEventListener("keyup", release);
    return () => {
      removeEventListener("keydown", press);
      removeEventListener("keyup", release);
    };
  }, []);

  return (
    <div className="keyboard" ref={ref}>
      <p className="readout" aria-live="polite">
        <b>{selected?.name ?? "Press a key"}</b>
        <span>{selected?.evidence ?? "and I’ll tell you where I used it."}</span>
      </p>
      {skillGroups.map(({ label, fullLabel, skills }, index) => (
        <ul
          key={label}
          className={groupClass(skills.length, index)}
          aria-label={fullLabel ?? label}
        >
          <li className="key-group">{label}</li>
          {skills.map((skill) => (
            <li key={skill.name}>
              <button
                type="button"
                className={[
                  "key",
                  selected === skill && "selected",
                  pressedLetter === skill.shortcut && "pressed",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-pressed={selected === skill}
                onClick={() => setSelected(skill)}
              >
                <span>
                  {/* Tiny SVG icons gain nothing from the image optimizer. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/logos/${skill.icon}.svg`}
                    alt=""
                    width={24}
                    height={24}
                    loading="lazy"
                  />
                  {skill.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
