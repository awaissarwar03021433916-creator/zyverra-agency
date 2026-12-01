import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const newPractitionerProblemsPost: BlogPost = {
  slug: "aesthetics-business-problems-new-practitioners",
  title: "8 problems new aesthetics practitioners face (and how to fix them)",
  seoTitle: "8 Problems New Aesthetics Practitioners Face (UK)",
  metaDescription:
    "The real problems of starting an aesthetics business in the UK, from no clients and low confidence to prescribers, pricing and rules, with a fix for each.",
  excerpt:
    "The eight problems almost every new UK aesthetics practitioner hits, from no clients and low confidence to finding a prescriber, pricing, Instagram and the rules, with a fix for each.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "Clinic growth",
  targetKeyword: "problems starting an aesthetics business",
  image: "/blog/aesthetics-business-problems-new-practitioners/og",
  imageAlt: "A new aesthetic practitioner reviewing her quiet appointment diary",
  servicePath: "/aesthetic-clinic-website-design",
  body: [
    {
      type: "answer",
      text: "The most common problems for new aesthetics practitioners are getting the first clients, low confidence, finding a reliable prescriber, pricing too low, competing with cheaper non-medical injectors, Instagram that doesn't turn into bookings, keeping up with changing rules, and managing complications alone. Each has a practical fix, usually a plan, a mentor or a trustworthy website.",
    },
    {
      type: "tldr",
      items: [
        "Every new practitioner hits these problems; they're signs you're building, not failing.",
        "Clients choose trust over price: show your registration, training and approach.",
        "A mentor and a complications plan fix most confidence problems.",
        "Your website and Google profile turn Instagram attention into bookings.",
        "Stay ahead of regulation; it's tightening across the UK.",
      ],
    },
    { type: "heading", text: "1. Why can't I get clients for my new aesthetics business?" },
    {
      type: "paragraph",
      text: "Because people can't find you, or can't yet see why they should trust you. New practitioners often rely only on Instagram, which reaches people who already follow you. Most local clients search Google or Maps, or increasingly ask an AI assistant, so if you're not there with clear treatment information and reviews, you're invisible to them.",
    },
    {
      type: "list",
      items: [
        "**Fix:** launch a website with a page per treatment and a verified Google Business Profile (" + cite(SRC.gbpRanking, "Google") + ").",
        "**Fix:** ask every client, including models, for a Google review with a direct link.",
        "**Fix:** tell your network and make referrals easy; our guide to " + POST("get-more-bookings-aesthetics-clinic", "getting more bookings") + " has more ideas.",
      ],
    },
    {
      type: "paragraph",
      text: "Think about what a nervous first-time client checks before booking: Who are you? Are you qualified? Where is it? What does it cost? What happens if something goes wrong? If your website and Google profile answer those questions clearly, with a real photo of you and genuine reviews, you'll convert far more of the people who do find you. A " + LINK.treatmentPages + " approach, with one page per treatment, also helps you appear for searches like \"lip filler near me\".",
    },
    { type: "heading", text: "2. How do I build confidence as a new aesthetic practitioner?" },
    {
      type: "paragraph",
      text: "Through supervised repetition, not more certificates. Treat a smaller menu well, work alongside an experienced injector, and have a mentor you can call before and after tricky cases. Write down your consultation process and stick to it, so every appointment feels the same. Confidence grows quickly once your process is routine.",
    },
    {
      type: "paragraph",
      text: "Our guide to " + POST("finished-aesthetics-training-what-next", "what to do after your aesthetics training") + " sets out a 90-day plan for exactly this stage.",
    },
    { type: "heading", text: "3. How do I find a reliable prescriber?" },
    {
      type: "paragraph",
      text: "If you're not a prescriber yourself, ask your trainer, mentor or local practitioner groups for introductions, and agree everything in writing: fees, availability, how they assess clients and who handles complications. Since June 2025, nurse and midwife prescribers must see people face to face before prescribing non-surgical cosmetic medicines (" + cite(SRC.nmcRemotePrescribing, "NMC") + "), so remote-only prescribing arrangements are a red flag.",
    },
    {
      type: "paragraph",
      text: "Long term, many nurses, pharmacists and other eligible professionals train as independent prescribers. It removes a dependency and a cost from every appointment, and England's proposed high-risk rules name independent prescribers among those who could perform certain procedures (" + cite(SRC.govHighRiskConsultation, "DHSC") + ").",
    },
    { type: "heading", text: "4. Am I charging too little?" },
    {
      type: "paragraph",
      text: "Probably. New practitioners often price at the bottom of the market to feel justified, then can't cover review appointments, prescriber fees and wasted product. Work out your real cost per appointment, then price against established, medically led clinics nearby rather than the cheapest adverts. Our guide to " + POST("cost-to-start-an-aesthetics-business-uk", "what it costs to start an aesthetics business") + " shows the maths.",
    },
    { type: "heading", text: "5. How do I compete with cheaper non-medical injectors?" },
    {
      type: "paragraph",
      text: "Don't compete on price; compete on safety and trust. Explain your registration, training, consultation process and how you'd handle a complication. The government has warned the public to check qualifications and insurance and avoid suspiciously cheap treatments (" + cite(SRC.govCrackdown2025, "GOV.UK") + "), and the MHRA has warned about unlicensed toxin used in informal settings (" + cite(SRC.mhraIllegalToxin, "MHRA") + "). Clients who care about that are the clients you want.",
    },
    {
      type: "paragraph",
      text: "Make it easy to check: your professional register entry, where you trained, your insurance and a real photo of you in a clinical room. These details also help AI assistants describe you accurately; see " + POST("get-clinic-recommended-by-chatgpt", "how to get recommended by ChatGPT") + ".",
    },
    { type: "heading", text: "6. Why isn't Instagram turning into bookings?" },
    {
      type: "paragraph",
      text: "Usually because there's no clear next step. Likes and follows don't book appointments; a link to a page with your treatments, prices where allowed, and a booking button does. Post education, you at work and results with consent, then end with how to book. Keep injectable wording within the rules: promote a consultation rather than naming a prescription-only medicine (" + cite(SRC.asaPomWebsites, "CAP") + ").",
    },
    {
      type: "paragraph",
      text: "Our guides to an " + POST("instagram-profile-checklist-aesthetic-clinic", "Instagram profile that converts") + " and " + POST("clinic-enquiry-conversion", "turning enquiries into bookings") + " cover the details.",
    },
    { type: "heading", text: "7. How do I keep up with changing regulations?" },
    {
      type: "paragraph",
      text: "Regulation is moving in every UK nation. England has published draft restrictions on high-risk procedures, with Parliament expected to consider them in spring 2027 and licensing for toxin and filler clinics to follow (" + cite(SRC.govCosmeticRestrictions2026, "GOV.UK") + "). Scotland passed its own law in 2026 (" + cite(SRC.govScotNonSurgical, "Scottish Government") + "). Subscribe to updates from DHSC, your regulator and your insurer, and review your set-up every six months.",
    },
    {
      type: "paragraph",
      text: "Our guide to " + POST("do-you-need-a-licence-for-aesthetics-uk", "whether you need a licence for aesthetics in the UK") + " summarises the position in each nation.",
    },
    { type: "heading", text: "8. What if I have a complication and I'm on my own?" },
    {
      type: "paragraph",
      text: "Plan for it before it happens. Agree a written complications protocol with your prescriber, keep an emergency kit they've approved, know who you'll call, and tell your insurer promptly if something goes wrong. Keep clear records of consultations, consent and aftercare. Many practitioners join a complications support group or network, which is worth it for the reassurance alone.",
    },
    {
      type: "list",
      items: [
        "**Before treatment:** a thorough consultation and medical history, and the confidence to say no.",
        "**During treatment:** your emergency kit in the room, not in the car.",
        "**After treatment:** written aftercare, a clear way to contact you, and a review appointment.",
        "**If something happens:** follow your protocol, contact your prescriber and mentor, record everything and tell your insurer.",
      ],
    },
    { type: "heading", text: "What do successful new aesthetics practitioners do differently?" },
    {
      type: "paragraph",
      text: "They treat the business like a clinic, not a side hustle. They start with a short menu they're confident in, price from their real costs, and get their website, Google profile and review routine in place before they need them. They post consistently about their training and approach rather than chasing trends, keep proper records, and keep learning. Most of all, they're patient: a reputation built on safe, natural results grows steadily through referrals and reviews, and it can't be bought with discounts.",
    },
    {
      type: "table",
      caption: "The 8 problems at a glance",
      head: ["Problem", "Root cause", "First fix"],
      rows: [
        ["No clients", "Not findable or not trusted yet", "Website, Google profile and reviews"],
        ["Low confidence", "Too little supervised practice", "Mentor and a short menu"],
        ["No prescriber", "No written arrangement", "Introductions and a signed agreement"],
        ["Prices too low", "Not knowing true costs", "Cost per appointment and break-even"],
        ["Cheaper competitors", "Competing on price", "Show training, registration and safety"],
        ["Instagram not converting", "No clear next step", "Link to treatment pages and booking"],
        ["Changing rules", "No update routine", "Subscribe and review every six months"],
        ["Complications alone", "No plan", "Protocol, kit and a support network"],
      ],
    },
    {
      type: "checklist",
      title: "Problem-proof your first year",
      items: [
        "Mentor and complications protocol in place",
        "Prescriber agreement in writing, with face-to-face assessment",
        "Cost per appointment and break-even worked out",
        "Website with treatment pages, about page and booking link",
        "Verified Google Business Profile and a review request routine",
        "Instagram bio linking to your booking page",
        "Updates from DHSC, your regulator and your insurer",
        "Records of consultations, consent and aftercare for every client",
      ],
    },
    {
      type: "note",
      text: "This is general guidance, not clinical, legal or business advice. Follow your prescriber's and insurer's requirements and check the rules where you practise.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "Problems 1, 5 and 6 are mostly about being findable and trusted online, which is what we do. We build " + LINK.websites + " for £300, or £400 with an admin dashboard, live in 7–10 working days, and help with " + LINK.seo + " and your " + LINK.gbp + ". See " + LINK.pricing + ".",
    },
    {
      type: "faq",
      items: [
        { q: "What's the hardest part of starting an aesthetics business?", a: "For most people it's getting the first steady clients while still building confidence. A mentor, a short treatment menu and a clear online presence make both easier." },
        { q: "Why do new aesthetics businesses fail?", a: "Common reasons are pricing below true costs, relying only on Instagram, offering too many treatments too soon, and not building trust through visible qualifications and reviews." },
        { q: "How long does it take to get regular clients?", a: "It varies, but many practitioners find word of mouth starts working within a few months, while Google visibility builds over three to six months, which is why it's worth launching your website early." },
        { q: "Should I offer discounts to get clients?", a: "Short, honest introductory prices for models are fine. Avoid constant discounting, and don't offer promotions that encourage people to have prescription-only treatments." },
        { q: "Do I need a website if I'm busy on Instagram?", a: "Yes. A website makes you findable on Google and in AI answers, shows your credentials and prices in one place, and stops you depending on one app's algorithm." },
        { q: "How do I deal with a complication as a new practitioner?", a: "Follow the protocol agreed with your prescriber, use your approved emergency kit, contact your mentor or support network, record everything, and tell your insurer promptly." },
      ],
    },
    {
      type: "sources",
      items: [
        SRC.gbpRanking,
        SRC.nmcRemotePrescribing,
        SRC.govHighRiskConsultation,
        SRC.govCrackdown2025,
        SRC.mhraIllegalToxin,
        SRC.asaPomWebsites,
        SRC.govCosmeticRestrictions2026,
        SRC.govScotNonSurgical,
      ],
    },
    { type: "cta", title: "Stuck on one of these?", text: "Get a free review of your website and online presence, or message us on WhatsApp." },
  ],
};
