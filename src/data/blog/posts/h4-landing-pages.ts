import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const landingPagesPost: BlogPost = {
  slug: "landing-pages-clinic-ads",
  title: "Landing pages for clinic ads: what actually converts",
  seoTitle: "Clinic Ad Landing Pages That Convert (UK Guide)",
  metaDescription:
    "What a landing page for aesthetic clinic ads needs to turn clicks into bookings: message match, the first screen, proof, FAQs, speed and UK ad rules.",
  excerpt:
    "How to build a landing page for aesthetic clinic ads that turns clicks into consultations: message match, the first screen, trust, FAQs, forms vs booking, speed, tracking and UK compliance.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "Ads",
  targetKeyword: "clinic ad landing page",
  image: "/blog/landing-pages-clinic-ads/og",
  imageAlt: "A phone showing an aesthetic clinic landing page with a booking button",
  servicePath: "/meta-ads-for-aesthetic-clinics",
  body: [
    {
      type: "answer",
      text: "A landing page for clinic ads should match the ad exactly, show the treatment, price or consultation offer and a booking button on the first screen, then build trust with your qualifications, genuine photos, reviews and FAQs. It must load fast on mobile, follow UK advertising rules and track bookings with consent. Never send ad traffic to your homepage.",
    },
    {
      type: "tldr",
      items: [
        "One ad, one treatment, one page.",
        "The first screen must answer: what, who for, how much, how to book.",
        "Trust sells aesthetics: qualifications, real results, reviews, safety.",
        "Fast on mobile, or the ad spend is wasted.",
        "Track bookings, not clicks, and only with consent.",
      ],
    },
    { type: "heading", text: "Why shouldn't you send clinic ads to your homepage?" },
    {
      type: "paragraph",
      text: "Because someone who clicked an ad about a specific skin treatment has to hunt for it on a homepage, and most won't. A dedicated page repeats the ad's promise, answers that treatment's questions and has one clear next step. Google also rates how relevant and useful your landing page is to the ad when it decides how your ads perform (" + cite(SRC.googleAdsLandingPage, "Google Ads") + ").",
    },
    { type: "heading", text: "What should be on the first screen of a clinic landing page?" },
    {
      type: "paragraph",
      text: "On a phone, the first screen decides whether people stay. It needs a headline that matches the ad, a one-line description of who it's for, a price or \"from\" price where the rules allow, and a booking or enquiry button. Add a small trust line, such as your profession and your Google rating.",
    },
    {
      type: "table",
      caption: "Message match: ad to landing page",
      head: ["The ad says", "The first screen should say"],
      rows: [
        ["\"Skin consultation for acne scarring in Bristol\"", "\"Acne scarring treatment in Bristol, consultation £30\" plus a booking button"],
        ["\"Natural lip enhancement by a registered nurse\"", "\"Natural lip filler by [name], registered nurse\" plus a booking button"],
        ["\"Concerned about lines and wrinkles?\"", "\"Lines and wrinkles consultation\" plus a booking button; no medicine named"],
      ],
    },
    { type: "heading", text: "What builds trust on an aesthetics landing page?" },
    {
      type: "list",
      items: [
        "**Who treats them:** a real photo, profession, registration and training.",
        "**Genuine results:** consented, unedited before-and-after photos of your own clients (" + cite(SRC.asaBeforeAfter, "CAP") + ").",
        "**Reviews:** a few recent Google reviews, quoted accurately.",
        "**What happens:** consultation, treatment, aftercare and the review appointment.",
        "**Safety:** how you assess suitability and handle complications.",
        "**Location:** where the clinic is, parking and opening times.",
      ],
    },
    { type: "heading", text: "What does a good clinic landing page look like, from top to bottom?" },
    {
      type: "paragraph",
      text: "Here is an annotated example for a skin treatment campaign in one town. Each section has one job: keep the visitor moving towards booking.",
    },
    {
      type: "ordered",
      items: [
        "**First screen:** \"Acne scarring treatment in Bristol\", one line on who it's for, \"Consultation £30\", a Book button and \"Registered nurse · 4.9 on Google\".",
        "**The problem, in their words:** two or three sentences about how scarring affects them and what's realistically possible.",
        "**Who treats you:** your photo, profession, registration and the training behind this treatment.",
        "**Results:** two or three consented, unedited before-and-after pairs with a note that results vary.",
        "**What happens:** consultation, treatment plan, sessions, downtime and aftercare in simple steps.",
        "**Prices:** per session and per course, with what's included.",
        "**Reviews:** three recent Google reviews, quoted accurately.",
        "**FAQs:** the five or six questions people ask most, including who it isn't suitable for.",
        "**Final call to action:** the Book button again, WhatsApp, and the clinic's address and parking.",
      ],
    },
    {
      type: "paragraph",
      text: "Keep the navigation minimal on a dedicated ad page. Every extra menu link is a way to wander off; a logo linking home and a booking button are usually enough.",
    },
    { type: "heading", text: "Should you build separate landing pages for Google and Meta ads?" },
    {
      type: "paragraph",
      text: "Sometimes. People clicking a Google search ad already know what they want, so a page that gets straight to price and booking works well. People clicking a Meta ad were scrolling, not searching, so they often need more explanation and reassurance before booking. Start with one strong treatment page, then create a variation for Meta if your social traffic enquires less often than your search traffic.",
    },
    { type: "heading", text: "Which questions should a landing page answer?" },
    {
      type: "paragraph",
      text: "Put the five or six questions clients ask most into an FAQ near the bottom: does it hurt, how long does it last, what's the downtime, how much does it cost, who isn't it suitable for, and what happens at the consultation. Answering these on the page removes the hesitation that stops people booking, and saves you time in DMs.",
    },
    { type: "heading", text: "Should a landing page use a booking link or an enquiry form?" },
    {
      type: "table",
      caption: "Booking link or enquiry form?",
      head: ["Option", "Best for", "Watch out for"],
      rows: [
        ["Direct online booking", "Simple, lower-priced treatments and consultations", "Make sure it opens straight to the right treatment"],
        ["Short enquiry form", "Higher-value or consultation-led treatments", "Reply within the hour or you'll lose them"],
        ["WhatsApp button", "Clients who prefer to chat first", "Have answers and the booking link ready"],
      ],
    },
    {
      type: "paragraph",
      text: "Keep forms short: name, phone or email, treatment and a free-text question. Don't ask for medical history on an ad landing page; collect that securely at consultation. Our guide to " + POST("clinic-enquiry-conversion", "clinic enquiry conversion") + " covers replying fast.",
    },
    { type: "heading", text: "How fast does a clinic landing page need to be?" },
    {
      type: "paragraph",
      text: "As fast as you can make it on a phone with average mobile data. Google's Core Web Vitals are a good target: the main content should appear within about 2.5 seconds, the page shouldn't jump around as it loads, and it should respond quickly to taps (" + cite(SRC.webVitals, "web.dev") + "). Test with PageSpeed Insights (" + cite(SRC.pageSpeed, "Google") + "). Compress images, avoid heavy sliders and video autoplay, and remove scripts you don't need.",
    },
    { type: "heading", text: "Which UK rules apply to ad landing pages?" },
    {
      type: "list",
      items: [
        "**No prescription-only medicines:** promote a consultation for the concern instead (" + cite(SRC.asaPomWebsites, "CAP") + ").",
        "**Adults only:** cosmetic intervention ads must not be directed at under-18s (" + cite(SRC.asaCosmeticTargeting, "ASA") + ").",
        "**Responsible offers:** nothing that rushes a treatment decision.",
        "**Cookies and tracking:** ad pixels need consent before they load (" + cite(SRC.icoCookies, "ICO") + ").",
        "**Platform rules:** Meta's cosmetic procedure policy also applies (" + cite(SRC.metaCosmetic, "Meta") + ").",
      ],
    },
    {
      type: "paragraph",
      text: "Our guide to " + POST("what-to-advertise-aesthetics-clinic-asa", "what aesthetics clinics can advertise") + " covers the rules treatment by treatment.",
    },
    { type: "heading", text: "What should happen after someone enquires?" },
    {
      type: "paragraph",
      text: "The thank-you page is part of the landing page. It should confirm what happens next and when (\"We'll reply within an hour, 9am to 7pm\"), offer WhatsApp for anyone in a hurry, and link to one helpful page such as what to expect at a consultation. It's also the right place to record a conversion, once the visitor has accepted cookies. Then reply fast: the clinic that answers first usually gets the booking.",
    },
    { type: "heading", text: "How do you measure whether a landing page works?" },
    {
      type: "paragraph",
      text: "Track three numbers: the percentage of visitors who enquire or book, the percentage of enquiries that become appointments, and your cost per booking. Set up conversion tracking on the booking or thank-you step, respecting cookie consent. Change one thing at a time, such as the headline or the first photo, and give it enough visits to judge. Our " + POST("facebook-ads-cost-aesthetic-clinic-uk", "Facebook ads cost guide") + " explains how to judge cost per booking.",
    },
    {
      type: "checklist",
      title: "Landing page checklist",
      items: [
        "One treatment per page, matching the ad's wording",
        "Headline, who it's for, price and booking button on the first screen",
        "Practitioner photo, profession and registration",
        "Genuine, consented before-and-after photos",
        "Three or more recent reviews",
        "What happens, step by step, including aftercare",
        "Five or six FAQs, including who it isn't suitable for",
        "Short form or direct booking, plus WhatsApp",
        "Loads fast on mobile and doesn't jump around",
        "No prescription-only medicine named; 18+ targeting",
        "Tracking that respects cookie consent",
      ],
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "We build fast treatment and landing pages as part of " + LINK.websites + ", and run " + LINK.metaAds + " from £350 a month that send each campaign to a matching page. Our " + LINK.treatmentPages + " approach means every treatment already has a page ready for ads. See " + LINK.pricing + ".",
    },
    {
      type: "faq",
      items: [
        { q: "What is a landing page for a clinic?", a: "A page built for one treatment or offer that people arrive on from an ad. It repeats the ad's promise, builds trust and has one clear way to book." },
        { q: "Can I use my treatment page as an ad landing page?", a: "Often yes, if it has the price, booking button and trust signals near the top and loads fast. A dedicated page lets you match the ad wording more closely." },
        { q: "How long should a clinic landing page be?", a: "Long enough to answer the main questions: usually a strong first screen, who treats them, results, what happens, reviews, FAQs and a final booking button." },
        { q: "Should I put prices on my landing page?", a: "Yes for treatments you're allowed to advertise; clear prices reduce time-wasting enquiries. For injectable anti-wrinkle work, show a consultation price without naming the medicine." },
        { q: "Why are my clinic ads getting clicks but no bookings?", a: "Usually the landing page: it doesn't match the ad, is slow on mobile, hides the price or booking button, or lacks reviews and practitioner details." },
        { q: "Do I need cookie consent for ad tracking?", a: "Yes. Under PECR, non-essential cookies such as ad pixels need consent before they're set, so your tracking should respect your cookie banner." },
      ],
    },
    {
      type: "sources",
      items: [SRC.googleAdsLandingPage, SRC.webVitals, SRC.pageSpeed, SRC.asaPomWebsites, SRC.asaCosmeticTargeting, SRC.asaBeforeAfter, SRC.icoCookies, SRC.metaCosmetic],
    },
    { type: "cta", title: "Ads getting clicks but no bookings?", text: "Get a free review of your landing page and ad set-up, or message us on WhatsApp." },
  ],
};
