import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const costToStartPost: BlogPost = {
  slug: "cost-to-start-an-aesthetics-business-uk",
  title: "How much does it cost to start an aesthetics business in the UK?",
  seoTitle: "Cost to Start an Aesthetics Business in the UK",
  metaDescription:
    "What it costs to start an aesthetics business in the UK: an example first-year budget, forgotten costs, break-even maths, funding and how to start lean.",
  excerpt:
    "An example first-year budget for a UK aesthetics business, the costs new practitioners forget, how to work out break-even, and how to start lean by renting a room.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "Clinic growth",
  targetKeyword: "cost to start an aesthetics business UK",
  image: "/blog/cost-to-start-an-aesthetics-business-uk/og",
  imageAlt: "An aesthetic practitioner working out her start-up budget with a calculator",
  servicePath: "/website-for-aesthetic-nurses",
  body: [
    {
      type: "answer",
      text: "Renting a room by the day, a solo practitioner can often open for a few thousand pounds on top of training: insurance, first stock, an emergency kit, waste collection, room hire, booking software and a website. Your own premises costs far more. The biggest variables are location, your treatment menu and prescriber fees.",
    },
    {
      type: "tldr",
      items: [
        "Renting a room by the day is the cheapest way to start; your own premises comes later.",
        "Budget for the costs people forget: prescriber fees, waste collection, review appointments, card fees and tax.",
        "Work out your cost per appointment before you set prices.",
        "Know your break-even number of appointments a month.",
        "Plan for VAT once turnover approaches £90,000.",
      ],
    },
    { type: "heading", text: "What are the start-up costs of an aesthetics business?" },
    {
      type: "paragraph",
      text: "Training is usually your biggest cost, and you've probably paid it already. After that, most start-up costs fall into five groups: insurance and compliance, clinical supplies, premises, business set-up, and getting found online. The table below is an example lean budget for a solo practitioner renting a room by the day. It isn't a market average; prices vary a lot by area and supplier, so replace every line with your own quotes.",
    },
    {
      type: "table",
      caption: "Example lean start-up budget (solo practitioner, room rental)",
      head: ["Cost", "Example figure", "How to keep it down"],
      rows: [
        ["Medical malpractice and public liability insurance", "£300–£800 a year", "Insure only the treatments you'll offer at first"],
        ["First stock and consumables", "£500–£1,500", "Start with a short menu; buy from UK-licensed suppliers only"],
        ["Emergency kit", "£100–£300", "Agree the contents with your prescriber"],
        ["Sharps bins and clinical waste collection", "£100–£300 a year", "Some rented rooms include it; ask"],
        ["Room hire", "£80–£200 a day", "Book half days at first; central London costs more"],
        ["Prescriber fees", "Agreed per client or per session", "Get it in writing before launch"],
        ["Booking software", "£0–£50 a month", "Start on a free or low tier"],
        ["Website", "£300, or £400 with an admin dashboard", "Our prices; hosting is free"],
        ["Domain name", "About £10–£20 a year", "Buy it in your own name"],
        ["Photos of you and your room", "£0–£300", "Natural light and a modern phone work at first"],
      ],
      note: "Example figures for planning only, not averages. Get quotes before you commit.",
    },
    {
      type: "paragraph",
      text: "On those example figures, a lean launch comes to a few thousand pounds before training. If you lease and fit out your own premises, add a deposit, rent, fit-out, utilities and business rates, and the total can be many times higher.",
    },
    { type: "heading", text: "What costs do new aesthetic practitioners forget?" },
    {
      type: "list",
      items: [
        "**Review appointments.** Most injectables include a review, which takes room time but earns nothing extra.",
        "**Complication costs.** Product to correct a problem, extra appointments and your time.",
        "**Clinical waste.** Businesses have a duty of care for the waste they produce, including sharps (" + cite(SRC.govWaste, "GOV.UK") + "), so budget for a licensed collection.",
        "**Card and booking fees.** A small percentage of every payment adds up.",
        "**Wasted product.** Opened product you can't use, and no-shows; take deposits.",
        "**Tax.** Set aside money for Income Tax and National Insurance from your first sale.",
        "**VAT.** Once your taxable turnover passes £90,000 you must register (" + cite(SRC.govVatThresholds, "GOV.UK") + "). HMRC generally treats purely cosmetic services as standard-rated (" + cite(SRC.hmrcVatHealth, "HMRC") + "), so you can't assume they're exempt healthcare.",
        "**The ICO fee.** Most businesses that keep client records must pay it (" + cite(SRC.icoFee, "ICO") + ").",
        "**Ongoing training.** New treatments, updates and complications courses.",
        "**Licensing.** England plans licences for practitioners and premises (" + cite(SRC.govCrackdown2025, "GOV.UK") + "); fees aren't known yet, so keep a buffer.",
      ],
    },
    { type: "heading", text: "How do you work out the cost of one appointment?" },
    {
      type: "paragraph",
      text: "Add up everything one appointment uses: product, consumables, the room time (including the review), your share of insurance and software, any prescriber fee, and card fees. That's your cost per appointment. Your price must cover it, pay you for your time, and leave profit for tax, training and growth.",
    },
    {
      type: "paragraph",
      text: "Here is a worked example with made-up numbers, to show the maths rather than suggest a price:",
    },
    {
      type: "table",
      caption: "Worked example: cost and profit per appointment (illustrative numbers)",
      head: ["Line", "Amount"],
      rows: [
        ["Price charged", "£200"],
        ["Product and consumables", "−£60"],
        ["Room time for treatment and review (share of a £120 day)", "−£30"],
        ["Prescriber fee", "−£15"],
        ["Card and booking fees", "−£5"],
        ["Share of insurance, software and website", "−£10"],
        ["Left before tax, for your time and profit", "£80"],
      ],
      note: "Illustrative only. Use your own prices and costs.",
    },
    { type: "heading", text: "How many clients do you need to break even?" },
    {
      type: "paragraph",
      text: "Divide your fixed monthly costs by what's left from each appointment. If your fixed costs are £600 a month (insurance, software, website, waste collection and a minimum room booking) and each appointment leaves £80, you need eight appointments a month to break even. Everything after that pays you. Knowing this number makes marketing decisions much easier.",
    },
    { type: "heading", text: "How can you start an aesthetics business on a small budget?" },
    {
      type: "ordered",
      items: [
        "**Rent, don't lease.** Hire a room by the day or half day until you're consistently fully booked.",
        "**Offer a short menu.** Fewer products in stock and less waste.",
        "**Buy carefully.** Small quantities from UK-licensed suppliers; never cheap unlicensed products, which the MHRA is prosecuting (" + cite(SRC.mhraIllegalToxin, "MHRA") + ").",
        "**Take deposits.** They cut no-shows and wasted room time.",
        "**Spend on what clients see.** A clear website, good photos and fast replies beat an expensive logo.",
        "**Use free channels first.** A Google Business Profile, Instagram and reviews cost nothing but time.",
        "**Delay paid ads.** Wait until your website and reviews are in place; our " + POST("facebook-ads-cost-aesthetic-clinic-uk", "Facebook ads cost guide") + " explains budgets.",
      ],
    },
    { type: "heading", text: "How much does it cost to open your own aesthetics clinic premises?" },
    {
      type: "paragraph",
      text: "Much more than renting a room, and most of it is committed before your first client. As well as everything in the lean budget, you'll pay a deposit and rent under a lease, legal fees, fit-out (flooring, lighting, handwashing, storage and a treatment couch), furniture, signage, utilities, business rates and contents insurance. You also need to check the premises can be used for your treatments, including any council licence.",
    },
    {
      type: "list",
      items: [
        "**Lease length:** a long lease is a long commitment; ask for a break clause.",
        "**Fit-out:** clinical rooms need wipe-clean surfaces, a handwash basin and good lighting.",
        "**Running costs:** rent, rates, utilities, cleaning, internet and phone are due whether you're busy or not.",
        "**Licences:** some London boroughs license treatment premises (" + cite(SRC.londonSpecialTreatment, "RBKC") + "), and England's planned licensing will cover premises as well as practitioners.",
      ],
    },
    {
      type: "paragraph",
      text: "A sensible rule is to move into your own premises only when you're consistently filling your rented days and turning clients away. By then, your break-even maths is based on real bookings rather than hope.",
    },
    { type: "heading", text: "Can you get funding to start an aesthetics business?" },
    {
      type: "paragraph",
      text: "Many practitioners fund a lean launch from savings, which keeps them free of debt while they learn. If you need to borrow, the government-backed Start Up Loan offers £500 to £25,000 as an unsecured personal loan, subject to a credit check, with free help on your business plan and up to 12 months of mentoring (" + cite(SRC.govStartUpLoan, "GOV.UK") + "). Banks, asset finance for equipment, and some suppliers' payment terms are other options.",
    },
    {
      type: "paragraph",
      text: "Borrow only for things that earn money, such as stock and room time, not for an expensive fit-out before you've proven demand. Whatever you borrow, include the repayments in your fixed monthly costs when you work out break-even.",
    },
    { type: "heading", text: "How much should you spend on a website and marketing at the start?" },
    {
      type: "paragraph",
      text: "Keep it small but professional. A focused website with a page per treatment, your registration and a booking link is enough to launch; our " + POST("aesthetic-clinic-website-cost-uk", "clinic website cost guide") + " compares the options. Spend your time on a " + LINK.gbp + " and regular Instagram posts, and ask every client for a review. Paid ads can wait until you know your cost per appointment and break-even point.",
    },
    {
      type: "checklist",
      title: "Before you spend a penny",
      items: [
        "Quotes for insurance covering every treatment you'll offer",
        "A written prescriber arrangement with agreed fees",
        "Room hire quotes from two or three local clinics or salons",
        "Supplier accounts with UK-licensed suppliers",
        "Clinical waste collection arranged",
        "Your cost per appointment worked out",
        "Your break-even appointments per month",
        "A tax savings pot from your first sale",
        "A buffer for complications, training and licensing fees",
      ],
    },
    {
      type: "note",
      text: "All figures are examples for planning, not quotes or averages. This isn't financial or tax advice; speak to an accountant about your situation.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "We keep the website part of your budget simple: £300 for a custom website, or £400 with an admin dashboard so you can change prices and treatments yourself instead of paying for updates. Hosting is free, sites go live in 7–10 working days, and you can pay 50/50 or 30/40/30 over 45 days. See " + LINK.pricing + " and our " + LINK.nurse + ".",
    },
    {
      type: "faq",
      items: [
        { q: "How much does it cost to start an aesthetics business in the UK?", a: "Renting a room by the day, many solo practitioners can open for a few thousand pounds on top of training. Leasing and fitting out your own premises costs many times more. Get quotes for insurance, stock, room hire and waste collection." },
        { q: "Is an aesthetics business profitable?", a: "It can be, if your prices cover your true cost per appointment, including review time, prescriber fees and wasted product, and you get enough repeat clients to pass your break-even point." },
        { q: "Can I start an aesthetics business from home?", a: "It's possible for some treatments, but check your insurance, council rules and whether the room meets clinical standards. Many clients feel safer in a clinical setting, so renting a room is often a better start." },
        { q: "Do I need to charge VAT on aesthetic treatments?", a: "Only once you're VAT registered, which is required when taxable turnover passes £90,000. HMRC generally treats purely cosmetic services as standard-rated, so speak to an accountant before assuming an exemption." },
        { q: "Can I get a loan to start an aesthetics business?", a: "The government-backed Start Up Loan offers £500 to £25,000 as an unsecured personal loan, subject to a credit check, with free mentoring. Borrow only what a lean launch needs." },
        { q: "What's the cheapest way to get clients?", a: "Tell your network, set up a Google Business Profile, post regularly on Instagram and ask every client for a review. A simple website makes all of these work better." },
      ],
    },
    {
      type: "sources",
      items: [SRC.govVatThresholds, SRC.hmrcVatHealth, SRC.icoFee, SRC.govCrackdown2025, SRC.mhraIllegalToxin, SRC.govWaste, SRC.govStartUpLoan, SRC.londonSpecialTreatment],
    },
    { type: "cta", title: "Planning your start-up budget?", text: "Get a free review of your launch plan and online set-up, or message us on WhatsApp." },
  ],
};
