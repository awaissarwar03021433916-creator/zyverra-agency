import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const aestheticsLicencePost: BlogPost = {
  slug: "do-you-need-a-licence-for-aesthetics-uk",
  title: "Do you need a licence to do aesthetics in the UK?",
  seoTitle: "Do You Need a Licence for Aesthetics in the UK?",
  metaDescription:
    "Do you need a licence to do aesthetics in the UK? The rules today in England, Scotland, Wales and Northern Ireland, what's changing and what to do now.",
  excerpt:
    "The licensing rules for injectables and skin treatments in England, Scotland, Wales and Northern Ireland: what applies today, what's coming, and how to prepare.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "Compliance",
  targetKeyword: "do you need a licence for aesthetics UK",
  image: "/blog/do-you-need-a-licence-for-aesthetics-uk/og",
  imageAlt: "An aesthetic practitioner checking UK licensing rules for her clinic",
  servicePath: "/aesthetic-clinic-website-design",
  body: [
    {
      type: "answer",
      text: "Not yet in most of the UK, but that's changing. As of December 2026, England has no licence for toxin or filler practitioners, though one is planned. Scotland has passed a law with offences from September 2027 at the earliest. Wales licenses tattooing, piercing, acupuncture and electrolysis only. Prescribing rules, age limits and some London borough licences already apply.",
    },
    {
      type: "tldr",
      items: [
        "Toxin is a prescription-only medicine everywhere in the UK, prescribed face to face.",
        "Under-18s can't have toxin or filler for cosmetic reasons in England.",
        "England: licensing for toxin and filler is planned; high-risk procedures will be restricted to certain healthcare professionals.",
        "Scotland: new law passed in 2026; higher-risk procedures will need certain healthcare professionals in a registered setting.",
        "Check your council: some London boroughs license treatment premises.",
      ],
    },
    { type: "heading", text: "What rules apply to aesthetics in the UK right now?" },
    {
      type: "paragraph",
      text: "Even without a practitioner licence, several rules already apply to every aesthetics business. They come from medicines law, professional regulators, age limits, advertising rules, data protection and local councils.",
    },
    {
      type: "list",
      items: [
        "**Prescription-only medicines.** Botulinum toxin must be prescribed by a qualified prescriber. Nurse and midwife prescribers must see people face to face before prescribing non-surgical cosmetic medicines (" + cite(SRC.nmcRemotePrescribing, "NMC") + ").",
        "**Licensed products only.** Selling or supplying unlicensed toxin products is a criminal offence, and the MHRA is prosecuting the trade (" + cite(SRC.mhraIllegalToxin, "MHRA") + ").",
        "**Age limit.** In England it's an offence to give toxin or filler to under-18s for cosmetic purposes, or to book it for them (" + cite(SRC.govUnder18Guidance, "GOV.UK") + ").",
        "**Advertising.** Prescription-only medicines can't be advertised to the public (" + cite(SRC.asaPomWebsites, "CAP") + ").",
        "**Data protection.** Health records are special category data, and most clinics must pay the ICO fee (" + cite(SRC.icoFee, "ICO") + ").",
        "**Your professional regulator.** If you're a nurse, doctor, dentist or pharmacist, your regulator's standards apply to your private work.",
      ],
    },
    { type: "heading", text: "Do you need a licence for aesthetics in England?" },
    {
      type: "paragraph",
      text: "Not yet for toxin and filler, but it's coming. Parliament gave the government the power to create a licensing scheme for non-surgical cosmetic procedures in England, under which both practitioners and premises would need a licence (" + cite(SRC.govLicensing, "DHSC") + "). In August 2025 the government confirmed that toxin, lip filler and facial filler would come under local authority licensing, with standards for safety, training and insurance (" + cite(SRC.govCrackdown2025, "GOV.UK") + ").",
    },
    {
      type: "paragraph",
      text: "Higher-risk procedures are being dealt with first. In October 2026 the government published draft rules (" + cite(SRC.govCosmeticRestrictions2026, "GOV.UK") + "):",
    },
    {
      type: "list",
      items: [
        "Fillers injected anywhere other than the face, including liquid BBLs, would count as cosmetic surgery, so only doctors could do them.",
        "High-risk treatments such as deep chemical peels, vampire facials, dermal micro-coring and some lasers would be restricted to doctors, dentists, and independent prescribing nurses, midwives and pharmacists.",
        "High-risk procedures would be banned for under-18s, with exceptions for the NHS and treating a medical condition (" + cite(SRC.govHighRiskConsultation, "DHSC") + ").",
        "Breaking the rules could mean unlimited fines or fixed penalties of up to £4,000, with the CQC enforcing.",
      ],
    },
    {
      type: "paragraph",
      text: "The consultation is open until 13 January 2027, and the parliamentary process is currently planned for spring 2027. The government says the licensing scheme for toxin and filler clinics will follow separately (" + cite(SRC.govCosmeticRestrictions2026, "GOV.UK") + ").",
    },
    { type: "subheading", text: "Do aesthetics clinics in England need CQC registration?" },
    {
      type: "paragraph",
      text: "Most clinics offering only facial toxin and filler don't currently carry out a CQC regulated activity, but some procedures do, including cosmetic surgery (" + cite(SRC.cqcSurgical, "CQC") + "). Under the October 2026 proposals, the CQC would enforce the new high-risk restrictions. If you plan to offer anything beyond facial injectables and skin treatments, check the CQC scope guidance first.",
    },
    { type: "subheading", text: "Do you need a council licence in London?" },
    {
      type: "paragraph",
      text: "Possibly. London boroughs license \"special treatment\" premises under their own lists, and what's covered differs between boroughs (" + cite(SRC.londonSpecialTreatment, "RBKC") + "). Some exempt premises run by medical professionals. Check your borough's list, or ask its licensing team, before you sign a room agreement.",
    },
    { type: "heading", text: "Do you need a licence for aesthetics in Scotland?" },
    {
      type: "paragraph",
      text: "Scotland has gone furthest. The Non-surgical Procedures and Functions of Medical Reviewers (Scotland) Act 2026 regulates higher-risk procedures such as toxin and fillers (" + cite(SRC.scotlandAct2026, "legislation.gov.uk") + "). They'll need to be performed by, or alongside, certain healthcare professionals in a registered setting, and can't be performed on under-18s (" + cite(SRC.govScotNonSurgical, "Scottish Government") + ").",
    },
    {
      type: "paragraph",
      text: "The offences can't come into force before September 2027, giving businesses time to adapt. Healthcare Improvement Scotland can inspect premises where there are reasonable grounds to believe an offence is being committed (" + cite(SRC.his, "HIS") + ").",
    },
    { type: "heading", text: "Do you need a licence for aesthetics in Wales?" },
    {
      type: "paragraph",
      text: "Wales has a mandatory licensing scheme for four \"special procedures\": acupuncture, body piercing, electrolysis and tattooing, including semi-permanent make-up and microblading (" + cite(SRC.walesSpecialProcedures, "Welsh Government") + "). Practitioners and premises offering these need a licence from their local council. Toxin and filler aren't currently on the list, but if you also offer brows, microblading or electrolysis in Wales, you'll need one.",
    },
    { type: "heading", text: "Do you need a licence for aesthetics in Northern Ireland?" },
    {
      type: "paragraph",
      text: "There's no specific licensing scheme for injectables in Northern Ireland, and councils have called for one (" + cite(SRC.niCouncilCosmetic, "Ards and North Down Council") + "). Prescribing, medicines, advertising, data protection and professional rules still apply. Ask your council's environmental health team if you also offer skin piercing or tattooing.",
    },
    {
      type: "table",
      caption: "Aesthetics licensing across the UK (December 2026)",
      head: ["Nation", "Licence for toxin and filler?", "What's changing", "Under-18s"],
      rows: [
        ["England", "Not yet; some London boroughs license premises", "Licensing planned; high-risk restrictions due in 2027", "Banned for toxin and filler"],
        ["Scotland", "New law passed in 2026", "Offences from September 2027 at the earliest", "Banned under the new Act"],
        ["Wales", "No; licence covers tattooing, piercing, acupuncture and electrolysis", "No toxin and filler scheme announced", "Check current Welsh rules"],
        ["Northern Ireland", "No specific scheme", "Councils have called for regulation", "Check current rules"],
      ],
      note: "Summary only; read the linked sources for the detail and check for updates.",
    },
    { type: "heading", text: "How should you prepare for licensing now?" },
    {
      type: "paragraph",
      text: "The proposals all point the same way: proper training, insurance, safe premises, medical oversight and good records. If you build your business that way now, licensing should be paperwork rather than a crisis.",
    },
    {
      type: "checklist",
      title: "Licensing-ready checklist",
      items: [
        "Keep every training certificate and record your hands-on practice",
        "Hold insurance that names every treatment you offer",
        "Use a clinical room with handwashing, good light and privacy",
        "Use a prescriber who assesses each client face to face",
        "Buy medicines and devices only from UK-licensed suppliers",
        "Keep consultation, consent and treatment records for every client",
        "Have an emergency kit and a written complications protocol",
        "Check ID for anyone who might be under 18",
        "Follow advertising rules on your website and social media",
        "Sign up for updates from DHSC, your regulator and your council",
      ],
    },
    {
      type: "paragraph",
      text: "Your website can show clients and AI assistants that you meet these standards: your registration, training, insurance and how you handle consultations and aftercare. Our " + POST("botox-advertising-rules-clinic-website", "UK advertising rules guide") + " and " + POST("how-to-start-an-aesthetics-business-uk", "step-by-step start-up guide") + " cover the rest.",
    },
    {
      type: "note",
      text: "This is a summary of public information as of 1 December 2026, not legal advice. Regulation is changing quickly; check the latest position with DHSC, the Scottish and Welsh Governments, your council, your regulator and your insurer.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "We build " + LINK.websites + " that present your qualifications, consultations and aftercare clearly, and keep injectable wording within the advertising rules. A custom website costs £300, or £400 with an admin dashboard so you can update details when the rules change. Starting out on your own? See our " + LINK.nurse + " and " + LINK.pricing + ".",
    },
    {
      type: "faq",
      items: [
        { q: "Is aesthetics regulated in the UK?", a: "Partly. Medicines, prescribing, age limits, advertising and data protection rules already apply. Scotland has passed specific legislation, and England is bringing in licensing and restrictions on high-risk procedures." },
        { q: "Do I need a licence to do lip filler in England?", a: "Not currently, but the government has confirmed that lip and facial filler will come under a local authority licensing scheme. Some London boroughs already license treatment premises." },
        { q: "Can a beautician do anti-wrinkle injections in the UK?", a: "The medicine must be prescribed by a qualified prescriber after a face-to-face consultation. In Scotland, higher-risk procedures will need to involve certain healthcare professionals once the new offences start." },
        { q: "When will the aesthetics licensing scheme start in England?", a: "No start date has been announced. Draft rules for high-risk procedures are due before Parliament in spring 2027, and the government says licensing for toxin and filler clinics will follow." },
        { q: "Do I need a licence for microblading in Wales?", a: "Yes. Semi-permanent make-up and microblading are covered by Wales's special procedures licensing scheme, which applies to both practitioners and premises." },
        { q: "Can I treat 16 or 17 year olds?", a: "Not with toxin or filler for cosmetic purposes in England; it's an offence, as is booking the treatment for them. Scotland's new law also covers under-18s." },
      ],
    },
    {
      type: "sources",
      items: [
        SRC.govCosmeticRestrictions2026,
        SRC.govHighRiskConsultation,
        SRC.govCrackdown2025,
        SRC.govLicensing,
        SRC.govUnder18Guidance,
        SRC.under18Act,
        SRC.scotlandAct2026,
        SRC.govScotNonSurgical,
        SRC.his,
        SRC.walesSpecialProcedures,
        SRC.niCouncilCosmetic,
        SRC.londonSpecialTreatment,
        SRC.cqcSurgical,
        SRC.nmcRemotePrescribing,
        SRC.mhraIllegalToxin,
        SRC.asaPomWebsites,
      ],
    },
    { type: "cta", title: "Want your website to show you're compliant?", text: "Get a free review of your clinic website against the UK rules, or message us on WhatsApp." },
  ],
};
