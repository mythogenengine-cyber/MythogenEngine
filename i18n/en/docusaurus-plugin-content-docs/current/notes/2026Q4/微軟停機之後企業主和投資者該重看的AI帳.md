---
title: "After the Microsoft Outage, the AI Ledger Business Owners and Investors Should Re-read: More People Can See Through the Packaging, but It Takes a Crisis to Expose It"
description: "AI lets more and more staff see through the packaging in their company, yet those who can see through it stay quiet. The Microsoft outage was an exposure from the outside; the AI figures business owners and investors see in reports are only the official ledger."
date: 2026-12-09
author: "@Mythogen Engine"
lang: en
section: sober-record
topic: platform-monopoly
category: 產業與資本競爭
article_tags:
  zh:
    - 微軟
    - 企業 AI
    - AI 產業
    - 系統風險
  en:
    - microsoft
    - enterprise-ai
    - ai-industry
    - systemic-risk
keywords:
  - shadow AI
  - AI-washing
  - knowledge hiding
  - Microsoft 365 outage
  - enterprise AI transformation
summary: "AI lets more people see through corporate packaging, but exposure waits for a crisis; the AI figures owners and investors see are only the official ledger."
status: published
reading_time: 18
sidebar_label: "After the Microsoft Outage, the AI Ledger Business Owners and Investors Should Re-read: More People Can See Through the Packaging, but It Takes a Crisis to Expose It"
sidebar_position: 20261209
slug: "/notes/ai-ledger-after-microsoft-outage"
---

# After the Microsoft Outage, the AI Ledger Business Owners and Investors Should Re-read: More People Can See Through the Packaging, but It Takes a Crisis to Expose It

@Mythogen Engine · Dec 9, 2026

Microsoft 365 was down for nearly a day on 12 November. The incident report that followed listed several problems: stress tests ran mainly on older hardware; Exchange mail had no fallback "for scale reasons"; the faulty change went out in July, and rollback could no longer reach that version. None of these problems began on the day of the outage. The engineers responsible for this system very likely knew that the test environment differed from the real fleet; this is my inference. But it took a global outage to put them on the table.

The same structure is playing out inside many companies, with AI in the lead role. AI lets more and more staff see through the packaging in their company: whose "expertise" is really information kept to themselves, which "AI solution" is really an old system under a new name. Yet those who can see through it stay quiet. Packaging is rarely exposed from the inside; it waits for a crisis, or for outsiders. Until that moment, everyone keeps pretending not to know.

This piece is written for business owners and investors. The AI figures you see in reports are the company's official ledger. A large part of the real efficiency and knowledge is recorded in a shadow ledger, and the shadow ledger is not in the company's hands. Inferences are marked as such.

## Summary

- **The Microsoft outage was an exposure from the outside.** The problems the report revealed were probably known internally already; the four most critical fixes still have no date.
- **AI inside a company keeps two ledgers.** The AI the company formally rolls out is the official ledger: measurable, with limited results. The AI in staff's personal accounts is the shadow ledger: effective, but unmeasurable.
- **Those who can see through it stay quiet.** Saying openly that AI made you faster tells the company this job can be done with one person fewer.
- **Those who know how to do it mostly stay outside.** Many people who understand AI transformation would rather be consultants; decision-makers are too far from hands-on work to tell real from fake, and easily fall back on the facade.
- **For business owners:** the AI return you measure is only the official ledger; staff stopped believing claims like "the time saved will go back to employees" long ago.
- **For investors:** AI adoption rates, layoffs blamed on AI, and AI revenue built on old dependencies all need a discount.

## 1. The Microsoft outage: what the crisis exposed, and what it left behind

