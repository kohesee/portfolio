/**
 * The one file to edit when you fork this portfolio.
 *
 * Everything here is identity: who the site is about and where to find them.
 * Page *content* - roles, projects, skills, highlights - lives in `src/data/`.
 * See SETUP.md for the full list and what each file expects.
 */

export const portfolio = {
  /** Shown in the hero, page titles and social cards. */
  name: "Kohese",
  /** One line under the name. Keep it short - it is also the meta description. */
  tagline: "Software engineer building thoughtful digital products.",
  /** Longer form, used for Open Graph and the social hover cards. */
  description:
    "Software engineer building thoughtful digital products, reliable systems, and useful interfaces.",
  location: "India",
  /** IANA zone for the live clock in the banner. */
  timeZone: "Asia/Kolkata",
  /** UTC offset label shown on the social hover cards. */
  utcOffset: "UTC +05:30",

  /** Canonical origin. NEXT_PUBLIC_SITE_URL overrides this at build time. */
  url: "https://kohese.tech",

  /**
   * Usernames only, never full URLs - the code builds the links and the stats
   * fetchers query these directly. Leave a value empty to hide that profile.
   */
  handles: {
    github: "kohese",
    linkedin: "kohese",
    x: "kohese",
    leetcode: "",
    codeforces: "",
    codechef: "",
  },

  /**
   * Guestbook, backed by GitHub Discussions via giscus. Entries live as
   * comments in your repo, so there is no database and no spam - signing
   * requires a GitHub account. Get these from giscus.app after installing the
   * giscus app on the repo. Leave `repoId` empty to hide the guestbook.
   */
  giscus: {
    repo: "kohese/portfolio" as `${string}/${string}`,
    repoId: "",
    category: "",
    categoryId: "",
  },

  /** This site's own source, linked in the footer. Set to "" to hide the link. */
  repo: "https://github.com/kohese/portfolio",

  email: "",
  /** Path under /public. Swap the file and this string together. */
  resume: "",
  /** "Book an intro call" button. Set to "" to hide it. */
  bookingLink: "",

  /**
   * Search Console verification. Paste the `content` value from Google's
   * "HTML tag" method here - just the token, not the whole <meta> tag. Left
   * empty, no verification tag is emitted.
   */
  googleSiteVerification: "",

  /**
   * Toggle optional sections off without deleting their code. The components
   * and routes stay in place, so flipping one back to true is the whole job.
   */
  sections: {
    /** Off until the first post is written - an empty list reads as neglect. */
    blog: false,
    anime: false,
  },

  /**
   * Profile blurbs for the hover cards. GitHub's is replaced by the live bio
   * when the API answers; the other two are always read from here because
   * X and LinkedIn block unauthenticated requests.
   */
  bios: {
    github: "Software engineering and digital products",
    x: "Software engineering and digital products",
    linkedin: "Software engineering and digital products",
  },

  /**
   * X and LinkedIn give no public follower count, so there is nothing to fetch.
   * Put real numbers here to show them, or leave null to show no stat row.
   */
  followers: {
    x: null,
    linkedin: null,
  },
} as const;

export type PortfolioConfig = typeof portfolio;
