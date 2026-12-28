import { Courier_Prime, JetBrains_Mono, Nanum_Pen_Script, Rethink_Sans } from "next/font/google";

// Downloaded at build time and served from this site, so visitors never contact Google.
const sans = Rethink_Sans({ subsets: ["latin"], variable: "--font-sans" });
const hand = Nanum_Pen_Script({ subsets: ["latin"], weight: "400", variable: "--font-hand" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", preload: false });
/** Only the postmark uses this. */
const stamp = Courier_Prime({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-stamp",
  preload: false,
});

export const fontVariables = [sans, hand, mono, stamp].map((font) => font.variable).join(" ");
