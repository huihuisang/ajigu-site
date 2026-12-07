// Keep changes to current pages separate from the hashed legacy guide import.
export const birthdayGuidePath = "/dailyapod/guides/nasa-picture-on-my-birthday/";
export const birthdayGuideTitle = "NASA APOD on Your Birthday: Find the Picture by Date";
export const birthdayGuideDescription =
  "Look up the NASA Astronomy Picture of the Day published on your full birth date, or use Hubble’s month-and-day tool for a different result.";
export const birthdayGuideIntro =
  'Open <a href="https://science.nasa.gov/apod/archive/">NASA’s APOD archive</a> and look up your birth year, month, and day. On iPhone, use <a href="#section-2">DailyApod’s calendar</a> to find the same entry. The date is when NASA published the entry, not necessarily when the image was taken.';

// Discover, Search and Sky artwork stays in the catalog, not in the article
// where it could be mistaken for a screenshot of the relevant workflow.
const decorativeCoverOnly = [
  birthdayGuidePath,
  "/dailyapod/guides/find-apod-by-date/",
  "/dailyapod/guides/apod-widget-iphone/",
];
export const omitUnrelatedGuideCover = (path: string) =>
  decorativeCoverOnly.some((prefix) => path.startsWith(prefix));
