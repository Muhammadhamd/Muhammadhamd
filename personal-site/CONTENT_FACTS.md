# Content facts register

The single source of truth for every price, timeline, and claim on hamdali.com.
Content must only state facts marked **Confirmed** here. Anything **Unconfirmed**
is being checked with Muhammad; anything **Removed** must not appear on the site.

Built from a full scan of the site content on 2026-11-27 (890 fact-bearing
sentences, merged into the items below). The full raw scan is in
`CONTENT_FACTS_INVENTORY.md`.

Status key: Unconfirmed · Confirmed · Changed (new value given) · Removed

---

## Positioning (decided 2026-12-09)

Brand Muhammad as a **software engineer** and **"your FDE (forward deployed engineer) for your business"**, not only an "AI engineer". The site leans too hard on "AI engineer". Existing pages stay as they are; new and rewritten copy leads with software engineer / FDE and mentions AI as one of the things he builds.

## A. Pricing

| ID | Fact as currently written | Where (main places) | Status |
|---|---|---|---|
| A1 | Hourly rate: $50 to $120 per hour | /hire-me, Pakistan + Karachi pages, offshore page, 6 blog posts, agencies page (~25 places) | Removed: no hourly rate anywhere; pricing is quoted per project |
| A2 | Chatbot builds: FAQ bot $3,000 to $6,000 · support bot with handoff $5,000 to $12,000 · WhatsApp bot $5,000 to $12,000 · AI agent with integrations $10,000 to $20,000 · enterprise $20,000+ | Chatbot cost post, Dubai, Qatar, chatbot service FAQ | Removed: no chatbot price ranges; pricing is discussed per project |
| A3 | Automation projects: one workflow $3,000 to $8,000 (€3,000 to €8,000 · £2,500 to £6,000 · NOK 35,000 to 90,000) · customer assistant $5,000 to $12,000 (€5,000 to €11,000 · £4,000 to £9,500) · multi-system agent $10,000 to $20,000 (£8,000 to £16,000) · Portugal WhatsApp assistant €4,500 to €10,000 | Saudi, US, UK, Europe country pages | Removed: no automation price ranges in any currency |
| A4 | MVP: $8,000 to $30,000, four to eight weeks | MVP cost post, MVP service | Removed: no MVP price range or timeline numbers |
| A5 | Worked example: clinic WhatsApp bot $6,000 to $9,000 build, $30 to $100/month model usage, $25 to $50/month hosting | Chatbot cost post | Removed: no pricing figures of any kind |
| A6 | Running costs: $50 to $500/month total; model usage $10 to $300; hosting $20 to $100; off-the-shelf tools $20 to a few hundred dollars/month | Chatbot cost post | Removed: no pricing figures of any kind |
| A7 | Engagement terms: per project or monthly, fixed-price milestones, W-8BEN for US clients, invoices via Deel, Wise, or bank transfer, full IP assignment | US, offshore, Europe pages | Confirmed |
| A8 | "Many agencies keep me on a light retainer for ongoing projects" | AI for marketing agencies | Confirmed. Add proof on the agencies page: SwiftWire case study, Cubitrek, and new client Denim600.com (built a complete CRM for their business use cases; list name + link for now), with links to their sites |

## B. Timelines and availability

| ID | Fact as currently written | Where | Status |
|---|---|---|---|
| B1 | A focused automation is live "within days to a couple of weeks" / "usually within a couple of weeks" | Services, industries, automation posts (~15 places) | Confirmed: "often live within a couple of weeks" |
| B2 | Chatbots: FAQ bot 1 to 2 weeks, support bot 2 to 4 weeks, AI agent 4 to 8 weeks; Gulf "first project live in two to four weeks" | Chatbot post, Gulf pages | Removed: no per-type build timelines |
| B3 | MVPs take four to eight weeks ("ships in six weeks") | MVP service and post | Removed: no MVP timeline numbers |
| B4 | Gulf process: two-week pilot, then two weeks of monitoring after launch | Dubai page | Confirmed |
| B5 | Can start "within a few days of agreeing scope" / "this month"; "you see progress every few days" | /hire-me, Czechia page | Confirmed |
| B6 | Working hours: calls in the client's morning, including 7pm to 10pm Pakistan time for the US; "same-day" fixes for Gulf and Europe; overnight delivery for New Zealand; daily or twice-weekly calls | All country pages | Confirmed |

