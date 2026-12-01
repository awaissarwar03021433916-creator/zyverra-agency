import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const finishedTrainingPost: BlogPost = {
  slug: "finished-aesthetics-training-what-next",
  title: "Just finished your aesthetics training? What to do next",
  seoTitle: "Finished Aesthetics Training? What to Do Next (UK)",
  metaDescription:
    "Finished your aesthetics course and don't know where to start? Your first 90 days in the UK: confidence, a prescriber, insurance, models and first clients.",
  excerpt:
    "A 90-day plan for newly qualified UK aesthetic practitioners: build confidence safely, sort your prescriber and insurance, treat your first models and turn them into paying clients.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "Clinic growth",
  targetKeyword: "finished aesthetics training what next",
  image: "/blog/finished-aesthetics-training-what-next/og",
  imageAlt: "A newly qualified aesthetic practitioner holding her training certificate",
  servicePath: "/website-for-aesthetic-nurses",
  body: [
    {
      type: "answer",
      text: "After your aesthetics training, don't rush to advertise. First get supervised practice and a mentor, then arrange a face-to-face prescriber, insurance and a safe room. Treat a small group of models to build skill and photos, set fair prices, and launch a simple website, Google profile and Instagram. A realistic plan takes about 90 days.",
    },
    {
      type: "tldr",
      items: [
        "Feeling nervous after a course is normal; supervised practice and a mentor fix it faster than more courses.",
        "Line up your prescriber, insurance and room before you book anyone.",
        "Treat models properly: full consultation, consent, photos and a review.",
        "Turn models into reviews and referrals, then move to full prices.",
        "Set up your website and Google profile while you practise, not after.",
      ],
    },
    { type: "heading", text: "Is it normal to feel unready after an aesthetics course?" },
    {
      type: "paragraph",
      text: "Yes. Most courses give you the theory and a limited number of supervised treatments, so it's normal to feel confident in the classroom and nervous alone with your first client. The answer isn't to keep buying more certificates; it's more supervised hands-on practice, a mentor you can call, and a careful start with a short treatment menu.",
    },
    {
      type: "paragraph",
      text: "Being cautious is a strength in aesthetics. Knowing when not to treat, and when to refer, protects your clients and your reputation. If you're a nurse, the NMC Code expects you to work within your competence (" + cite(SRC.nmcCode, "NMC") + "), and the RCN's aesthetic practice advice is a good starting point (" + cite(SRC.rcnAesthetic, "RCN") + ").",
    },
    { type: "heading", text: "What should I do in the first 30 days after training?" },
    {
      type: "paragraph",
      text: "Use the first month to make treating safe and legal, before you think about marketing.",
    },
    {
      type: "ordered",
      items: [
        "**Find a mentor.** An experienced practitioner who will review your plans, answer questions and help if a complication happens.",
        "**Book supervised sessions.** Shadow or work alongside an experienced injector, or join an established clinic one day a week.",
        "**Arrange your prescriber.** For prescription-only treatments the prescriber must assess each client face to face (" + cite(SRC.nmcRemotePrescribing, "NMC") + ").",
        "**Get insured.** Make sure your policy names every treatment you'll offer and covers model and paid work.",
        "**Choose a room.** A clinical, private room you can rent by the day, with handwashing and good lighting.",
        "**Build your paperwork.** Consultation, medical history, consent, photo consent and aftercare forms, plus a complications protocol.",
      ],
    },
    { type: "heading", text: "Which treatments should I offer first?" },
    {
      type: "paragraph",
      text: "Offer two to four treatments you trained thoroughly in, feel confident doing, and that your prescriber and insurer cover. Choose ones people in your area actually ask for, and that you can review and correct if needed. A short menu means less stock, less waste and more practice on each treatment, so your results improve faster.",
    },
    {
      type: "list",
      items: [
        "**Start where you're strongest,** not where the most money is.",
        "**Add one treatment at a time,** only after further training and supervised practice.",
        "**Skip high-risk procedures.** England plans to restrict them to doctors, dentists and independent prescribers (" + cite(SRC.govCosmeticRestrictions2026, "GOV.UK") + ").",
        "**Give each treatment its own page** on your website; see " + LINK.treatmentPages + ".",
      ],
    },
    { type: "heading", text: "Should I join a clinic or go self-employed straight away?" },
    {
      type: "paragraph",
      text: "If you can, do both for a while. Working a day or two a week in an established clinic gives you supervision, a steady income and experience of how a good clinic runs, while you build your own client base on other days. Check your contract for any non-compete or client-poaching terms, and be clear with clients about which business they're booking with.",
    },
    {
      type: "paragraph",
      text: "Going fully self-employed straight away suits people with a strong local network and an experienced mentor. Either way, register with HMRC once you start earning for yourself (" + cite(SRC.govSelfAssessment, "GOV.UK") + "), and set up your own " + LINK.gbp + " so clients can find you.",
    },
    { type: "heading", text: "How do I find models after aesthetics training?" },
    {
      type: "paragraph",
      text: "Start with friends, family and former colleagues, then their friends. Ask on your personal social media for a small number of models for a specific treatment, explain that it's a reduced-price treatment while you build your portfolio, and give a clear date range. Everyone still gets a full consultation and can be turned down if they're not suitable.",
    },
    {
      type: "list",
      items: [
        "**Treat models exactly like paying clients:** consultation, medical history, cooling-off where appropriate, consent and a review appointment.",
        "**Charge a reduced price, not nothing.** It covers product costs and attracts people who'll attend and take aftercare seriously.",
        "**Only treat adults.** Giving toxin or filler to under-18s for cosmetic reasons is an offence in England (" + cite(SRC.under18Act, "legislation.gov.uk") + ").",
        "**Take consented photos** in the same light and angle each time; our guide to " + POST("before-and-after-photos-consent-asa", "before-and-after photo rules") + " explains how to use them.",
      ],
    },
    { type: "heading", text: "When should I start charging full prices?" },
    {
      type: "paragraph",
      text: "Move to full prices once you've treated enough models of each treatment to be consistent, you've handled a review appointment and a minor issue confidently, and your mentor agrees. For many people that's after a few weeks of regular sessions. Announce it with a date, so models know when the reduced rate ends, and offer them first booking at the new price.",
    },
    {
      type: "table",
      caption: "Your first 90 days",
      head: ["Days", "Focus", "Done when"],
      rows: [
        ["1–30", "Mentor, prescriber, insurance, room, paperwork", "You can legally and safely treat your first model"],
        ["31–60", "Models, photos, reviews, website and Google profile", "Consistent results and a portfolio you're proud of"],
        ["61–90", "Full prices, Instagram routine, referrals", "Paying clients booking without you chasing"],
      ],
    },
    { type: "heading", text: "What do I need online before my first paying client?" },
    {
      type: "paragraph",
      text: "You need a simple website, a verified Google Business Profile and an Instagram business account, all with the same name, address and phone number. The website should have a page for each treatment, an about page with your registration and training, a privacy notice and a booking link. Set it up while you're treating models, so it's ready when you go full price.",
    },
    {
      type: "paragraph",
      text: "Clients and AI assistants both check that you're real and qualified. A clear about page, consistent details everywhere and genuine reviews help you appear when someone asks Google or ChatGPT for a trusted practitioner nearby. See our guides to " + POST("aesthetic-nurse-website-starting-out", "a first website for an aesthetic nurse") + " and " + POST("google-ai-overviews-aesthetic-clinics", "Google's AI Overviews") + ".",
    },
    { type: "heading", text: "What mistakes do new aesthetic practitioners make?" },
    {
      type: "list",
      items: [
        "**Offering too many treatments too soon.** Do a few things very well first.",
        "**Buying products from unverified sellers.** The MHRA has warned that unlicensed toxin products have left people seriously ill (" + cite(SRC.mhraIllegalToxin, "MHRA") + ").",
        "**Pricing far below the market.** It's hard to raise prices later, and it attracts bargain hunters.",
        "**Naming prescription-only medicines in posts.** Advertising them to the public isn't allowed (" + cite(SRC.asaPomWebsites, "CAP") + "); promote a consultation instead.",
        "**Waiting to go online.** Search visibility takes months to build, so start early.",
      ],
    },
    {
      type: "paragraph",
      text: "Our guide to " + POST("aesthetics-business-problems-new-practitioners", "the problems new aesthetics practitioners face") + " covers these in more depth, and " + POST("how-to-start-an-aesthetics-business-uk", "how to start an aesthetics business in the UK") + " sets out the full launch steps.",
    },
    {
      type: "checklist",
      title: "Ready for your first paying client?",
      items: [
        "Mentor in place and complications protocol agreed",
        "Prescriber assesses every prescription-only client face to face",
        "Insurance names every treatment you offer",
        "Room booked with privacy, handwashing and good light",
        "Forms ready: consultation, consent, photo consent, aftercare",
        "Supplies from UK-licensed sources, sharps and clinical waste sorted",
        "Prices, deposits and cancellation policy decided",
        "Website, Google Business Profile and Instagram live",
        "At least a few genuine reviews from models",
      ],
    },
    {
      type: "note",
      text: "This is general guidance, not clinical, legal or regulatory advice. Follow your training provider's, prescriber's and insurer's requirements, and check the rules where you practise.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "We build " + LINK.nurse + " and small clinics for £300, or £400 with an admin dashboard so you can add treatments, prices and photos yourself as your menu grows. Sites go live in 7–10 working days with free hosting. See " + LINK.pricing + " or our " + LINK.work + ".",
    },
    {
      type: "faq",
      items: [
        { q: "What should I do straight after my aesthetics course?", a: "Find a mentor, book supervised practice, and arrange your prescriber, insurance and a room before treating anyone. Then treat a small group of models carefully before charging full prices." },
        { q: "How many models should I treat before charging full price?", a: "There's no fixed number. Move to full prices when your results are consistent, you've managed reviews and minor issues confidently, and your mentor agrees." },
        { q: "Can I practise on friends and family?", a: "Yes, if they're adults, suitable for the treatment and treated exactly like clients: consultation, consent, records and a review. Your insurance must cover the work." },
        { q: "Do I need a mentor as a new aesthetic practitioner?", a: "It's strongly recommended. A mentor helps you plan treatments, decide when not to treat, and handle complications, which builds confidence much faster." },
        { q: "Should I work for a clinic before starting my own business?", a: "Working one or two days a week in an established clinic is a good way to build experience and confidence while you set up your own business." },
        { q: "When should I build my website?", a: "While you're treating models. That way it's live, indexed by Google and showing real reviews by the time you start charging full prices." },
      ],
    },
    {
      type: "sources",
      items: [SRC.nmcCode, SRC.rcnAesthetic, SRC.nmcRemotePrescribing, SRC.under18Act, SRC.mhraIllegalToxin, SRC.asaPomWebsites, SRC.govCosmeticRestrictions2026, SRC.govSelfAssessment],
    },
    { type: "cta", title: "Just qualified?", text: "Get a free review of your launch plan and online set-up, or message us on WhatsApp." },
  ],
};
