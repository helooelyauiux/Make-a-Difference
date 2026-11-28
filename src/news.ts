export type NewsPost = {
  date: string;
  title: string;
  /** Optional. A path under /public, e.g. "/doodles/sun-big.png". Delete the line if you don't have one. */
  image?: string;
  text: string;
};

/**
 * ─────────────────────────────────────────────────────────
 *  ADD A NEWS POST
 *  Copy the block below, paste it at the TOP of the list
 *  (newest first), and change the words. `image` is
 *  optional — delete that line if you don't have one.
 *  Two line breaks in `text` start a new paragraph.
 *
 *  {
 *    date: "Month Day, Year",
 *    title: "Your headline here",
 *    image: "/doodles/sun-big.png",
 *    text: "A sentence or two about what's new.",
 *  },
 * ─────────────────────────────────────────────────────────
 */
export const NEWS_POSTS: NewsPost[] = [
  {
    date: "November 28, 2026",
    title: "Make a Difference is live!",
    text: "NEWS COMING SOON! This is a new project, and I’m still adding content. If you have a cause or news item you’d like to see here, please reach out.",
  },
];