## C. About Muhammad

| ID | Fact as currently written | Where | Status |
|---|---|---|---|
| C1 | "More than three years shipping real AI systems" | Pakistan page | Confirmed. Reword as "more than three years as a software engineer shipping real AI systems" |
| C2 | MindKeepr: currently full-stack AI engineer at MindKeepr, Tallinn, Estonia; builds RAG and agentic pipelines; "mission-critical"; system "designed to shorten onboarding" | Many pages | Confirmed |
| C3 | WatBot: founded and built it; Go engine with whatsmeow + OpenAI; "I built and still run"; "handles live WhatsApp conversations every day"; "production work I do every day"; also works with the official WhatsApp Business API | Many pages | Confirmed: WatBot is live with real users |
| C4 | WatBot: "local-first binary, customer data never leaves their machine" (conflicts with sending messages to OpenAI) | WatBot case study | Changed: engine runs locally and stores conversations on the business's own machine; only message text is sent to the AI model for replies |
| C5 | SelfBrand: founded and built solo; "roughly 80 percent" still appears on the industries pages | Case studies, industries | Changed: state it as Muhammad's own result: using SelfBrand on his own LinkedIn, post impressions and views rose about 80% while time spent on content fell about 80%. Do not say "automates 80% of personal branding" |
| C6 | Asmara.AI: worked as full-stack engineer, but homepage schema lists you as a **founder** of Asmara.AI | Homepage schema | Changed: engineer, not founder. Remove Asmara.AI from the homepage schema founder list |
| C7 | Cubitrek (May 2024 to May 2025): full-stack then agentic AI engineer; Python agent workflows; Google Ads API; Azure VMs | Experience, posts | Confirmed |
| C8 | VativeApps (Dec 2023 to May 2024): Node.js backend, WebSockets, RabbitMQ, OpenAI and Google Play billing | Experience, case studies | Confirmed |
| C9 | Case studies: MedicExams (US medical platform, AI engineer), Valoov (financial software, dual role), SwiftWire and SwiftGo (wallet/transfers, "bank-grade AES-256, TLS 1.3, 2FA, biometrics, KYC/AML"), Matchify (live on Play Store), KWSB (technical lead, "very large user base"), Kafela, Yacht Master | Case studies | Confirmed |
| C10 | Client footprint: "my own client work across Pakistan, the Gulf, the UK, and the US"; "local businesses and international clients across the US, EU, and MENA"; "teams in Jordan and Lebanon" | AI visibility posts, Karachi, Middle East | Confirmed: paying clients or employers in Pakistan, the Gulf, Europe/UK, the US, and elsewhere |
| C11 | Languages: assistants answer in Arabic, Norwegian, Finnish, French, German, Czech, Portuguese and are "tested on real local questions"; project communication possible in written French | Europe, France, Gulf pages | Changed: assistants can answer in those languages; project communication is in English only. Remove the written-French line |
| C12 | Homepage counters: "5,000+ LinkedIn followers" and "2,300+ AI Visibility" | Homepage | Changed: 2,300+ counts AI crawler visits from the site's crawl-bot data; label now reads "AI Crawler Visits". 5,000+ LinkedIn followers confirmed |
| C13 | Tools used: LangChain, LangGraph, CrewAI, AutoGen, n8n "every day", Make, self-hosted Llama and Mistral | Services | Confirmed |

## D. External facts

| ID | Fact | Status |
|---|---|---|
| D1 | Laws, deadlines, regulators, grants, salaries, and market stats on the country pages, each researched with a linked source in Nov 2026 | Sourced. Re-verify every 6 months. |
| D2 | General claims without a source: "WhatsApp open rates are far higher than email", "WhatsApp dominates business messaging in Pakistan", "a large share of orders in Pakistan and the Gulf are cash on delivery" | Soften or source (Claude) |
