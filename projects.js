/* Content from "Individual Digital Portfolio" (7BUS2252, University of Hertfordshire, Dec 2026) */
const projects = [
{
  title: "Entry 1: AI-augmented Power BI for road-safety decisions",
  bg: "#020617 url('images/southwark-night.jpg') center 45%/cover no-repeat",
  thumbClass: "story kpi-cover",
  thumb: `<span class="cover-chip">Southwark · STATS19 · 2021–2025</span>
    <div class="kpis">
      <div class="kpi"><b>4,839</b><span>collisions</span></div>
      <div class="kpi alert"><b>950</b><span>killed or seriously injured</span></div>
      <div class="kpi"><b>19.6%</b><span>KSI rate</span></div>
    </div>`,
  credit: { title: "Southwark Street at Night", by: "mhx", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Southwark_Street_at_Night_(8365519907).jpg" },
  tags: ["Power BI", "Python", "STATS19", "Key Influencers", "Forecasting", "Road safety", "Critical evaluation"],
  short: "Cleaned 513,801 STATS19 collision records (2021–2025) in Python and built a four-page Power BI report, then tested Power BI's AI features (Key Influencers, Explain the increase, forecasting) on Southwark's collisions.",
  badge: "Tool or concept application · 399 words",
  blocks: [
    { h: "Introduction" },
    { p: "The number of collisions reduction was the major target for Southwark Council, and less killed or injured (Southwark Council, 2023, p. 18). With the information contained within the STATS19 police report of road collision incidents (Department for Transport (DfT), 2026b), this entry further develops the analysis work on road safety carried out by the TRL using Power BI, it's built in AI and its analytics." },
    { h: "Application" },
    { p: "Data analysis was done with the help of Python; I cleaned 513,801 collision records (2021–2025) and created a four-page Power BI report which highlights KSI rates instead of total collisions numbers. For example, collisions in Southwark decreased from 988 to 924, whereas KSI collisions increased from 169 to 204, resulting in the increase in KSI rate from 17.1% to 22.1% (see Figure 1)." },
    { ul: [
      "<b>Time:</b> 38% of all collisions happened between 15:00 and 19:59, yet the KSI rate in those hours (19.5%) was almost the same as in any other time (19.7%).",
      "<b>Benchmark:</b> The KSI rate in Southwark is 19.6% against 26.3% elsewhere. Yet, the self-reported collision in Southwark constitutes 42.5% against 13.1% elsewhere.",
      "<b>Speed Limit:</b> 76% of all collisions happened in 20mph speed limit roads, and the KSI rate was 20.3% against 17.6%."
    ] },
    { fig: [{ src: "images/image1.png" }], cap: "Figure 1. Southwark page of my STATS19 dashboard, built in Power BI Desktop from DfT (2026b) data, with my numbered annotations. Southwark has the fifth-highest collision count of London's 33 local authorities: 4,839 collisions, 950 of them KSI. The full project is at https://www.datascienceportfol.io/LabibSalam/projects/9 (author's own work)." },
    { fig: [{ src: "images/image2.png" }], cap: "Figure 2. Workflow: the highlighted AI layer was run on Southwark's records in the same report (Figures 4 and 5) (author's own diagram)." },
    { h: "Risk factors and data quality" },
    { fig: [{ src: "images/image3.png", label: "(a) Risk factors" }, { src: "images/image4.png", label: "(b) Data quality" }], cap: "Figure 3. Two national pages of the dashboard: (a) risk factors, where the KSI rate is highest on unlit roads at night (34.9%, against 23.2% in daylight); (b) data quality, which tracks the STATS19 review's recommendations (DfT, 2021): the injury-based share of records rises from 49.6% to 86.5%, and recorded KSI collisions rise 17% from 2021 to 2025 but 13% once adjusted for that change (DfT, 2026a). In Southwark the injury-based flag appears only in 2025 while the adjustment changes nothing in any year, an inconsistency I could not resolve (author's own work)." },
    { h: "Power BI's AI features" },
    { fig: [{ src: "images/image5.jpg", label: "(a) Key Influencers" }, { src: "images/image6.jpg", label: "(b) Explain the increase, 2023 to 2024" }], cap: "Figure 4. Power BI's AI features run on Southwark's 4,839 collisions: (a) Key Influencers, where 25.3% of officer-attended collisions were KSI against 12.0% of self-reported ones; (b) \"Explain the increase\" on the rise from 194 to 215 KSI collisions (the panel's \"Total Collisions\" is filtered to KSI), by reporting route, one of the ten breakdowns it offered. Power BI Desktop, 4 December 2026 (author's own screenshots)." },
    { fig: [{ src: "images/image7.jpg", label: "(a) Forecast for 2026" }, { src: "images/image8.jpg", label: "(b) Back-test, 2025 hidden" }], cap: "Figure 5. Power BI's built-in forecast of monthly KSI collisions in Southwark, with its 95% band: (a) forecast for 2026, 183 in total; (b) back-test using the \"Ignore the last\" setting with 2025 hidden, where the forecast totals 224 against an actual 204. Its mean absolute error was 3.5 a month, against 3.0 for repeating 2024's monthly average and 5.25 for repeating each month of 2024 (author's own screenshots and calculation)." },
    { h: "Critical evaluation" },
    { p: "Both indicators measure collision reporting and not road conditions. In officer-attended crashes, KSI rates grew from 22.4% to 26.7% while in self-reported crashes they rose from 9.2% to 15.3%. Nevertheless, police underreporting makes the data unreliable (DfT, 2026c; Elvik and Mysen, 1999). Furthermore, the dashboard indicates potential causes yet fails to distinguish patterns from random factors. The forecast has overestimated the 2025 numbers by 10%, proving the importance of human discretion and awareness of automation bias (Agrawal, Gans and Goldfarb, 2018; Parasuraman and Manzey, 2010)." },
    { p: "In general, the dashboard uses severity rather than exposure-related indicators. The increase in Southwark is significant (z = 2.7), while the afternoon peak stems from collision numbers. Power BI is a useful and easy-to-use tool for councils." },
    { h: "Conclusion" },
    { p: "Power BI's AI features turned a dashboard into a sharper question: is Southwark's rise in serious collisions on the road, or in how they are reported? They could not answer it, and the forecast was no better than last year's average. I would deploy the dashboard, show forecasts as ranges, ask the police to audit how severity is recorded, and keep a named officer accountable." }
  ]
},
{
  title: "Entry 2: The Air Canada chatbot ruling",
  bg: "#1e3a5f url('images/air-canada.jpg') center 62%/cover no-repeat",
  thumbClass: "story chat-cover",
  credit: { title: "Air Canada Boeing 787 Dreamliner Departing Toronto Pearson (YYZ) Heading West", by: "Wiki.cullin", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Air_Canada_Boeing_787_Dreamliner_Departing_Toronto_Pearson_(YYZ)_Heading_West.jpg" },
  thumb: `<div class="chat">
      <div class="msg bot"><small>Airline chatbot</small>You can claim the bereavement fare within 90 days of buying your ticket.</div>
      <div class="msg user">Great, I'll book the full fare now and claim later.</div>
    </div>
    <span class="verdict">Tribunal: airline liable for its chatbot</span>`,
  tags: ["Case analysis", "AI ethics", "AI4People", "Governance", "Customer service AI", "Moffatt v. Air Canada"],
  short: "Analysis of the tribunal case 'Moffatt v. Air Canada' (2024): what a chatbot's wrong refund advice means for business performance, ethics and accountability, mapped to the five AI4People principles.",
  badge: "Case-based analysis · 399 words",
  blocks: [
    { h: "Introduction" },
    { p: "Air Canada's chatbot told the distressed customer, that a bereavement discount could be used after the trip. Air Canada's policy was contrary to this. The following analysis deals with the tribunal case of 'Moffatt v. Air Canada' (2024) for business performance and ethics." },
    { h: "Analysis" },
    { p: "Moffatt took fully priced flights following the advice of the chatbot, but Air Canada did not accept any refund request (Figure 6). During the tribunal proceedings, Air Canada disclaimed responsibility regarding the chatbot's remarks and treated the chatbot as a different entity legally speaking. This move of Air Canada was termed as \"remarkable submission\" by the tribunal which ruled that Air Canada had not exercised due diligence to maintain the accuracy of its chatbot (Moffatt v. Air Canada, 2024, paras. 27–28, 32)." },
    { timeline: [
      ["November 2022", "The chatbot says a bereavement fare can be claimed within 90 days."],
      ["Booking", "Moffatt buys full-price flights, relying on that answer."],
      ["Claim refused", "Air Canada points to a policy page that says the opposite and offers a CA$200 coupon."],
      ["14 February 2024", "The tribunal finds negligent misrepresentation and awards CA$812.02."],
      ["16 February 2024", "Reporters find no chatbot on the website (Belanger, 2024); Air Canada reports record revenue (Air Canada, 2024)."]
    ], cap: "Figure 6. Sequence of events in 'Moffatt v. Air Canada' (author's own summary of the tribunal decision, Belanger, 2024, and Air Canada, 2024)." },
    { p: "There was no explanation for why the chatbot made that mistake. Retrieval of a rule is the most straightforward task for automation as per Huang & Rust (2018), but even then, the chatbot made that mistake, and the telephone operator did not retrieve that rule too (para. 19). It was an issue of governance because nobody checked the information being provided through either channel." },
    { h: "Critical evaluation" },
    { p: "The chatbot of Air Canada was removed two days after the ruling was made even though the firm had already invested in customer service AI (Belanger, 2024). The CA$812.02 award would not cause any financial loss to Air Canada since it had earned CA$21.8 billion in that year (Air Canada, 2024), however, the international media might have impacted its reputation (Yagoda, 2024). There is a study suggesting that customers blame the companies for their wrongdoings and not the service robot (Belanche et al., 2020). This implies that chatbots require appropriate supervision from humans." },
    { p: "AI must be transparent and responsible from the ethical point of view (Floridi et al., 2018). Air Canada did not accept its responsibilities and shifted the burden of the erroneous information on its customers." },
    { table: {
      head: ["Failure", "Performance implication", "Ethical principle (Floridi et al., 2018)", "Control needed"],
      rows: [
        ["Chatbot contradicted official policy", "Refund claim, tribunal costs", "Non-maleficence: avoid harm", "Single source of policy content, pre-launch testing"],
        ["Sensitive query handled by a chatbot", "Poor experience at an emotional moment", "Beneficence: promote well-being", "Trained human hand-off for bereavement and complaints"],
        ["Customer decided on false information", "Sale made on terms the airline would not honour", "Autonomy: informed choice", "Link every answer to the policy page it relies on"],
        ["Customer left to check the chatbot against the policy page", "Complaint escalated to a tribunal", "Justice: fair share of burdens", "Honour the chatbot's answers by default, up to a set value"],
        ["Liability denied", "International publicity, chatbot apparently withdrawn", "Explicability: accountability", "Named owner, fast goodwill refunds"]
      ] }, cap: "Table 1. Failures in the Air Canada case mapped to performance implications, the five AI4People principles and controls (author's own analysis)." },
    { h: "Conclusion" },
    { p: "AI application in the case does not transfer accountability to someone else. The organisations must consider a chatbot an official of the company and make sure that there is a single source of information regarding the policies, pre-test the system before its implementation, and escalate all complex questions to humans. Air Canada provided its customer with CA$200 voucher; returning the balance of CA$650.88 would most likely prevent the compensation." }
  ]
},
{
  title: "Entry 3: AI-powered visualisation in retail",
  bg: "#3f3a33 url('images/living-room.jpg') center 72%/cover no-repeat",
  thumbClass: "story ar-cover",
  thumb: `<div class="ar-frame"></div>
    <span class="cover-chip">AI room visualisation</span>
    <div class="ar-pin"><i></i><span>3D sofa placed<small>true to scale</small></span></div>
    <div class="ar-steps"><span>Scan</span><span>Erase</span><span class="on">Place</span><span>Decide</span></div>`,
  credit: { title: "Modern living room with stylish furniture and a view of the outdoors in a cozy apartment setting", by: "Shixart1985", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg" },
  tags: ["Digital strategy", "IKEA Kreativ", "SWOT analysis", "Barney's VRIN tests", "Retail AI", "Privacy", "Technology Acceptance Model"],
  short: "A strategy insight on AI-powered room visualisation in retail, using IKEA Kreativ: how it works, where each step adds risk, a SWOT matrix and Barney's four tests of sustained advantage.",
  badge: "Digital strategy insight · 399 words",
  blocks: [
    { h: "Introduction" },
    { p: "The application of artificial intelligence in the retail industry is now moving towards the point of purchase. With the use of AI-powered visualization technology, consumers can redesign their spaces and view product samples even before buying them. This article discusses the trend using IKEA Kreativ as an example." },
    { h: "Trend analysis" },
    { p: "The IKEA Kreativ app uses computer vision technology as well as 3D modelling to scan the room, get rid of all the furniture in it, and then add models of products to it (IKEA, 2022). This is similar to how the already mentioned IKEA Place app (Ozturkcan, 2021) operates in that it solves one problem." },
    { steps: [
      ["1 · Scan", "A phone captures the room and its dimensions.", "Risk: images of the home are stored."],
      ["2 · Erase", "Computer vision removes the existing furniture.", "Risk: errors distort the scene."],
      ["3 · Place", "True-to-scale 3D products are added.", "Risk: colour and size must be accurate."],
      ["4 · Decide", "The customer judges fit before buying.", "Risk: touch and comfort stay unknown."]
    ], cap: "Figure 7. How IKEA Kreativ works and where each step adds risk (author's own diagram, based on IKEA, 2022)." },
    { p: "The augmented reality technology, which is the most studied, helps to make the decision-making process easier for the customer, but not as much as for the privacy-oriented customers (Hilken et al., 2017). Impact on the sales of the augmented reality-based app that is used for the cosmetics industry was insignificant, but bigger for the more expensive and unpopular items (Tan, Chandukala and Reddy, 2022); this can be true for the furniture industry as well, but this technology is still not tested there. According to the Technology Acceptance Model (Davis, 1989), Kreativ will be useful; its easiness of use remains questionable. My personal test does not prove anything here (Figure 8): the predefined rooms remove the need to scan, but all the five added products require their repositioning right away." },
    { fig: [{ src: "images/image9.jpg" }], cap: "Figure 8. My test of IKEA Kreativ on 29 November 2026. In five trials in a ready-made room (a bookcase, a shelving unit, two sofas and a TV bench) every item was auto-placed with the prompt \"you might want to move it to a better spot\"; the first, a BILLY bookcase, is shown. The prompt may appear for every added item; I did not test moving items or scanning, which requires the phone app (author's own screenshot of ikea.com/us; interface © Inter IKEA Systems B.V.)." },
    { h: "Critical evaluation" },
    { p: "The opportunity is real but conditional (Figure 9): its strengths are owned assets, while its threats grow from the room data that creates value. Visualisation cannot convey texture or comfort, which matter to shoppers with a high need for touch (Peck and Childers, 2003). Kreativ's costs include 3D modelling of the catalogue, staff retraining, and securing room scans, personal data once linked to an account (Information Commissioner's Office, 2023)." },
    { swot: [
      ["Internal · helpful", "Strengths", ["Owned capability: Geomagical Labs, acquired in 2020", "Reduces product uncertainty at scale", "Generates customer behaviour data"]],
      ["Internal · harmful", "Weaknesses", ["Visual only, with no touch or comfort", "Dependence on scan, colour and dimension accuracy", "High cost of 3D models for a full catalogue", "Staff retraining as roles shift to design advice", "Dependence on customers' devices and app platforms"]],
      ["External · helpful", "Opportunities", ["Online furniture shoppers still face high uncertainty", "Generative AI maturing into personalised design advice", "Sector-wide generative AI value: a ceiling, not a visualisation forecast (Chui et al., 2023)"]],
      ["External · harmful", "Threats", ["Privacy and data-security duties for room images (Information Commissioner's Office, 2023)", "Imitation by rivals such as Wayfair's Decorify and Muse (Wayfair, 2023; 2025)", "Marking duties for AI-generated or manipulated images, now in application, if Kreativ's renders fall in scope (Regulation (EU) 2024/1689, 2024, art. 50(2))"]]
    ], cap: "Figure 9. SWOT matrix for IKEA's AI-powered visualisation (author's own analysis)." },
    { p: "Table 2 applies Barney's (1991) four tests of sustained advantage: Kreativ passes the first, value, and fails the last, substitution, because rivals' showrooms and swatches reduce the same uncertainty without it. Ingka Group, IKEA's largest franchisee, bought Geomagical Labs rather than licensing a tool (Ingka Group, 2020), yet Wayfair (2023) piloted generative restyling and has since built on it (Wayfair, 2025). IKEA resembles what Ruokonen and Ritala (2024) call an asset augmenter, an incumbent turning existing assets into an AI advantage: its edge lies in the catalogue, stores and usage data around the model (Iansiti and Lakhani, 2020)." },
    { table: {
      head: ["Test (Barney, 1991)", "Applied to IKEA Kreativ", "Verdict"],
      rows: [
        ["Valuable", "Reduces uncertainty for bulky, hard-to-return products", "Yes"],
        ["Rare", "Novel in 2022; Wayfair piloted generative room restyling in 2023 and built on it with Muse in 2025 (Wayfair, 2023; 2025), and the underlying models can be rented (Khan, 2026)", "Eroding"],
        ["Hard to imitate", "Software can be copied; the 3D catalogue and usage data are harder (Iansiti and Lakhani, 2020)", "Partly"],
        ["Hard to substitute", "Rivals' showrooms and swatches reduce the same uncertainty without the tool", "No"],
        ["Overall", "A temporary advantage from the tool; a sustained one only from the data and workflows around it, and substitutes cap even that", ""]
      ] }, cap: "Table 2. Barney's (1991) four tests of sustained advantage applied to IKEA Kreativ (author's own analysis)." },
    { h: "Conclusion" },
    { p: "For IKEA, visualisation is most valuable where product uncertainty is high, but it is an enabler, not a strategy. It should be paired with IKEA's own showrooms and swatches, fed by its own catalogue and usage data, judged on returns and conversion, not engagement, and protected by privacy safeguards." }
  ]
}
];

/* Reflective summary: shown as a plain text section below the projects, not as a card */
const reflection = {
  title: "From accurate models to accountable systems",
  blocks: [
    { h: "How my understanding evolved" },
    { compare: ["Before the module", "\"Is the model accurate?\"", "After the module", "\"Is this system useful, fair and accountable?\""], cap: "Figure 10. How my guiding question changed over the module (author's own)." },
    { p: "As a data analyst, my earlier work, from a logistic regression model on diabetes data to Power BI dashboards, had taught me to judge a model by its accuracy and a dashboard by its clarity. I assumed that if the analysis was right, good decisions would follow." },
    { p: "Two module sessions unsettled that assumption. In the Week 2 lectorial I stress-tested a generative AI marketing strategy for a campus coffee shop. I expected invented sources; instead every source was real, but two were applied to contexts where they did not transfer, and the strategy optimised engagement while ignoring the university's duty of care. My accuracy test could not detect advice that was well sourced and still wrong. Then, on 4 November, Khan (2026) argued that every firm can rent the same model, so advantage lies in data, workflows and people. That matched my experience. In my fatigue-detection work for Transport for London, my analysis changed a decision that accountable managers then took: automation and augmentation intertwined (Raisch and Krakowski, 2021)." },
    { p: "This portfolio bore that out: Power BI's AI described how collisions were recorded, not why they happened (Entry 1), Air Canada's chatbot failed on governance (Entry 2), and Kreativ's edge lay in IKEA's data (Entry 3). Accuracy is necessary, not sufficient." },
    { h: "Ethical and societal insights" },
    { p: "First, accountability cannot be delegated to a system. Second, bias enters through ordinary analytical choices. Obermeyer et al. (2019) showed that a US healthcare algorithm underestimated Black patients' needs because it used cost as a proxy for illness. This was uncomfortable to read. My diabetes model reported an accuracy score and a confusion matrix, but I never asked who would bear the cost of a missed diagnosis. Third, privacy: a helpful tool still turns images of someone's home into personal data once linked to an account (Entry 3). Fourth, what goes unreported goes uncounted (Entry 1)." },
    { p: "I had treated ethics as a compliance check at the end of a project. Mapping Air Canada's failures to Floridi et al.'s (2018) principles showed me that most were design decisions made before launch." },
    { h: "Applying this in my professional future" },
    { p: "I plan to work as a data and business analyst improving UK customer experience." },
    { ul: [
      "<b>Document my dashboards.</b> By 31 January 2027 my STATS19 dashboard, and each one after it, will carry a one-page card stating its data source, limits and recording caveats, adapting model cards (Mitchell et al., 2019). <i>Test: a colleague can name two things it cannot tell them.</i>",
      "<b>Verify before I rely.</b> From 1 January 2027 I will run the Week 2 stress test on every AI-assisted output I submit or send to a client, because people working beyond an AI tool's capability are less often correct (Dell'Acqua et al., 2026). <i>Test: a dated check log, reviewed on 31 March 2027.</i>",
      "<b>Research responsibly.</b> Before my IKEA Kreativ survey is finalised, I will add measures of trust and privacy concern. <i>Test: one hypothesis predicts a negative effect, such as privacy concern lowering intention to use.</i>"
    ] },
    { h: "Closing" },
    { p: "The module has moved my attention from the accuracy of a model to the accountability of the system around it. I cannot yet claim to practise this; the three tests above are how I will find out." },
    { h: "Statement on the use of generative AI" },
    { p: "I used a generative AI assistant (Claude, Anthropic) extensively in producing this portfolio: to draft and edit the text, design the page, run Power BI's AI features on my STATS19 report and check its figures against the data, run the IKEA Kreativ test, and check sources. I directed the work, reviewed it and take responsibility for its content." }
  ]
};
