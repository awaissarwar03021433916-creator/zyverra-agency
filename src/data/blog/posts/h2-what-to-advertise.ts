import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const whatToAdvertisePost: BlogPost = {
  slug: "what-to-advertise-aesthetics-clinic-asa",
  title: "What can a UK aesthetics clinic advertise? A treatment-by-treatment guide",
  seoTitle: "What Can a UK Aesthetics Clinic Advertise? ASA Guide",
  metaDescription:
    "What UK aesthetics clinics can and can't advertise, treatment by treatment: injectables, fillers, skin, offers, prices, photos, influencers and under-18s.",
  excerpt:
    "A treatment-by-treatment guide to what UK aesthetics clinics can advertise under the CAP Code: prescription-only medicines, fillers, skin treatments, offers, photos, influencers and under-18s.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "Compliance",
  targetKeyword: "what aesthetics clinics can advertise",
  image: "/blog/what-to-advertise-aesthetics-clinic-asa/og",
  imageAlt: "A clinic owner checking an advert against UK advertising rules",
  servicePath: "/meta-ads-for-aesthetic-clinics",
  body: [
    {
      type: "answer",
      text: "UK aesthetics clinics can advertise most treatments, including fillers, skin treatments and consultations, as long as claims are honest, evidenced and responsible. You can't advertise prescription-only medicines to the public, target ads at under-18s, use misleading before-and-after photos, or pressure people with irresponsible offers. Promote injectable anti-wrinkle work as a consultation instead.",
    },
    {
      type: "tldr",
      items: [
        "Prescription-only medicines can't be advertised to the public; promote a consultation.",
        "Most other treatments can be advertised, with evidence for any claims.",
        "Cosmetic intervention ads must not be directed at under-18s.",
        "Offers must not rush people into treatment decisions.",
        "The same rules apply to your website, Instagram, influencers and paid ads.",
      ],
    },
    { type: "heading", text: "Which rules apply to aesthetics clinic advertising in the UK?" },
    {
      type: "paragraph",
      text: "The main rulebook is the CAP Code, enforced by the Advertising Standards Authority (" + cite(SRC.capCode, "ASA") + "). It covers your website, social media posts, paid ads, emails and influencer content, not just traditional adverts. On top of that, medicines law bans advertising prescription-only medicines to the public (" + cite(SRC.mhra, "MHRA") + "), and Meta and Google have their own ad policies.",
    },
    {
      type: "paragraph",
      text: "Our guide to " + POST("botox-advertising-rules-clinic-website", "the rules on prescription-only medicines") + " covers that one area in detail. This guide covers everything else.",
    },
    { type: "heading", text: "Which treatments can a UK aesthetics clinic advertise?" },
    {
      type: "table",
      caption: "What you can advertise, by treatment",
      head: ["Treatment", "Can you advertise it?", "How to do it safely"],
      rows: [
        ["Anti-wrinkle injections (toxin)", "Not the medicine", "Promote a consultation for lines and wrinkles; don't name or price the medicine"],
        ["Prescription skincare and hair-loss medicines", "Not the medicine", "Promote the consultation or the concern"],
        ["Dermal fillers", "Yes, responsibly", "Accurate claims, realistic photos, no trivialising"],
        ["Skin boosters and polynucleotides", "Usually, check the product", "Many are devices, not medicines; confirm with your supplier"],
        ["Chemical peels, microneedling", "Yes", "Evidence for claims; explain downtime honestly"],
        ["Laser and energy-based treatments", "Yes", "Avoid absolute claims like \"permanent\" unless proven"],
        ["Facials and skincare products", "Yes", "Cosmetic product claims still need evidence"],
      ],
      note: "Summary only. Check each claim and product against the CAP Code and the manufacturer's information.",
    },
    {
      type: "paragraph",
      text: "Products called skin boosters vary. Many are regulated as medical devices, but if a product is a prescription-only medicine, the same ban applies as for toxin. Ask your supplier how each product is classified before you put it in an advert.",
    },
    { type: "heading", text: "Can you advertise to under-18s?" },
    {
      type: "paragraph",
      text: "No. Since 25 May 2022, ads for cosmetic interventions must not be directed at people under 18 (" + cite(SRC.asaCosmeticTargeting, "ASA") + "). That covers surgical and non-surgical treatments. In practice, don't place ads in media aimed at young people or where a large share of the audience is under 18, set age targeting to 18+ on Meta and Google, and avoid content styles that particularly appeal to teenagers (" + cite(SRC.asaCosmeticResource, "ASA") + ").",
    },
    {
      type: "paragraph",
      text: "Take extra care on platforms with many younger users, such as TikTok. The CAP Code applies there in exactly the same way, so check the platform's age-targeting options, keep paid campaigns to adults, and avoid trends, sounds and styles that are mainly popular with teenagers.",
    },
    {
      type: "paragraph",
      text: "This also applies to organic posts if you can control who sees them. In England, giving toxin or filler to under-18s for cosmetic reasons is illegal too (" + cite(SRC.govUnder18Guidance, "GOV.UK") + ").",
    },
    { type: "heading", text: "Can you run offers and discounts on aesthetic treatments?" },
    {
      type: "paragraph",
      text: "Yes, for treatments you're allowed to advertise, but they must be responsible. CAP's guidance on cosmetic interventions warns against marketing that trivialises treatment or encourages people to decide without proper thought (" + cite(SRC.asaCosmeticSR, "CAP") + "). Prize draws, competitions, \"bring a friend\" deals and very short deadlines on injectables are risky because they can rush a medical decision.",
    },
    {
      type: "list",
      items: [
        "**Safer:** a clear price list, a fixed \"from\" price, a seasonal skin course price with a reasonable end date.",
        "**Riskier:** \"today only\", treatments as prizes, group bookings for injectables, money-off vouchers for anti-wrinkle work.",
        "**Never:** any offer that names or prices a prescription-only medicine.",
      ],
    },
    { type: "heading", text: "What are the rules for before-and-after photos in ads?" },
    {
      type: "paragraph",
      text: "They must be genuine, of your own clients, taken in the same light and angle, and not edited in ways that exaggerate the result (" + cite(SRC.asaBeforeAfter, "CAP") + "). You need the client's written consent to use them, and they must not show prescription-only medicine treatments in a way that promotes the medicine. Our guide to " + POST("before-and-after-photos-consent-asa", "before-and-after photo rules") + " explains consent wording.",
    },
    { type: "heading", text: "Can you make claims about results?" },
    {
      type: "paragraph",
      text: "Only claims you can prove. \"Reduces the appearance of fine lines\" with evidence is fine; \"look 10 years younger\", \"pain-free\" or \"permanent\" usually isn't, unless you hold robust evidence. Avoid ads that imply people should be unhappy with their appearance or that link treatment to confidence or success; CAP's body image guidance is strict on this (" + cite(SRC.asaBodyImage, "CAP") + ").",
    },
    { type: "heading", text: "Can influencers promote your clinic?" },
    {
      type: "paragraph",
      text: "Yes, but if you give them a free or discounted treatment, money or anything else in return, their posts are ads and must be clearly labelled, for example with \"#ad\" at the start. The same CAP rules apply to their content as to yours, so they can't promote prescription-only medicines either. Hiding an incentive behind a review is now a banned practice under UK consumer law (" + cite(SRC.cmaReviewsCollection, "GOV.UK") + ").",
    },
    { type: "heading", text: "Can you show prices in aesthetics adverts?" },
    {
      type: "paragraph",
      text: "Yes, for treatments you're allowed to advertise, and clear prices usually help. Make them accurate and complete: if a \"from\" price only applies to the smallest area or a single session, say so, and include anything the client must pay, such as a consultation fee. Don't show a price that no one can realistically get. For injectable anti-wrinkle work, you can show a consultation fee, but not a price for the medicine itself.",
    },
    {
      type: "list",
      items: [
        "**Clear:** \"Lip filler from £180 (0.5ml), including consultation and review.\"",
        "**Unclear:** \"Lips from £99\", when that price needs a course or excludes the consultation.",
        "**Not allowed:** any price that names or implies a prescription-only medicine.",
      ],
    },
    { type: "heading", text: "What happens if the ASA upholds a complaint against your clinic?" },
    {
      type: "paragraph",
      text: "Anyone can complain to the ASA, including competitors and members of the public. If it upholds a complaint, it publishes a ruling naming your business, and you must remove or change the ad. Clinics that keep breaking the rules can face further action, such as being listed publicly as a non-compliant advertiser, having paid search ads removed, or referral to other regulators. The published ruling can also appear when people search your clinic's name, which is often the bigger cost.",
    },
    {
      type: "paragraph",
      text: "The simplest protection is to check every ad, post and treatment page against the checklist below before it goes live, and to keep evidence for any claim you make (" + cite(SRC.capCode, "CAP Code") + ").",
    },
    { type: "heading", text: "What about Meta and Google ad policies?" },
    {
      type: "paragraph",
      text: "Both platforms add their own rules. Meta restricts cosmetic procedure ads to people aged 18 and over and limits certain imagery (" + cite(SRC.metaCosmetic, "Meta") + "). Google restricts healthcare and medicines ads and may need certification for some (" + cite(SRC.googleAdsHealthcare, "Google") + "). An ad can be legal under the CAP Code and still be rejected by the platform, so check both. Our " + POST("facebook-ads-aesthetic-clinics-uk-playbook", "compliant Facebook ads playbook") + " covers Meta in detail.",
    },
    {
      type: "checklist",
      title: "Before you publish any ad or post",
      items: [
        "No prescription-only medicine named, pictured or priced",
        "Age targeting set to 18+ and no youth-focused placements",
        "Every claim backed by evidence you could show the ASA",
        "Before-and-after photos genuine, consented and unedited",
        "Offers don't rush or trivialise a treatment decision",
        "No body-shaming or promises of confidence and success",
        "Influencer posts labelled as ads",
        "Platform policy checked as well as the CAP Code",
      ],
    },
    {
      type: "note",
      text: "This is general guidance, not legal advice. The CAP Code and platform policies change; check the current versions or ask the CAP Copy Advice team for a view on a specific ad.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "We write treatment pages, posts and " + LINK.metaAds + " with these rules built in, so you can promote consultations and treatments confidently. See our " + LINK.social + " or " + LINK.pricing + ".",
    },
    {
      type: "faq",
      items: [
        { q: "Can I advertise lip filler in the UK?", a: "Yes, dermal fillers aren't prescription-only medicines, so you can advertise them responsibly: honest claims, genuine photos, 18+ targeting and no offers that rush the decision." },
        { q: "Can I put the price of anti-wrinkle injections on my website?", a: "You can show a consultation price, but you shouldn't name or price the prescription-only medicine itself. Many clinics list the consultation and explain that treatment is discussed and priced in person." },
        { q: "Can I run a Black Friday offer on aesthetic treatments?", a: "For treatments you're allowed to advertise, a reasonable offer can be fine. Avoid very short deadlines and offers on injectables that could rush a medical decision." },
        { q: "Can I target Instagram ads at 16 and 17 year olds?", a: "No. Ads for cosmetic interventions must not be directed at under-18s, and Meta restricts these ads to adults." },
        { q: "Do influencer posts about my clinic need #ad?", a: "Yes, if you gave anything in return, such as a free treatment or payment. The label must be clear and upfront." },
        { q: "Who enforces aesthetics advertising rules?", a: "The ASA enforces the CAP Code. The MHRA enforces the ban on advertising prescription-only medicines, and the CMA enforces consumer law on reviews and endorsements." },
      ],
    },
    {
      type: "sources",
      items: [SRC.capCode, SRC.mhra, SRC.asaPomWebsites, SRC.asaCosmeticTargeting, SRC.asaCosmeticResource, SRC.asaCosmeticSR, SRC.asaBeforeAfter, SRC.asaBodyImage, SRC.cmaReviewsCollection, SRC.metaCosmetic, SRC.googleAdsHealthcare, SRC.govUnder18Guidance],
    },
    { type: "cta", title: "Not sure if your ads are compliant?", text: "Get a free review of your website and ad wording against the UK rules, or message us on WhatsApp." },
  ],
};
