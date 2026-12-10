import siteMetadata from "./siteMetadata";
import { getPageOgImageUrl } from "../lib/og-image";

// Social cards for pages that aren't log entries. Rendered by src/pages/og/page/[page].png.ts
export const OG_PAGES = {
  home: {
    labels: ["Logbook"],
    title: siteMetadata.siteName,
    // The intro minus its last sentence, so it fits the card without an ellipsis
    description: siteMetadata.siteDescription.replace(/ Located in .*$/, ""),
  },
  posts: {
    labels: ["The archive"],
    title: "The log, by year",
    description: "Every entry in Queen Raae's logbook, newest first, grouped by year.",
  },
  press: {
    labels: ["Elsewhere"],
    title: "Press",
    description: "Articles about Queen Raae and podcasts she's been a guest on.",
  },
  collected: {
    labels: ["Collected"],
    title: "Collected",
    description: "UI details Queen Raae has spotted around the web, pinned like specimens.",
  },
  happiness: {
    labels: ["Happiness"],
    title: "Happiness",
    description: "Photos of small things that made Queen Raae happy.",
  },
  contact: {
    labels: ["Get in touch"],
    title: "Get in touch",
    description: "Want Queen Raae on your stage, your podcast or your project? Tell her a little about it.",
  },
  about: {
    labels: ["About"],
    title: "About",
    description: "Queen Raae is Benedicte Raae, a developer in Oslo and co-captain of Lilly Labs.",
  },
} satisfies Record<string, { labels: string[]; title: string; description: string }>;

export type OgPage = keyof typeof OG_PAGES;

export function getOgPageImage(name: OgPage): string {
  const { title, description } = OG_PAGES[name];
  return getPageOgImageUrl(name, title, description);
}