The previous piece, ["Microsoft 365 Was Down for Nearly a Day, and the Fixes Run Into 2027: The Risks the Incident Report Leaves Out"](https://mythogenengine.com/en/docs/notes/microsoft-365-outage-risks), went through the incident report. Here I take just one point from it: what the report revealed were mostly problems that had existed for a long time and that nobody normally dealt with.

- Stress tests ran mainly on older hardware with fewer cores, with a traffic mix unlike real operation; the defect happened to be worst on newer, high-core-count hardware.
- Exchange mail could not be moved off the faulty gateway; the report says only "for scale reasons".
- The faulty change went out in July and fired more than three months later, by which time rollback could no longer reach that version.

The people running the tests could hardly have been unaware that the test environment differed from the real fleet; the people doing the architecture could hardly have been unaware that mail had no fallback. This is an inference; the report does not say who knew, or for how long. What is certain is that it took a global outage for these problems to be written into a report.

Exposure has limits too. The final report was posted only to enterprise admin centres and is not public; what the status page said during the incident and what the report said afterwards are not the same story.

After exposure, the structure may stay exactly as it was. The four fixes that decide how long the next outage lasts, namely smaller fault domains, failover testing at peak, gradual ramp-up on return, and retry and backoff, have no target date. On 24 November, Reuters obtained internal Microsoft memos and reported that Microsoft had declared a "Code Red" for Microsoft 365 reliability, with a target of recovering from future global incidents within an hour; in the memos, the executive in charge called this the most customer-impacting incident in Exchange Online's history, and acknowledged that a recent urgent fix had taken five to six days to reach every region ([Reuters, via BNN Bloomberg](https://www.bnnbloomberg.ca/business/company-news/2026/11/24/microsoft-declares-code-red-after-historic-outage-internal-memos-show-reuters-exclusive/)). These words were written in internal documents and became public only when journalists obtained them; Code Red is an internal priority, not a commitment to customers. The first prediction in the previous piece was that Microsoft will not publicly confirm whether the Q4 fixes were completed on time. That gets checked in January 2027. If the prediction holds, it means that after the crisis broke things open, the silence came back.

Section 3 of the previous piece noted that some people online blamed the incident on senior engineers being pushed out. The report neither supports nor refutes this, and I wrote then that it would be "a separate piece". This is that piece. When senior people leave, fewer people know the problems; and those who stay and do know will not necessarily speak up. This piece is about the second case.

Someone will inevitably ask: was Microsoft's large-scale exit programme the cause of this outage? The timeline needs to be clear first. On 26 October, Microsoft offered a voluntary exit programme to about 60,000 employees, roughly a quarter of its global workforce; according to a person familiar with the matter cited by Reuters, teams such as Copilot and AI experiences were included; those who accept leave on 31 December ([Fast Company](https://www.fastcompany.com/91630049/c_fit), [HRD](https://www.hcamag.com/ca/news/general/microsoft-offers-buyouts-to-60000-staff-as-ai-costs-mount/594987)). The outage happened on 12 November, when all of these people were still employed, so the programme cannot have caused this outage. Earlier this year, Microsoft also ran a voluntary retirement programme for senior staff whose age plus years of service exceeded 70 ([The Register](https://theregister.com/cxo/2026/10/26/microsoft-offers-parachutes-to-60k-employees-if-they-jump-by-the-end-of-the-year/5305538)); but the incident report does not say whether anyone on the team responsible for the gateways left as a result, and outsiders cannot tell.

What the programme bears on is the next outage. Those who choose to leave are mostly people who can find a way out elsewhere; this is an inference. According to CNBC, Microsoft expects fewer than 5% to accept ([Stock Analysis](https://stockanalysis.com/news/microsoft-buyout-offer-deadline-60000-employees/)). Few will leave and most will stay; whether those who stay and know the problems will speak up is what this piece is about.

## 2. AI inside a company keeps two ledgers

**The official ledger is the AI the company formally rolls out.** The MIT NANDA report *The GenAI Divide*, published in 2025, found that 95% of enterprise generative AI pilots had no measurable profit-and-loss return ([Fortune](https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html)).

**The shadow ledger sits in staff's personal accounts.** The same report found that only about 40% of companies had bought official large language model subscriptions, yet staff at more than 90% of companies were using AI on personal accounts for daily work, much of it without IT approval ([Fortune](https://finance.yahoo.com/news/shadow-ai-economy-booming-workers-120000551.html)). The report also points to a loop: the more familiar staff become with personal tools that suit them, the less they can tolerate rigid enterprise tools ([same report](https://www.aol.com/finance/shadow-ai-economy-booming-workers-120000329.html)).

Microsoft has run into this itself. According to [Bloomberg](https://news.bloomberglaw.com/legal-ops-and-tech/openai-is-nabbing-microsoft-customers-fueling-partners-rivalry), the drugmaker Amgen announced in 2024 that it would buy Copilot for 20,000 employees; more than a year later, staff preferred ChatGPT for research and for summarising documents, and used Copilot mainly inside Microsoft apps such as Outlook and Teams.

When I worked at a large company, I used an enterprise AI tool too. The company paid a fair amount for it, yet it was far behind what I used on my personal account at home. People who only use company AI at work will not know what AI can do today.

**The shadow ledger is not necessarily hidden on purpose.** Take my own case: when I develop software, ninety per cent of the execution goes to a cheap model running in bulk, while the core structural judgement goes to another, more expensive model. The reason is simple: the expensive model costs too much for bulk execution. As a result, the high-level structural documents naturally stay in the conversations on the expensive side, and outsiders see only the output from the cheap side. On forums I have seen many people work the same way.

Inside a company it works the same way (an inference): what the company hands out to all staff is usually cheap, bundled AI; staff who think it worthwhile pay for a stronger model themselves and use it for judgement. The company owns the execution layer; the judgement layer stays in staff's personal accounts. Nobody has done anything wrong, and core knowledge flows out of the company all the same.

Even the vendor does the sums this way. Mustafa Suleyman, CEO of Microsoft AI, has said publicly on several occasions that Microsoft's own models deliberately trail the frontier by a few months in exchange for lower costs ([CNBC](https://nbcsandiego.com/news/business/money-report/microsoft-ai-chief-suleyman-sees-advantage-in-building-models-3-or-6-months-behind/3795878)); enterprises that want frontier models can choose OpenAI or Anthropic through Microsoft. ["Truth Is a Paid Feature"](https://mythogenengine.com/en/docs/TechNotes/%E7%9C%9F%E8%A9%B1%E6%98%AF%E4%BB%98%E8%B2%BB%E5%8A%9F%E8%83%BD%EF%BC%9AAI%20%E5%AE%9A%E5%83%B9%E7%B5%90%E6%A7%8B%E5%A6%82%E4%BD%95%E6%B1%BA%E5%AE%9A%E7%9C%9F%E7%9B%B8%E7%9A%84%E5%88%86%E9%85%8D) described the version for individual users: the tier you use decides the kind of answer you get. Inside a company, the tier the company buys is where staff start; those with strong judgement pay to move up a tier themselves.

**A stronger AI arriving late cannot win it back.** Giving staff a stronger AI now cannot recover the conversations, notes and trial-and-error records already built up over a year or two in personal accounts. The model can be swapped; ownership of the context cannot. Moving personal notes into a company system means making one's own value visible. The more likely outcome is that company AI is used for work that can be shown, while judgement stays in the shadow ledger. This is also an inference.

**Unmeasurable, and no way back.** Measuring the return on AI needs a baseline without AI. If staff were already using it privately two or three years ago, the "normal efficiency" the company sees today already includes the shadow ledger. A clean "before" no longer exists.

## 3. Why those who can see through it stay quiet

**Systems are designed for human speed.** Even an agent that only handles your own work queries at machine speed, retries whenever something fails, and keeps running at midnight. To company systems it is indistinguishable from a crawler or an attack: old systems cannot take the load, security monitoring raises alarms, and the bill for usage-priced software changes. During the Microsoft outage, large numbers of automated tools and AI agents kept retrying, piling up ever more queued traffic; in Microsoft's own repair list, "retry and backoff" has no date. If even Microsoft has not yet handled machine-speed traffic well, ordinary companies' internal systems are even less ready. So companies encourage staff to use AI while blocking, with layer upon layer of approval, the automation that would actually save time.

**Speaking up does you no good.** Build a bot, and you have shown that this job can be done with one person fewer. Management can use it to justify layoffs; colleagues will see you as a threat, point fingers behind your back, or quietly drag you down. The most rational course is to do it and say nothing. In an expanding company, building a bot might be grounds for promotion; in a shrinking, infighting company, it only becomes a reference for the layoff list.

**Research supports this mechanism.** A South Korean study that followed employees at three points in time found that AI-induced job insecurity is positively related to "knowledge hiding" ([Journal of Innovation & Knowledge](https://www.elsevier.es/en-revista-journal-innovation-knowledge-376-articulo-how-artificial-intelligence-induced-job-insecurity-S2444569X2400129X)). Another study, following 348 employees at knowledge-intensive firms in China, found much the same: working with AI raises job insecurity, and job insecurity encourages knowledge hiding ([Behavioral Sciences](https://www.mdpi.com/2076-328X/16/1/13)). The research shows that fear leads people to hold things back; how much efficiency is held back, nobody can measure.

**Hardest to spot are documents that exist but do not match reality.** A missing document is an obvious gap; a document that exists but differs from reality is properly formatted and approved, and is found out only when someone follows it and gets it wrong. In the past, a newcomer who could not make the documented process work would go back and ask a senior colleague, and the senior colleague's position was secured that way. AI cannot ask a senior colleague; it can only read what is written down. Following the wrong document, AI is bound to fail, and the usual conclusion is "AI doesn't work". ["The Monster Becomes a Seat"](https://mythogenengine.com/en/docs/chaos-series/the-monster-becomes-a-seat) described the same technique: require the new approach to follow the old system's timing, which guarantees it fails, then use the failure to prove the new approach wrong. What is now being proven "wrong" is AI.

## 4. Those who know how mostly stay outside; decision-makers are too far from hands-on work

Of the friends I know who can lead a company through AI transformation, ten out of ten want to be consultants. This is an observation from my own circle, and the sample is small; there are also real cases of large companies spending heavily to build in-house AI teams. But in companies where senior management does not back the effort and transformation rests on one or two people, the arithmetic is straightforward. Go inside, and you hand over your knowledge in one go, after which you can be replaced; you answer for it if the transformation fails; and you also face people who support it in public and stall it in private. As a consultant, you can sell the same knowledge to ten companies and leave when the job is done. Consulting has its costs too: income is unsteady, and you have to find your own clients. But put the two side by side, and the pull to stay outside is clearly stronger.

External partnerships also appear to succeed more often. The MIT report found that projects bought from outside vendors or built with external partners succeeded about 67% of the time ([BankInfoSecurity](https://www.bankinfosecurity.com/most-ai-pilots-never-take-flight-a-29361)). I think part of that figure comes from selection bias; this is an inference. Vendors and consultants mostly do not take on projects where terms cannot be agreed or the work cannot be done; an owner willing to pay to outsource has already done the sums and is prepared to back it. Internal pilots pass through neither filter: the boss says "everyone, try AI", and a pilot begins, with no budget and no one accountable, so failure is to be expected. The comparison may be between two sets of projects that were different from the start. If this explanation holds, success depends largely on whether the owner genuinely backs the project; who does the work comes second.

Once "doing AI transformation inside a company is thankless work" becomes the consensus in the field, even fewer people will be willing to go in. This sets up a loop: the fewer people willing to go in, the less gets done internally; the less gets done internally, the fewer people are willing to go in. The long-term consequence is an inference: fewer and fewer people inside companies will learn how to carry out AI transformation. Consultants leave when the job is done, and the next generation of managers has no hands-on experience of it. ["The Product Survives, the Apprentices Don't"](https://mythogenengine.com/en/docs/notes/apprentice-gone) told the restaurant version: the dishes still come out, but the apprentices are gone. Inside companies, the shift is from training your own masters to hiring them in. If you can afford one, you have one; if you cannot, you do not.

Decision-makers are a separate problem. The ceiling on the technical track can in fact be very high, but it takes a long time to grind your way there; moving into PM and DM roles, learning management, or packaging yourself as an expert is a much faster shortcut. For someone like me, who spent more than a decade grinding up the technical track, the sums done in hindsight show it was not worth it at all. So fewer and fewer people are willing to learn properly; and once packaging yourself as an expert becomes the market norm, more people will only want to do the same. What I have seen is that many of those who reach decision-making seats took the shortcut, and have drifted ever further from hands-on work; even those among them who were once very good engineers have not necessarily worked hands-on through the changes AI has brought over the past two or three years. As section 2 noted, people who only use company AI do not know what AI can do today; if decision-makers also use only company AI, they are even less able to judge. When they cannot judge whether what AI produces is right, or how much of what consultants say is true, the easiest thing to rely on is what can be seen: whether the slides look good, whether the name carries weight, whether the word "AI" appears.

The shortcut pays not only because it is fast, but because two skills hold it up: taking on any task, and knowing how to push the blame when things go wrong. People dare to accept impossible tasks because they know that when problems arise, they can push them back onto those who do the work; whatever is delivered counts as finished once it meets a prototype standard, and the remaining problems get covered up later. AI makes this faster: something demo-ready can be stitched together in a single night, so you promise first, deliver first and take the first-mover profits, and the money earned is enough to hire people to clean up afterwards. In theory, this should eventually blow up; in practice it often does not, because once attention shifts, hidden problems stop being problems. What I have seen is that people who rode the train up to a position rarely come back down, and rarely face a reckoning. This is my observation, and not every company is the same; but in such a culture, fewer and fewer people are willing to grind away at the underlying technology.

How long hidden problems can be tolerated, Microsoft shows here too. According to the internal memos seen by Reuters, the component that failed had accumulated "roughly ten years' worth of acceptable failures" before it all broke loose this time ([PBX Science](https://pbxscience.com/?p=26150)). This does not mean anyone pushed the blame, but it shows that a system can run for years with known flaws, with no one needing to answer for them, until it fails.

Where there is demand for a facade, someone will supply it. Gartner calls this "agent washing": rebranding existing AI assistants, RPA and chatbots as agentic AI. It estimates that among the thousands of agentic AI vendors, only about 130 are the real thing ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)).

The packaging of in-house experts gets an upgrade too. In the companies I have seen, the people who hold the legacy systems rarely oppose AI openly. They support it in public, stall it in private, compete to lead it, and end up as "head of AI transformation", using AI's name to secure their own position. This is what I have seen; not every company will be the same.

## 5. For business owners: the questions you cannot answer are where the risk lies

This section offers no advice. The sections before it describe a structure, and a structure does not change because an owner asks the right few questions.

**Start with the hardest one: will the time staff save with AI go back to staff?** Ever since AI arrived, many companies have said the same thing: automation saves time, so staff can focus on exploration and R&D, and work and life are better balanced. What I have seen, though, is that the people doing exploration and R&D are often the first to be cut. There are public examples too: in October 2025, Meta cut about 600 people from its AI division, and according to The New York Times, the cuts were concentrated in FAIR, its fundamental research team, while TBD Lab, which works on its next-generation models, was not affected ([SlashGear](https://www.slashgear.com/2012781/meta-october-2025-ai-layoffs/)). Forums and social media are full of similar accounts; statistics just cannot capture them. One reason is that people doing exploration are not necessarily called "R&D": ["The People Who Built AI Were Laid Off, the People Who Promoted It Stayed"](https://mythogenengine.com/en/docs/notes/ai-title-game) showed that layoff data is sorted by job title, so when people with IT titles who built AI tools in-house are cut, it counts as ordinary cost-cutting, while headcount in R&D departments can still go up. Staff judge by whom the company has cut in the past; slogans carry no weight. Having seen this, most of the people I have dealt with have privately reached the same conclusion: there is nothing to do but keep grinding and keep protecting their own position. So if you ask staff which AI they use and how much time it saves them, you will only get answers that are safe to show. That trust has already been spent; one meeting or one promise will not win it back.

Most business owners cannot answer the questions below. Where you cannot answer, that is the risk the official ledger does not show.

1. **Where is your company's judgement layer?** Are the key architectural judgements, the troubleshooting experience and the workarounds for old problems in the company's systems, or in someone's private AI conversations? On the day that person leaves, what will you lose?
2. **Who in the company can judge the output of AI and of consultants?** If no one can, you cannot tell how much of what you paid for is substance and how much is facade.
3. **Do your documents match reality?** AI can only read what is written down. If the documents do not match reality, then when the AI transformation fails, you will think the problem is AI. The people who could tell you where the documents are wrong are precisely the ones described in section 3, who have no reason to speak up.
4. **Can your systems withstand machine speed?** During the Microsoft outage, automated tools kept retrying, dragging out the recovery. Whether your internal systems are designed with rate limiting, retry and backoff is a technical question, and you can get an answer to it; the first three, even when asked, may get no honest answer.

## 6. For investors: three figures to discount

The following is analysis, not investment advice.

1. **The AI adoption rates and results companies publish.** What can be measured is the official ledger. High adoption with low results may mean the shadow ledger is doing the work; high results may simply mean staff's private efficiency has been credited to the official tool. Outsiders cannot tell which. Microsoft itself provides an example: when it reported quarterly results at the end of October, it said Copilot's daily active users were more than five times higher than a year earlier, but did not say how many people pay for it ([The Next Web, citing CNBC](https://thenextweb.com/news/copilot-daily-users-nadella-foundry-agent-365)). Since September 2025, however, Copilot Chat has been built into Word, Excel, PowerPoint, Outlook and other apps ([@IT](https://atmarkit.itmedia.co.jp/ait/spv/2512/24/news064.html)); an active-user figure shows that people opened it, not what work they did. That bundling pushes up the active-user figure is an inference. Regulators have also begun to pursue exaggerated AI claims: in March 2024, the US Securities and Exchange Commission (SEC) settled charges against two investment advisers for false and misleading statements about their use of AI, with penalties totalling US$400,000 ([SEC](https://www.sec.gov/newsroom/press-releases/2024-36)). Both cases involved investment advisers, which is not quite the same as disclosure by ordinary listed companies, but the direction is clear.
2. **Layoffs blamed on AI.** The outplacement firm Challenger, Gray & Christmas counted more than 54,000 US job cuts in 2025 that cited AI ([HRD](https://www.hcamag.com/ca/specialization/transformation/us-firms-accused-of-aiwashing-job-cuts/564890)). Some experts believe many of them are "AI-washing", and that the real reasons may be over-hiring during the pandemic, missed financial targets and the like ([Entrepreneur](https://www.entrepreneur.com/business-news/companies-may-be-lying-about-why-theyre-laying-you-off/502360)). Cutting jobs in AI's name does not mean AI has taken over that work; if what held the work together was staff's shadow ledger, the capability leaves with the people. This last point is an inference.
3. **AI revenue built on old dependencies.** As the previous piece noted, Copilot went down together with Exchange and Teams; it is a layer bought on top of existing seats, with no foundation of its own. The losses from the outage fell almost entirely on customers; what Microsoft pays is the service credit set by contract. On 1 December, Judson Althoff, CEO of Microsoft's commercial business, said these credits would take 1 to 2 percentage points off this quarter's revenue growth for Microsoft 365 Commercial Cloud, which CNBC estimated at roughly US$200 million to US$500 million ([Techzine](https://www.techzine.eu/news/security/146218/microsoft-recoups-costs-of-major-365-outage-in-13-hours/)). That is the official ledger, the part that can be counted; the working hours customers lost and the email that never arrived are on no one's books. Customers cannot leave in the short term either, so the revenue base has not moved. But seats sold do not mean anyone is really using them: Amgen bought Copilot, yet its staff preferred other tools for research and summaries. Seat counts are the official ledger; how much is actually used, outsiders cannot see.

## 7. There are two kinds of silence

In section 8 of the previous piece, I deliberately left out the details of attacks that could exploit those gaps at Microsoft. That, too, was knowing and not saying. The difference lies in whom the silence protects. Leaving it out there was meant to avoid lowering the bar for attackers, and it protects other people; pretending not to know inside a company protects one's own position. This piece is about the second kind.

## Conclusion: waiting for a crisis, or for outsiders

Packaging is rarely exposed from the inside. What exposes it is usually a force from outside: an incident, like this Microsoft outage; due diligence before an acquisition, with outsiders checking item by item; or a finance-minded owner who looks only at the numbers and makes one cut across the board, regardless of who the real experts are. The last is the most ironic. It never set out to expose anyone, yet the facade and the real capability are cut away together.

For business owners, the cost of waiting for a crisis is that when it comes, the people who could understand the problem may no longer be at the company. For investors, the cost of waiting for a crisis is that before it comes, every AI figure looks good.

In January 2027, I will check whether Microsoft has publicly confirmed the Q4 fixes. That will show one thing: whether, after the crisis broke things open, the structure was fixed, or everyone went back to pretending not to know.

## Update log

- 9 December 2026: first published.

## Sources

**The Microsoft outage**

- ["Microsoft 365 Was Down for Nearly a Day, and the Fixes Run Into 2027: The Risks the Incident Report Leaves Out"](https://mythogenengine.com/en/docs/notes/microsoft-365-outage-risks)
- [365Fanatic: summary of the final report](https://www.365fanatic.com/m365-outage-12-november-2026/)
- [Reuters (via BNN Bloomberg): Microsoft's internal memos and Code Red](https://www.bnnbloomberg.ca/business/company-news/2026/11/24/microsoft-declares-code-red-after-historic-outage-internal-memos-show-reuters-exclusive/)
- [Techzine: Althoff on the outage's impact on revenue growth (citing CNBC)](https://www.techzine.eu/news/security/146218/microsoft-recoups-costs-of-major-365-outage-in-13-hours/)
- [Stock Analysis: deadline and expected take-up of the 60,000-person exit programme (citing CNBC)](https://stockanalysis.com/news/microsoft-buyout-offer-deadline-60000-employees/)
- [The Register: the voluntary exit programme and the earlier voluntary retirement programme](https://theregister.com/cxo/2026/10/26/microsoft-offers-parachutes-to-60k-employees-if-they-jump-by-the-end-of-the-year/5305538)

**The official and shadow ledgers of enterprise AI**

- [Fortune: MIT report finds 95% of generative AI pilots show no return](https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html)
- [Fortune: the "shadow AI economy", with official subscriptions at 40% of companies and personal tools in use at over 90%](https://finance.yahoo.com/news/shadow-ai-economy-booming-workers-120000551.html)
- [Fortune: the loop between personal and enterprise tools](https://www.aol.com/finance/shadow-ai-economy-booming-workers-120000329.html)
- [BankInfoSecurity: external partnerships succeed about 67% of the time](https://www.bankinfosecurity.com/most-ai-pilots-never-take-flight-a-29361)
- [Bloomberg Law: Amgen and Copilot](https://news.bloomberglaw.com/legal-ops-and-tech/openai-is-nabbing-microsoft-customers-fueling-partners-rivalry)
- [The Next Web: Copilot daily active users up fivefold (citing CNBC)](https://thenextweb.com/news/copilot-daily-users-nadella-foundry-agent-365)
- [CNBC: Suleyman on deliberately trailing the frontier](https://nbcsandiego.com/news/business/money-report/microsoft-ai-chief-suleyman-sees-advantage-in-building-models-3-or-6-months-behind/3795878)

**Knowledge hiding**

- [Kim & Kim: How artificial intelligence-induced job insecurity shapes knowledge dynamics](https://www.elsevier.es/en-revista-journal-innovation-knowledge-376-articulo-how-artificial-intelligence-induced-job-insecurity-S2444569X2400129X)
- [From Synergy to Strain: Exploring the Psychological Mechanisms Linking Employee–AI Collaboration and Knowledge Hiding](https://www.mdpi.com/2076-328X/16/1/13)

**AI-washing**

- [Gartner: agent washing and the forecast on cancelled agentic AI projects](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [SEC: charges against two investment advisers over misleading claims about their use of AI](https://www.sec.gov/newsroom/press-releases/2024-36)
- [HRD: Challenger's count of 2025 job cuts citing AI](https://www.hcamag.com/ca/specialization/transformation/us-firms-accused-of-aiwashing-job-cuts/564890)
- [Entrepreneur: AI-washing layoffs](https://www.entrepreneur.com/business-news/companies-may-be-lying-about-why-theyre-laying-you-off/502360)
