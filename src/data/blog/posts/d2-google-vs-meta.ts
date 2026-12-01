import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const googleVsMetaPost: BlogPost = {
  slug: "google-ads-vs-meta-ads-clinics",
  title: "Google Ads vs Meta ads for aesthetics clinics: which first?",
  seoTitle: "Google Ads vs Facebook Ads for UK Clinics | Zyverra",
  metaDescription:
    "Google Ads vs Facebook ads for UK clinics: how search and social ads differ, the policies for each, and how to choose which to run first. Read the guide.",
  excerpt:
    "How Google Ads and Meta ads differ for aesthetics clinics, the rules for each, and a simple way to decide which to start with.",
  date: "2026-11-11",
  updated: "2026-11-11",
  category: "Ads",
  targetKeyword: "Google Ads vs Facebook ads clinic",
  image: "/blog/google-ads-vs-meta-ads-clinics/og",
  imageAlt: "Google Ads vs Meta ads for aesthetics clinics",
  servicePath: "/meta-ads-for-aesthetic-clinics",
  body: [
    {
      type: "answer",
      text: "Google Ads reach people who are already searching for a treatment, so they suit clinics with clear, in-demand services and strong treatment pages. Meta ads reach people who aren't searching yet, so they suit building demand, launching treatments and showing your clinic. Most clinics should start with whichever matches their biggest gap: being found by people searching, or being discovered by people who aren't.",
    },
    {
      type: "tldr",
      items: [
        "Google = intent: people searching now. Meta = discovery: people scrolling.",
        "Both have healthcare and cosmetic policies, and UK advertising rules apply to both.",
        "Neither works without a strong landing page and fast follow-up.",
        "Get your website and Google Business Profile right before spending on either.",
      ],
    },
    { type: "heading", text: "Facebook ads or Google Ads: which works better for a skin clinic?" },
    {
      type: "paragraph",
      text: "It depends on whether people already search for your treatments locally. Google Ads works best when people know what they want, such as “skin peel near me”, because you appear at the moment they search. Facebook and Instagram ads work better for creating demand: showing your results and personality to local people who weren't searching yet.",
    },
    { type: "heading", text: "What's the core difference between Google Ads and Meta ads?" },
    {
      type: "paragraph",
      text: "Google Ads show your clinic to people who are already looking, for example when they search “laser hair removal Bristol”. Meta ads, on Facebook and Instagram, show your clinic to people based on who they are and what they're interested in, while they scroll. One captures existing demand; the other creates new demand.",
    },
    {
      type: "table",
      caption: "Google Ads vs Meta ads for aesthetics clinics",
      head: ["", "Google Ads (search)", "Meta ads (Facebook & Instagram)"],
      rows: [
        ["Who sees it", "People searching for a treatment", "Adults matching your audience settings"],
        ["Intent", "High: they're looking now", "Lower: they're browsing"],
        ["Best for", "Established, in-demand treatments", "New treatments, building awareness, showing your clinic"],
        ["Creative", "Text ads and your landing page", "Images and video"],
        ["Policies", "Google healthcare and medicines policy", "Meta health, wellness and cosmetic policies"],
        ["UK rules", "CAP Code applies", "CAP Code applies"],
        ["Landing page", "Essential", "Essential"],
      ],
    },
    { type: "heading", text: "What rules apply to Google Ads for clinics?" },
    {
      type: "paragraph",
      text: "Google has a healthcare and medicines policy that restricts how prescription medicines and some health services can be advertised, and these restrictions vary by country (" + cite(SRC.googleAdsHealthcare, "Google Ads policy") + "). On top of that, UK advertising rules apply to the ad and the landing page: prescription-only medicines can't be promoted to the public (" + cite(SRC.asaFineLine, "ASA") + ").",
    },
    { type: "heading", text: "What rules apply to Meta ads for clinics?" },
    {
      type: "paragraph",
      text: "Meta's policies restrict cosmetic procedure ads to people aged 18 and over and prohibit messaging that creates negative self-perception (" + cite(SRC.metaCosmetic, "Meta") + "). UK rules also say cosmetic intervention ads must not be directed at under-18s (" + cite(SRC.asaCosmeticSR, "CAP") + "). Our " + POST("facebook-ads-aesthetic-clinics-uk-playbook", "compliant Facebook ads playbook") + " covers Meta in depth.",
    },
    { type: "heading", text: "When should a clinic start with Google Ads?" },
    {
      type: "list",
      items: [
        "You offer treatments people actively search for in your area",
        "You already have strong treatment pages with prices",
        "You want enquiries from people ready to book soon",
        "Your organic and Map visibility is still building",
      ],
    },
    { type: "heading", text: "When should a clinic start with Meta ads?" },
    {
      type: "list",
      items: [
        "You're launching a new treatment that few people search for yet",
        "Your clinic's look, team and results are a strong selling point",
        "You want to build an audience and awareness locally",
        "You have good photos and short videos to work with",
      ],
    },
    { type: "heading", text: "What should you fix before running either?" },
    {
      type: "paragraph",
      text: "Paid ads amplify what's already there. If your website is slow, your treatment pages are thin or enquiries go unanswered for a day, ads mostly buy more of the same problem. Before you spend, check your " + LINK.websites + " basics, your Google Business Profile and your follow-up process. Our " + POST("clinic-website-not-getting-bookings", "guide to fixing a website that doesn't get bookings") + " is a good place to start.",
    },
    { type: "heading", text: "Can you run both?" },
    {
      type: "paragraph",
      text: "Yes, and many clinics eventually do: Google captures people searching now, Meta builds awareness and brings people back. But start with one, learn what your cost per booked consultation looks like, then add the other. Splitting a small budget across both from day one usually means neither gets enough data to improve.",
    },
    {
      type: "table",
      caption: "A simple decision guide",
      head: ["If your biggest problem is…", "Start with", "Then add"],
      rows: [
        ["People searching can't find you", "Local SEO and Google Ads", "Meta ads"],
        ["Few people know your clinic exists", "Meta ads", "Google Ads for proven treatments"],
        ["Enquiries don't turn into bookings", "Fix follow-up first", "Either, once fixed"],
        ["Website is slow or unclear", "Fix the website first", "Either, once fixed"],
      ],
    },
    {
      type: "checklist",
      title: "Before you spend a pound on ads",
      items: [
        "Fast, clear treatment page or landing page for each campaign",
        "Prices or “price on consultation” shown",
        "No prescription-only medicine promotion in ads or landing pages",
        "Booking and WhatsApp visible on mobile",
        "A plan for same-day replies to enquiries",
        "Tracking that only fires after consent",
      ],
    },
    { type: "heading", text: "How do Google and Meta landing pages differ?" },
    {
      type: "paragraph",
      text: "Someone clicking a Google ad already knows what they want, so the landing page should confirm they've found it fast: the treatment name, price, booking button and key facts in the first screen. Someone clicking a Meta ad is earlier in their thinking, so the page should spend a little more time on reassurance: who you are, what happens at the consultation, results and FAQs. Both need to be fast on mobile and match the ad exactly.",
    },
    { type: "heading", text: "What does a balanced first quarter look like?" },
    {
      type: "table",
      caption: "Illustrative first 90 days",
      head: ["Month", "Focus", "Outcome to look for"],
      rows: [
        ["1", "Fix website, landing pages and follow-up; launch one channel", "Enquiries tracked end to end"],
        ["2", "Improve the best-performing ads and pages", "Lower cost per booked consultation"],
        ["3", "Scale what works; test the second channel with a small budget", "A clear view of both channels"],
      ],
      note: "Illustrative plan; adapt to your clinic, capacity and budget.",
    },
    { type: "heading", text: "What about Google Business Profile and organic search?" },
    {
      type: "paragraph",
      text: "Paid ads stop when you stop paying. A strong Google Business Profile and well-built treatment pages keep bringing enquiries without a cost per click. Most clinics benefit from building those foundations alongside any paid campaign. Read " + POST("google-map-pack-aesthetic-clinic", "how to rank in the Google Map Pack") + " and " + POST("aesthetic-treatment-page-seo", "how to write treatment pages that rank") + ".",
    },
    { type: "heading", text: "How do you track results across both channels?" },
    {
      type: "paragraph",
      text: "Ask every new client how they found you, and record it alongside the booking. Use separate landing pages or tracked links for each channel so enquiries can be attributed. Compare channels on cost per booked consultation and on how many of those clients go on to have treatment, not on clicks or impressions. Remember that tracking pixels need consent before they load.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "We run " + LINK.metaAds + " from £350 a month and build the landing pages on your website. For people searching, our " + LINK.seo + " work builds visibility you don't pay for per click. See " + LINK.pricing + ".",
    },
    {
      type: "faq",
      items: [
        { q: "Are Google Ads or Facebook ads better for clinics?", a: "Neither is always better. Google suits people already searching; Meta suits building awareness. Choose based on your biggest gap." },
        { q: "Can I advertise injectables on Google Ads?", a: "Prescription-only medicines can't be promoted to the public in the UK, and Google has its own healthcare restrictions. Advertise consultations and eligible treatments." },
        { q: "How much should I spend on each?", a: "Start with a modest test budget on one channel, measure cost per booked consultation, then scale what works." },
        { q: "Do I need a landing page for ads?", a: "Yes. A dedicated page that matches the ad converts far better than a homepage." },
        { q: "Should I do SEO or ads first?", a: "If you need enquiries quickly, ads can help while SEO builds. Long term, SEO and a strong Google profile bring enquiries without paying per click." },
      ],
    },
    { type: "sources", items: [SRC.googleAdsHealthcare, SRC.asaFineLine, SRC.metaCosmetic, SRC.asaCosmeticSR, SRC.capCode] },
    { type: "cta", title: "Not sure where to start?", text: "Get a free audit and an honest recommendation, or message us on WhatsApp." },
  ],
};
