import type { BlogPost } from "../types";
import { LINK, POST, SRC, cite } from "../sources";

export const otherSearchPlatformsPost: BlogPost = {
  slug: "bing-perplexity-gemini-clinics",
  title: "Bing, Apple Maps, ChatGPT and Perplexity: the other places UK clients find clinics",
  listingTitle: "Bing, Apple Maps, ChatGPT and Perplexity: where else UK clients find clinics",
  seoTitle: "Bing SEO for Clinics: Apple Maps, ChatGPT & Perplexity",
  metaDescription:
    "Most clinics only optimise for Google. How UK clinics get found on Bing, Apple Maps, ChatGPT, Perplexity and Gemini, with a free one-hour set-up checklist.",
  excerpt:
    "How UK aesthetic clinics get found beyond Google: Bing and Bing Places, Apple Maps via Business Connect, ChatGPT search, Perplexity and Gemini, with a one-hour set-up checklist.",
  date: "2026-12-01",
  updated: "2026-12-01",
  category: "SEO & AI search",
  targetKeyword: "Bing SEO for clinics",
  image: "/blog/bing-perplexity-gemini-clinics/og",
  imageAlt: "A phone showing an aesthetic clinic listing in Apple Maps and an AI assistant answer",
  servicePath: "/seo-ai-search-for-aesthetic-clinics",
  body: [
    {
      type: "answer",
      text: "Beyond Google, UK clients find clinics through Bing, Apple Maps on iPhones, and AI assistants like ChatGPT, Perplexity and Gemini. To show up, verify your site in Bing Webmaster Tools, claim Bing Places and Apple Business Connect, let AI search crawlers read your site, and keep your clinic's details identical everywhere. It takes about an hour.",
    },
    {
      type: "tldr",
      items: [
        "Google isn't the only place people search; iPhone users often use Apple Maps and Siri.",
        "Bing matters for Windows, Edge and AI tools that use web search.",
        "Claim Bing Places and Apple Business Connect; both are free.",
        "Allow AI search crawlers in robots.txt so assistants can read and cite you.",
        "Identical name, address, phone and opening hours everywhere builds trust.",
      ],
    },
    { type: "heading", text: "Why should a clinic care about search engines other than Google?" },
    {
      type: "paragraph",
      text: "Because your clients don't all use Google Maps. Many iPhone users search with Apple Maps or ask Siri, Windows users often search from Edge with Bing, and more people now ask ChatGPT or Perplexity for a recommendation. Most clinics never set these up, so it's an easy way to be visible where competitors aren't.",
    },
    {
      type: "table",
      caption: "Where clients search, and what to set up",
      head: ["Platform", "Where it appears", "What to set up"],
      rows: [
        ["Bing", "Edge, Windows search, Bing", "Bing Webmaster Tools, sitemap, IndexNow"],
        ["Bing Places", "Bing Maps and local results", "Claim and verify your listing"],
        ["Apple Maps", "iPhone Maps, Siri, Spotlight", "Apple Business Connect place card"],
        ["ChatGPT search", "ChatGPT answers with sources", "Let OAI-SearchBot crawl; be well described online"],
        ["Perplexity", "Perplexity answers with sources", "Let PerplexityBot crawl"],
        ["Gemini and AI Overviews", "Google's AI answers", "Normal Google SEO and Business Profile"],
      ],
    },
    { type: "heading", text: "How do you get a clinic website onto Bing?" },
    {
      type: "ordered",
      items: [
        "**Verify your site in Bing Webmaster Tools** (" + cite(SRC.bingWebmaster, "Bing") + "). You can import it from Google Search Console in a few clicks.",
        "**Submit your sitemap** so Bing knows every treatment page.",
        "**Turn on IndexNow,** which tells Bing and other engines immediately when a page changes (" + cite(SRC.indexNow, "IndexNow") + ").",
        "**Check for errors** in the Webmaster Tools reports, such as pages blocked by robots.txt.",
      ],
    },
    { type: "heading", text: "How do you claim a clinic on Bing Places?" },
    {
      type: "paragraph",
      text: "Go to Bing Places for Business (" + cite(SRC.bingPlaces, "Bing") + "), search for your clinic, and claim or create the listing. You can usually import your details from Google Business Profile, then verify. Use exactly the same name, address, phone number, opening hours and categories as on Google, and add photos of your room and team.",
    },
    { type: "heading", text: "How do you get your clinic on Apple Maps?" },
    {
      type: "paragraph",
      text: "Use Apple Business Connect, Apple's free tool for claiming your place card (" + cite(SRC.appleBusinessConnect, "Apple") + "). Once Apple verifies your business, you can update the details people see in Apple Maps, Siri, Wallet and Messages, add photos and a logo, and include a link to book (" + cite(SRC.appleBusinessConnectNews, "Apple") + "). For an aesthetics clinic, add a clear description of your treatments and a booking link.",
    },
    { type: "heading", text: "How do ChatGPT and Perplexity find clinics?" },
    {
      type: "paragraph",
      text: "They search the web, read pages and summarise them with links. ChatGPT search draws on web search results and shows sources (" + cite(SRC.openaiSearchHelp, "OpenAI") + "), and OpenAI says sites that want to appear in ChatGPT search results should allow its OAI-SearchBot crawler (" + cite(SRC.openaiBots, "OpenAI") + "). Perplexity uses its own crawler, PerplexityBot (" + cite(SRC.perplexityBots, "Perplexity") + ").",
    },
    {
      type: "paragraph",
      text: "Check your robots.txt allows these crawlers; some website builders and security plugins block them by default. Then make your site easy to quote: a page per treatment, answer-first paragraphs, clear prices where allowed, and your qualifications stated plainly. Our guide on " + POST("get-clinic-recommended-by-chatgpt", "how ChatGPT chooses which clinics to recommend") + " goes deeper.",
    },
    { type: "heading", text: "What about Gemini and Google AI Overviews?" },
    {
      type: "paragraph",
      text: "Gemini and AI Overviews come from Google, so they rely on the same index and signals as normal Google search. Google says there's nothing special you need to do beyond normal SEO best practice to appear in its AI features (" + cite(SRC.googleAiFeatures, "Google") + "). A complete Business Profile, good treatment pages and genuine reviews help in both. See " + POST("google-ai-overviews-aesthetic-clinics", "Google AI Overviews for UK clinics") + ".",
    },
    { type: "heading", text: "What should your website say so AI assistants describe you correctly?" },
    {
      type: "paragraph",
      text: "AI assistants summarise what they can read, so make the important facts easy to find and hard to misread. State them plainly on your about page and treatment pages, in full sentences, rather than only in images or on Instagram.",
    },
    {
      type: "list",
      items: [
        "**Who you are:** your name, profession and registration, for example \"registered nurse prescriber\".",
        "**What you offer:** each treatment, with its own page and a one-paragraph answer at the top.",
        "**Where you are:** town, area and full address, written the same way everywhere.",
        "**Who you treat:** adults only, and who a treatment isn't suitable for.",
        "**Prices:** \"from\" prices where the rules allow.",
        "**Credibility:** training, insurance, years of experience and any professional register entry, such as JCCP (" + cite(SRC.jccp, "JCCP") + ") or Save Face (" + cite(SRC.saveFace, "Save Face") + ").",
      ],
    },
    { type: "heading", text: "How long does it take to show up in AI answers?" },
    {
      type: "paragraph",
      text: "Setting up Bing Places and Apple Business Connect takes about an hour, and verification can take from a few days to a couple of weeks. Being mentioned in AI answers takes longer and isn't guaranteed: assistants need to find, crawl and trust your pages, and they tend to favour businesses that are well described across the web. Check monthly, and keep adding helpful treatment pages and genuine reviews in the meantime.",
    },
    { type: "heading", text: "Do online directories still matter for UK clinics?" },
    {
      type: "paragraph",
      text: "A few do, mainly because search engines and AI assistants use them to confirm your details. You don't need hundreds of listings. Focus on the handful that matter: Google, Bing Places, Apple Business Connect, your booking platform, Facebook, and any professional register you belong to. Make sure each has exactly the same name, address, phone number and website, and close or correct old listings with out-of-date details, for example from a previous address.",
    },
    {
      type: "paragraph",
      text: "Avoid paid \"submit to 500 directories\" services. Low-quality listings add little, are hard to keep up to date, and can spread inconsistent details that make you look less trustworthy, not more.",
    },
    { type: "heading", text: "Why do consistent clinic details matter everywhere?" },
    {
      type: "paragraph",
      text: "Search engines and AI assistants cross-check what they find. If your clinic's name, address or phone number differs between your website, Google, Bing, Apple Maps, Instagram and directories, they're less confident you're who you say you are. Pick one exact version of your details and use it everywhere, including old directory listings you've forgotten about.",
    },
    {
      type: "paragraph",
      text: "When something changes, such as new opening hours, a new phone number or a move, update every listing on the same day, starting with your website and Google, then Bing Places, Apple Business Connect, Instagram and your booking platform. Keep a simple list of every place your clinic is listed so nothing gets missed.",
    },
    {
      type: "checklist",
      title: "One-hour set-up checklist",
      items: [
        "Write down your exact clinic name, address, phone, hours and website",
        "Verify your site in Bing Webmaster Tools and submit your sitemap",
        "Turn on IndexNow if your website supports it",
        "Claim and verify Bing Places with the same details as Google",
        "Claim your Apple Business Connect place card and add a booking link",
        "Check robots.txt allows OAI-SearchBot, PerplexityBot and Bingbot",
        "Ask ChatGPT and Perplexity about clinics in your town and note what they say",
        "Fix any directory listing with old or different details",
      ],
    },
    {
      type: "paragraph",
      text: "Our free method to " + POST("check-ai-assistants-mention-clinic", "check whether AI assistants mention your clinic") + " helps you measure progress every month.",
    },
    {
      type: "note",
      text: "Platforms change how they find and rank businesses. Nobody can guarantee a mention in an AI answer; these steps make you eligible and easy to understand.",
    },
    { type: "heading", text: "How Zyverra helps" },
    {
      type: "paragraph",
      text: "Websites we build come with Google Search Console and Bing Webmaster Tools set up from day one. As part of " + LINK.seo + " we can also set up Bing Places, Apple Business Connect and your " + LINK.gbp + " with matching details. Local SEO starts from £300 a month; see " + LINK.pricing + ".",
    },
    {
      type: "faq",
      items: [
        { q: "Is Bing worth it for an aesthetics clinic?", a: "Yes. Setting up Bing Webmaster Tools and Bing Places is free and quick, and Bing reaches people searching from Windows and Edge as well as some AI tools." },
        { q: "How do I get my clinic on Apple Maps?", a: "Claim your place card with Apple Business Connect using an Apple ID. Once verified, you can update your details, photos and booking link for free." },
        { q: "How do I get my clinic recommended by ChatGPT?", a: "Allow OAI-SearchBot to crawl your site, publish clear treatment pages and an about page with your qualifications, keep your details consistent online and build genuine reviews and mentions." },
        { q: "Does Perplexity use Google?", a: "Perplexity uses its own crawler, PerplexityBot, along with other sources. Allow it in robots.txt so it can read and cite your pages." },
        { q: "Can I copy my Google Business Profile to Bing?", a: "Bing Places usually lets you import your listing from Google Business Profile, which saves time. Check every detail after importing." },
        { q: "Should I block AI crawlers from my clinic website?", a: "Not if you want to appear in AI answers. Blocking search crawlers like OAI-SearchBot or PerplexityBot stops those tools from reading and citing your pages." },
      ],
    },
    {
      type: "sources",
      items: [SRC.bingWebmaster, SRC.indexNow, SRC.bingPlaces, SRC.appleBusinessConnect, SRC.appleBusinessConnectNews, SRC.openaiSearchHelp, SRC.openaiBots, SRC.perplexityBots, SRC.googleAiFeatures, SRC.jccp, SRC.saveFace],
    },
    { type: "cta", title: "Invisible outside Google?", text: "Get a free check of your clinic on Bing, Apple Maps and AI assistants, or message us on WhatsApp." },
  ],
};
