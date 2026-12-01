import type { BlogBlock, BlogPost } from "./types";
import { websiteCostPost } from "./posts/aesthetic-clinic-website-cost-uk";
import { advertisingRulesPost } from "./posts/botox-advertising-rules-clinic-website";
import { aiSearchPost } from "./posts/get-clinic-recommended-by-chatgpt";
import { softwarePosts } from "./posts/software";
import { websiteChecklistPost } from "./posts/a1-website-checklist";
import { designExamplesPost } from "./posts/a2-design-examples";
import { websiteBuilderPost } from "./posts/a3-website-builder";
import { notGettingBookingsPost } from "./posts/a4-not-getting-bookings";
import { treatmentPageSeoPost } from "./posts/a5-treatment-page-seo";
import { freshaVsWebsitePost } from "./posts/a6-fresha-vs-own-website";
import { nurseWebsitePost } from "./posts/a7-nurse-website";
import { gdprPost } from "./posts/a8-gdpr";
import { gbpGuidePost } from "./posts/b1-gbp-guide";
import { mapPackPost } from "./posts/b2-map-pack";
import { aiOverviewsPost } from "./posts/c2-ai-overviews";
import { facebookAdsPlaybookPost } from "./posts/d1-facebook-ads-playbook";
import { googleVsMetaPost } from "./posts/d2-google-vs-meta";
import { instagramPlanPost } from "./posts/e1-instagram-plan";
import { reelsIdeasPost } from "./posts/e2-reels-ideas";
import { enquiryConversionPost } from "./posts/f1-enquiry-conversion";
import { patientRetentionPost } from "./posts/f2-patient-retention";
import { leavingNhsPost } from "./posts/a9-leaving-nhs";
import { chooseWebDesignerPost } from "./posts/a10-choose-web-designer";
import { localSeoPlanPost } from "./posts/b3-local-seo-90-day-plan";
import { beforeAfterPhotosPost } from "./posts/e3-before-after-photos";
import { aiChatbotPost } from "./posts/f3-ai-chatbot";
import { moreBookingsPost } from "./posts/f4-more-bookings";
import { websiteMistakesPost } from "./posts/a11-website-mistakes";
import { facebookAdsCostPost } from "./posts/d3-facebook-ads-cost";
import { checkAiVisibilityPost } from "./posts/c3-check-ai-visibility";
import { instagramProfilePost } from "./posts/e4-instagram-profile-checklist";
import { startAestheticsBusinessPost } from "./posts/g1-start-aesthetics-business-uk";
import { finishedTrainingPost } from "./posts/g2-finished-aesthetics-training";
import { aestheticsLicencePost } from "./posts/g3-aesthetics-licence-uk";
import { costToStartPost } from "./posts/g4-cost-to-start-aesthetics-business";
import { newPractitionerProblemsPost } from "./posts/g5-new-practitioner-problems";
import { moreGoogleReviewsPost } from "./posts/h1-more-google-reviews";
import { whatToAdvertisePost } from "./posts/h2-what-to-advertise";
import { marketingStrategyPost } from "./posts/h3-marketing-strategy";
import { landingPagesPost } from "./posts/h4-landing-pages";
import { otherSearchPlatformsPost } from "./posts/h5-bing-apple-perplexity";

export type { BlogBlock, BlogPost, BlogCategory } from "./types";

// Clinic guides first; posts 4–16 of the content plan live in
// content/blog/_planned.md and get no placeholder pages.
export const blogPosts: BlogPost[] = [
  // A. Clinic websites
  websiteChecklistPost,
  designExamplesPost,
  websiteBuilderPost,
  notGettingBookingsPost,
  treatmentPageSeoPost,
  freshaVsWebsitePost,
  nurseWebsitePost,
  gdprPost,
  websiteCostPost,
  chooseWebDesignerPost,
  websiteMistakesPost,
  // B. Local SEO
  gbpGuidePost,
  mapPackPost,
  localSeoPlanPost,
  moreGoogleReviewsPost,
  // C. AI search
  aiSearchPost,
  aiOverviewsPost,
  checkAiVisibilityPost,
  otherSearchPlatformsPost,
  // D. Ads
  facebookAdsPlaybookPost,
  googleVsMetaPost,
  facebookAdsCostPost,
  landingPagesPost,
  whatToAdvertisePost,
  // E. Social
  instagramPlanPost,
  reelsIdeasPost,
  beforeAfterPhotosPost,
  instagramProfilePost,
  // F. Growth
  enquiryConversionPost,
  patientRetentionPost,
  moreBookingsPost,
  aiChatbotPost,
  leavingNhsPost,
  marketingStrategyPost,
  // G. Starting an aesthetics business
  startAestheticsBusinessPost,
  finishedTrainingPost,
  aestheticsLicencePost,
  costToStartPost,
  newPractitionerProblemsPost,
  // Compliance + software
  advertisingRulesPost,
  ...softwarePosts,
];

