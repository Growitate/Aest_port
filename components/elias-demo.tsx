import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";

/**
 * Sample Elias Monroe author hero content.
 *
 * To add your own transparent cut-out portrait (cropped at the waist),
 * place the image in `/public` (for example `/public/portrait.webp`) and pass:
 *
 * portrait: {
 *   src: "/portrait.webp",
 *   alt: "Portrait of Elias Monroe",
 *   width: 1072,
 *   height: 1336,
 * }
 */
const DEMO_PROPS: EliasProps = {
  brand: { name: "Elias", href: "#top", logo: "/logo.svg" },
  navLinks: {
    left: [
      { label: "Home", href: "#top", active: true },
      { label: "My Skills", href: "#skills" },
    ],
    right: [
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
    ],
  },
  navCta: { label: "Contact", href: "#contact" },
  navStatus: { label: "Writing", detail: "Book Five · Spring" },
  name: { first: "Elias", last: "Monroe" },
  intro: {
    roles: ["Author", "Essayist", "Speaker"],
    headline: ["Writing about", "slow attention", "in fast times."],
    description:
      "Essays and books on deliberate work, quiet routines, and designing days that stay with you.",
  },
  portrait: {
    src: "/portrait.webp",
    alt: "Portrait of Elias Monroe",
    width: 1072,
    height: 1336,
  },
  books: [
    {
      label: "The Latest Book",
      title: "A More Intentional Life",
      coverLines: ["A More", "Intentional", "Life"],
      topics: ["Habits", "Clarity"],
      art: "sunrise",
      colors: { cover: "#f8dccb", type: "#171412", spine: "#ff4829" },
      chapter: "Chapter one",
      chapterTitle: "The First Quiet Hour",
      text: "Most days are spent answering invitations you never meant to accept. Begin with one unhurried hour before the noise arrives.",
    },
    {
      label: "Bestseller",
      title: "Deep Work, Light Life",
      coverLines: ["Deep Work,", "Light Life"],
      topics: ["Focus", "Craft"],
      art: "lamp",
      colors: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" },
      chapter: "Chapter one",
      chapterTitle: "The Desk Lamp",
      text: "Concentration is not a clenched jaw. It is clearing the table until only the single honest sentence remains in the pool of light.",
    },
    {
      label: "Field Notes",
      title: "Notes on Being Here",
      coverLines: ["Notes on", "Being Here"],
      topics: ["Presence", "Walking"],
      art: "path",
      colors: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" },
      chapter: "Chapter one",
      chapterTitle: "Footsteps at Dusk",
      text: "Notice how differently a street behaves when you have nowhere urgent to be. Attention turns familiar corners into new territory.",
    },
    {
      label: "Reader Favorite",
      title: "Small Days, Long Life",
      coverLines: ["Small Days,", "Long Life"],
      topics: ["Time", "Rhythm"],
      art: "days",
      colors: { cover: "#d3e6f1", type: "#171412", spine: "#ff9f80" },
      chapter: "Chapter one",
      chapterTitle: "Twenty Ordinary Mornings",
      text: "A life is rarely changed by a single grand resolve. It shifts quietly on an ordinary Tuesday when you keep a small promise.",
    },
  ],
  bookCard: {
    href: "#projects",
    open: "Open",
    close: "Close and show the next book",
    folio: "1",
  },
  letter: {
    eyebrow: "A letter to tomorrow",
    greeting: "Dear tomorrow,",
    stamp: "Seal & Send",
    postmark: "Open",
    seal: "EM",
    sealing: "Sealed for",
    counter: "Letter",
    messages: [
      "I will leave the phone in another room until the morning page is written and the coffee has gone warm.",
      "I will finish one meaningful thing with care instead of starting six things in a hurry.",
      "I will walk without headphones after lunch and pay attention to the light on the buildings.",
      "I will close the laptop while the evening is still wide enough to read a real chapter.",
    ],
  },
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Substack", href: "https://substack.com" },
    { label: "Goodreads", href: "https://goodreads.com" },
    { label: "X", href: "https://x.com" },
  ],
  splash: {
    drawAt: 0.02,
    drawDuration: 0.32,
    floodAt: 0.24,
    floodDuration: 0.28,
    openAt: 0.52,
    openDuration: 0.42,
    fontTimeout: 0.18,
  },
  motion: {
    delays: {
      nav: 0,
      first: 0.03,
      last: 0.1,
      portrait: 0.15,
      book: 0.22,
      pad: 0.26,
      intro: 0.3,
      socials: 0.4,
    },
    letterStagger: 0.03,
    spotlight: { radius: 145, readyAfter: 0.55 },
  },
};

export function EliasDemo() {
  return <Elias {...DEMO_PROPS} />;
}

export default EliasDemo;
