import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const moreGoogleReviewsPost: BlogPost = {
  slug: "more-google-reviews-aesthetic-clinic",
  title: "How to get more Google reviews for your clinic (without breaking the rules)",
  seoTitle: "How to Get More Google Reviews for a UK Clinic",
  metaDescription:
    "How UK aesthetic clinics get more Google reviews within the rules: when to ask, review links, message scripts, replying safely and what UK law now bans.",
  excerpt:
    "A practical, rule-safe system for getting more Google reviews for a UK aesthetics clinic: when to ask, message scripts, replying without breaching confidentiality, and the fake-review law.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "Local SEO",
  targetKeyword: "more Google reviews clinic",
  image: "/blog/more-google-reviews-aesthetic-clinic/og",
  imageAlt: "A client leaving a Google review for her aesthetics clinic on her phone",
  servicePath: "/google-business-profile-for-aesthetic-clinics",
  body: [
    {
      type: "answer",
      text: "To get more Google reviews for your clinic, ask every client at the right moment, usually at the review appointment, and send a direct review link the same day. Ask everyone, not just happy clients, never offer rewards, and reply to each review without confirming any treatment details. A simple routine like this steadily builds reviews.",
    },
    {
      type: "tldr",
      items: [
        "Reviews help you appear on Google Maps and in AI answers, and help clients choose you.",
        "Ask everyone, in person and by message, with a direct review link.",
        "Never offer discounts or gifts for reviews, and never write or buy fake ones; it's illegal in the UK.",
        "Reply to every review, but never confirm that someone is a client or what they had.",
        "Make it a routine, not a campaign: a steady flow looks natural and keeps working.",
      ],
    },
    { type: "heading", text: "Why do Google reviews matter so much for an aesthetics clinic?" },
    {
      type: "paragraph",
      text: "Clients choosing an injector or skin clinic are nervous about safety and results, so they read reviews carefully. Google also uses reviews as part of prominence, one of the factors behind local rankings (" + cite(SRC.gbpRanking, "Google") + "). And AI assistants that recommend local clinics draw on what people say about you online, so a steady stream of genuine, detailed reviews helps you in Maps, in search and in AI answers.",
    },
    { type: "heading", text: "When is the best time to ask a client for a review?" },
    {
      type: "paragraph",
      text: "Ask when the client can judge the result and feels looked after. For most injectables that's the review appointment, around two weeks later. For skin treatments it might be after the second or third session of a course. Asking straight after the first appointment often gets a vague review, or none, because they haven't seen the result yet.",
    },
    {
      type: "table",
      caption: "When to ask, by treatment type",
      head: ["Treatment type", "Best moment to ask", "Why"],
      rows: [
        ["Anti-wrinkle consultations and treatment", "At the review appointment", "The result has settled"],
        ["Lip and facial filler", "At the review, or when swelling has gone", "They can see and share the result"],
        ["Skin courses (peels, microneedling)", "After session two or three", "They've noticed progress"],
        ["Consultation only", "After a helpful consultation", "They can review your advice and manner"],
        ["Any client who says thank you", "Right then", "Goodwill is highest"],
      ],
    },
    { type: "heading", text: "How do you ask for a Google review without being awkward?" },
    {
      type: "paragraph",
      text: "Keep it short, honest and personal. Explain that reviews help other people find a safe, qualified practitioner, then make it effortless: send the link while they're with you or within the hour. Google lets you create a short review link from your Business Profile, which you can share by message, email or a QR code at reception (" + cite(SRC.googleGetReviews, "Google") + ").",
    },
    { type: "subheading", text: "In person" },
    {
      type: "paragraph",
      text: "\"I'm really glad you're happy with it. I'm building my clinic, and reviews help people find a qualified practitioner rather than a cheap one. Would you mind leaving a quick Google review? I'll text you the link now, it takes a minute.\"",
    },
    { type: "subheading", text: "By WhatsApp or text, the same day" },
    {
      type: "paragraph",
      text: "\"Hi Sarah, lovely to see you today. If you have a minute, a Google review would really help others find the clinic: [link]. Thank you! Your aftercare sheet is attached in case you need it.\"",
    },
    {
      type: "paragraph",
      text: "Include the request in your normal aftercare message rather than sending separate promotional messages. Marketing messages need consent under PECR (" + cite(SRC.icoDirectMarketing, "ICO") + "), so keep the review request plain and free of offers.",
    },
    { type: "heading", text: "What's not allowed when asking for reviews?" },
    {
      type: "paragraph",
      text: "Two sets of rules apply: Google's own policies and UK consumer law. Since April 2025, fake reviews and reviews that hide an incentive are a banned practice in the UK, and the CMA can fine businesses directly (" + cite(SRC.cmaReviewsCollection, "GOV.UK") + "). The CMA's guidance says businesses shouldn't write reviews pretending to be customers, commission fake reviews, or offer money or gifts for positive reviews, and that you can be liable for an agency that does it for you (" + cite(SRC.cmaReviews, "CMA") + ").",
    },
    {
      type: "list",
      items: [
        "**No incentives.** Google prohibits offering discounts, free treatments or gifts in exchange for reviews (" + cite(SRC.googleGetReviews, "Google") + ").",
        "**No review gating.** Don't ask only the clients you think are happy, or send unhappy ones elsewhere first; Google treats this as fake engagement (" + cite(SRC.googleContribution, "Google") + ").",
        "**No fake or bought reviews,** including from friends who haven't been clients, staff, or review-selling services.",
        "**No reviewing from the clinic,** such as staff posting on a client's behalf or using the clinic's Wi-Fi tablet for everyone.",
        "**No pressure.** Ask once, maybe remind once, then leave it.",
      ],
    },
    { type: "heading", text: "How should you reply to Google reviews as a clinic?" },
    {
      type: "paragraph",
      text: "Reply to every review within a few days, thank the person, and keep it general. The crucial rule: never confirm that the reviewer is a client or mention what they had. Health information is special category data under UK GDPR (" + cite(SRC.icoSpecialCategory, "ICO") + "), and a public reply saying \"glad your lip filler settled\" discloses it. If a client mentions their own treatment, you still shouldn't add detail.",
    },
    {
      type: "table",
      caption: "Safe and unsafe replies",
      head: ["Instead of", "Say"],
      rows: [
        ["\"So glad your lip filler settled nicely, Sarah!\"", "\"Thank you so much for your kind words, we really appreciate it.\""],
        ["\"You were treated on 3 March and signed the consent form.\"", "\"We're sorry to read this. Please contact us directly so we can help.\""],
        ["\"This person was never happy with any treatment.\"", "\"We take all feedback seriously and would welcome the chance to talk.\""],
      ],
    },
    { type: "heading", text: "How do you handle a negative review?" },
    {
      type: "ordered",
      items: [
        "**Pause.** Don't reply while you're upset.",
        "**Check your records privately** to understand what happened.",
        "**Reply briefly and publicly:** acknowledge, apologise for their experience, and invite them to contact you directly. No treatment details.",
        "**Resolve it privately** by phone or message, following your complaints process.",
        "**Report it only if it breaks Google's rules,** for example if it's fake, offensive or from a competitor. You can't remove a review just because it's negative.",
        "**Learn from it.** One fair negative review among many good ones looks real and rarely puts people off.",
      ],
    },
    { type: "heading", text: "Should a clinic collect reviews on other sites too?" },
    {
      type: "paragraph",
      text: "Focus on Google first, because that's where most local clients look and where reviews feed your Maps ranking. Once you have a steady flow, a few reviews on Facebook or your booking platform help people who check you there. Don't copy Google reviews onto other sites as if they were new, and only quote reviews on your website accurately and with the reviewer's first name or initials. The same rules apply everywhere: genuine, unincentivised and never selectively collected.",
    },
    { type: "heading", text: "How many Google reviews does a clinic need?" },
    {
      type: "paragraph",
      text: "There's no magic number. What matters is that you have more recent, detailed reviews than the clinics you compete with nearby, and that they keep coming. Look at the top three results on Google Maps for your main treatment in your town and aim to match their count, then keep a steady flow. A review every week or two looks far more natural than fifty in a month.",
    },
    {
      type: "checklist",
      title: "Your review routine",
      items: [
        "Create your short Google review link and save it on your phone",
        "Put a QR code at reception and on your aftercare sheet",
        "Ask every client at the right moment for their treatment",
        "Send the link the same day, inside your aftercare message",
        "Never offer anything in return, and never ask only happy clients",
        "Reply to every review within a few days, with no treatment details",
        "Handle negative reviews privately after a short public reply",
        "Check your count against the top three local competitors each month",
      ],
    },
    {
      type: "paragraph",
      text: "Reviews work best alongside a well set-up profile; see our " + POST("google-business-profile-aesthetic-clinic-guide", "Google Business Profile guide") + " and " + POST("google-map-pack-aesthetic-clinic", "how to rank in Google Maps") + ".",
    },
    {
      type: "note",
      text: "This is general guidance, not legal advice. Check Google's current policies and the CMA's guidance before running any review campaign.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "As part of our " + LINK.gbp + " work, we set up your review link and QR code, write review request and reply templates that keep health details private, and show your best reviews on your website. Local SEO starts from £300 a month; see " + LINK.pricing + " or our " + LINK.seo + ".",
    },
    {
      type: "faq",
      items: [
        { q: "Can I offer a discount for a Google review?", a: "No. Google prohibits incentives for reviews, and since April 2025 UK law bans reviews that hide an incentive. Ask everyone, offer nothing, and let clients decide." },
        { q: "Can I ask only my happy clients for reviews?", a: "No. Selectively asking only satisfied clients, known as review gating, breaks Google's rules. Ask every client the same way." },
        { q: "How do I get a direct link to my Google reviews?", a: "Sign in to your Google Business Profile and use the option to ask for reviews; it gives you a short link you can share by message, email or a QR code." },
        { q: "Can I reply to a review by mentioning the client's treatment?", a: "No. Confirming that someone is a client, or what they had, discloses health information. Keep replies general and take detail offline." },
        { q: "Can I get a negative Google review removed?", a: "Only if it breaks Google's policies, for example if it's fake, offensive or a conflict of interest. Reply calmly and resolve it privately instead." },
        { q: "Do Google reviews help with ChatGPT and AI search?", a: "They can. AI assistants draw on public information about businesses, and consistent, genuine reviews are part of what makes a clinic look trustworthy and well known." },
      ],
    },
    {
      type: "sources",
      items: [SRC.gbpRanking, SRC.googleGetReviews, SRC.googleContribution, SRC.cmaReviews, SRC.cmaReviewsCollection, SRC.icoSpecialCategory, SRC.icoDirectMarketing],
    },
    { type: "cta", title: "Want more genuine reviews?", text: "Get a free review of your Google Business Profile and review routine, or message us on WhatsApp." },
  ],
};