export function getAllPosts(): BlogPost[] {
  // Newest first; ties keep their declared order (clinic guides lead).
  return blogPosts
    .map((post, index) => ({ post, index }))
    .sort((a, b) => b.post.date.localeCompare(a.post.date) || a.index - b.index)
    .map(({ post }) => post);
}

/** The title to show when the post is listed anywhere other than its own page. */
export function listingTitle(post: BlogPost): string {
  return post.listingTitle ?? post.title;
}

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export const blogSlugs = blogPosts.map((p) => p.slug);

/** "11 November 2026" — UK date style. */
export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function blockText(block: BlogBlock): string {
  switch (block.type) {
    case "list":
    case "ordered":
    case "checklist":
    case "tldr":
      return block.items.join(" ");
    case "table":
      return [block.head.join(" "), ...block.rows.map((r) => r.join(" "))].join(" ");
    case "faq":
      return block.items.map((i) => `${i.q} ${i.a}`).join(" ");
    case "sources":
      return "";
    case "cta":
      return `${block.title} ${block.text}`;
    default:
      return block.text;
  }
}

/** External sources cited by a post. */
export function postSources(post: BlogPost) {
  return post.body.flatMap((b) => (b.type === "sources" ? b.items : []));
}

/** Reading time at ~220 words per minute, minimum one minute. */
export function readingMinutes(post: BlogPost): number {
  const words = post.body
    .map(blockText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Stable, URL-safe id for a heading (used by the table of contents). */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[“”"'’‘]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function tableOfContents(post: BlogPost): { id: string; text: string }[] {
  return post.body
    .filter((b): b is Extract<BlogBlock, { type: "heading" }> => b.type === "heading")
    .map((b) => ({ id: headingId(b.text), text: b.text }));
}

/** Three related posts: same category first, then the most recent others. */
// Hand-picked "Related guides". Each existing guide gets one link to the newer
// guide that extends it, and each newer guide links back to its siblings (posts
// on a neighbouring keyword are always linked both ways). Everything else is
// filled by category.
const RELATED: Record<string, string[]> = {
  "aesthetic-clinic-website-checklist": ["aesthetic-clinic-website-mistakes"],
  "aesthetic-clinic-website-design-examples": ["choose-web-designer-clinic-avoid-scams"],
  "wix-squarespace-or-custom-clinic-website": ["choose-web-designer-clinic-avoid-scams"],
  "clinic-website-not-getting-bookings": ["get-more-bookings-aesthetics-clinic"],
  "aesthetic-treatment-page-seo": ["local-seo-aesthetic-clinic-90-day-plan"],
  "fresha-treatwell-or-own-website": ["does-aesthetics-clinic-need-ai-chatbot"],
  "aesthetic-nurse-website-starting-out": ["leaving-nhs-start-aesthetics-business-online", "finished-aesthetics-training-what-next"],
  "clinic-website-gdpr-cookies": ["before-and-after-photos-consent-asa"],
  "aesthetic-clinic-website-cost-uk": ["choose-web-designer-clinic-avoid-scams"],
  "google-business-profile-aesthetic-clinic-guide": ["local-seo-aesthetic-clinic-90-day-plan"],
  "google-map-pack-aesthetic-clinic": ["local-seo-aesthetic-clinic-90-day-plan"],
  "get-clinic-recommended-by-chatgpt": ["check-ai-assistants-mention-clinic"],
  "google-ai-overviews-aesthetic-clinics": ["check-ai-assistants-mention-clinic"],
  "facebook-ads-aesthetic-clinics-uk-playbook": ["facebook-ads-cost-aesthetic-clinic-uk"],
  "google-ads-vs-meta-ads-clinics": ["facebook-ads-cost-aesthetic-clinic-uk"],
  "instagram-content-plan-aesthetic-clinic": ["instagram-profile-checklist-aesthetic-clinic"],
  "reels-ideas-aesthetic-clinics": ["instagram-profile-checklist-aesthetic-clinic"],
  "clinic-enquiry-conversion": ["does-aesthetics-clinic-need-ai-chatbot"],
  "aesthetic-clinic-patient-retention": ["get-more-bookings-aesthetics-clinic"],
  "botox-advertising-rules-clinic-website": ["before-and-after-photos-consent-asa"],
  // Newer guides → their siblings
  "aesthetic-clinic-website-mistakes": ["aesthetic-clinic-website-checklist", "clinic-website-not-getting-bookings"],
  "facebook-ads-cost-aesthetic-clinic-uk": ["facebook-ads-aesthetic-clinics-uk-playbook", "google-ads-vs-meta-ads-clinics"],
  "check-ai-assistants-mention-clinic": ["get-clinic-recommended-by-chatgpt", "google-ai-overviews-aesthetic-clinics"],
  "instagram-profile-checklist-aesthetic-clinic": ["instagram-content-plan-aesthetic-clinic", "reels-ideas-aesthetic-clinics"],
  "choose-web-designer-clinic-avoid-scams": ["aesthetic-clinic-website-cost-uk", "wix-squarespace-or-custom-clinic-website"],
  "local-seo-aesthetic-clinic-90-day-plan": ["google-business-profile-aesthetic-clinic-guide", "google-map-pack-aesthetic-clinic"],
  "before-and-after-photos-consent-asa": ["botox-advertising-rules-clinic-website", "clinic-website-gdpr-cookies"],
  "get-more-bookings-aesthetics-clinic": ["clinic-website-not-getting-bookings", "aesthetic-clinic-patient-retention"],
  "does-aesthetics-clinic-need-ai-chatbot": ["clinic-enquiry-conversion", "fresha-treatwell-or-own-website"],
  "leaving-nhs-start-aesthetics-business-online": ["how-to-start-an-aesthetics-business-uk", "aesthetic-nurse-website-starting-out", "instagram-content-plan-aesthetic-clinic"],
  // Starting an aesthetics business: each guide links to its siblings
  "how-to-start-an-aesthetics-business-uk": ["do-you-need-a-licence-for-aesthetics-uk", "cost-to-start-an-aesthetics-business-uk", "finished-aesthetics-training-what-next"],
  "finished-aesthetics-training-what-next": ["how-to-start-an-aesthetics-business-uk", "aesthetics-business-problems-new-practitioners", "aesthetic-nurse-website-starting-out"],
  "do-you-need-a-licence-for-aesthetics-uk": ["how-to-start-an-aesthetics-business-uk", "botox-advertising-rules-clinic-website", "cost-to-start-an-aesthetics-business-uk"],
  "cost-to-start-an-aesthetics-business-uk": ["how-to-start-an-aesthetics-business-uk", "aesthetic-clinic-website-cost-uk", "do-you-need-a-licence-for-aesthetics-uk"],
  "aesthetics-business-problems-new-practitioners": ["finished-aesthetics-training-what-next", "get-more-bookings-aesthetics-clinic", "do-you-need-a-licence-for-aesthetics-uk"],
  // Reviews, advertising, strategy, landing pages, other search platforms
  "more-google-reviews-aesthetic-clinic": ["google-business-profile-aesthetic-clinic-guide", "google-map-pack-aesthetic-clinic", "aesthetic-clinic-marketing-strategy"],
  "what-to-advertise-aesthetics-clinic-asa": ["botox-advertising-rules-clinic-website", "before-and-after-photos-consent-asa", "landing-pages-clinic-ads"],
  "aesthetic-clinic-marketing-strategy": ["more-google-reviews-aesthetic-clinic", "landing-pages-clinic-ads", "get-more-bookings-aesthetics-clinic"],
  "landing-pages-clinic-ads": ["what-to-advertise-aesthetics-clinic-asa", "facebook-ads-aesthetic-clinics-uk-playbook", "clinic-enquiry-conversion"],
  "bing-perplexity-gemini-clinics": ["get-clinic-recommended-by-chatgpt", "check-ai-assistants-mention-clinic", "google-ai-overviews-aesthetic-clinics"],
};

export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const picked = (RELATED[post.slug] ?? [])
    .map((slug) => getPost(slug))
    .filter((p): p is BlogPost => Boolean(p));
  const others = getAllPosts().filter((p) => p.slug !== post.slug && !picked.includes(p));
  const same = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...picked, ...same, ...rest].slice(0, count);
}
