// NYMO Clinical Homecare: site settings, menus, page data and approved copy.
// Homepage copy is from the handover brief, word for word. Inner pages are written from the brief's sitemap
// and feature notes until their own copy arrives (brief: "Copy for the other 14 pages follows separately").
// Content rules (brief): software only, never a homecare service or a pharmacy. Never name a medicine, a brand or a
// drug company; medicines in the screens have made-up names. Say "patient", "homecare provider", "referring hospital"
// and "supply cycle". NYMO helps keep the records the standards ask for; it never makes anyone compliant or approved.
// `npm run check:words` tests all of this.
import type { PhotoRef } from "@/components/site/Photo";
import type { IconName } from "@/components/core/icons";

export type Card = { icon?: IconName; t: string; p: string; l: [string, string]; img?: PhotoRef };
export type Feature = [icon: IconName, title: string, text: string];
export type NavItem = [label: string, href: string, desc: string];
/** steps: the menu shows small step numbers, 1 to 6 (brief: part of the supply-cycle line) */
export type NavGroup = { id: string; label: string; steps?: true; promo: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type MockName =
  | "today" | "journey" | "bench" | "register" | "referral" | "due" | "remind" | "checks" | "release" | "stock" | "consignment"
  | "coldchain" | "round" | "portals" | "visits" | "kpis" | "events" | "pmr" | "rx" | "audit" | "ai";
export type Block = { h2: string; p: string[]; ticks?: string[]; callout?: string; mock: MockName };
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string; step: number;
  main: Block; features: { h2: string; items: Feature[] }; second?: Block; related: string[]; faqs: number[];
};

export const SITE = {
  name: "NYMO Clinical Homecare",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://homecare.nymoclinic.co.uk",
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  topline: "For clinical homecare providers and specialist pharmacies",
  strap: "Connected software for clinical homecare, specialist dispensing and medication supply.",
  notice: "NYMO provides software to homecare providers and pharmacies. We do not supply, dispense or deliver medicines. If you receive medicines at home, please contact your homecare provider or hospital team about your treatment or delivery.",
};

// Footer column 5. No link yet = the site is not confirmed as live, so there is never a dead link.
export const SUITE: [string, string | null][] = [
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
  ["NYMO Neurology", null],
  ["NYMO Pain Management", null],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];

// Header menu, in the order the brief sets
export const NAV: NavGroup[] = [
  {
    id: "workflows", label: "Workflows", steps: true,
    promo: { title: "One line, six stops", text: "Follow a patient from the hospital’s referral to the nurse at their door, on one record.", href: "/clinical-homecare-management-software/", cta: "Follow the journey" },
    items: [
      ["Patient onboarding", "/patient-onboarding/", "Referrals, registration, consent and welcome calls"],
      ["Prescription and supply cycles", "/prescription-supply-cycles/", "Repeat prescriptions, reorder dates and supply tracking"],
      ["Specialist dispensing", "/specialist-dispensing/", "Clinical checks, labelling, accuracy checks and release"],
      ["Inventory and consignment stock", "/inventory-consignment-stock/", "Batches, expiry dates and stock owned by others"],
      ["Delivery and cold chain", "/delivery-cold-chain/", "Booking, temperature records and proof of delivery"],
      ["Nursing coordination", "/homecare-nursing/", "Nurse visits, training, infusions and visit notes"],
    ],
  },
  {
    id: "platform", label: "Platform",
    promo: { title: "One record for every team", text: "Pharmacy, nursing, delivery and office staff work from the same patient record.", href: "/clinical-homecare-management-software/", cta: "Explore the platform" },
    items: [
      ["Homecare management software", "/clinical-homecare-management-software/", "The whole platform, from referral to reporting"],
      ["Homecare pharmacy software", "/clinical-homecare-pharmacy-software/", "For homecare pharmacies and dispensing teams"],
      ["Patient and hospital portals", "/patient-hospital-portals/", "What patients and hospital teams can see and do"],
      ["Reporting and audit trails", "/reporting-audit-trails/", "KPIs, incidents, interventions and audit history"],
      ["NYMO PMR and prescribing", "/nymo-pmr-prescribing/", "How dispensing, prescribing and NHS services connect"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// FAQs. 0-9: brief section 14, in order (the homepage shows these). 10 on: product pages only.
// Answers may contain links (trusted copy).
export const HOME_FAQS = 10;
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is NYMO Clinical Homecare?", "It is software for UK clinical homecare providers and specialist pharmacies. It covers onboarding, prescriptions, dispensing, stock, delivery, nursing and reporting."],
  ["Does NYMO supply or deliver medicines?", "No. NYMO provides software only. Your organisation supplies, dispenses and delivers medicines."],
  ["Can it track refrigerated deliveries?", "Yes. You can record temperature data and proof of delivery against each delivery."],
  ["Can it manage consignment stock?", "Yes. You can hold stock owned by others separately and report on its use."],
  ["Can hospitals send referrals and see progress?", "Yes. The hospital portal lets teams refer, see supply status and receive reports for their own patients."],
  ["Does it support the national homecare KPIs?", "NYMO records the events behind them, such as referral dates, delivery outcomes and incidents, so you can report against them."],
  ["Does it connect to NHS systems?", "NYMO connects to NHS services including EPS and the NHS Spine. Ask us about the connections your service needs."],
  ["Can it handle nurse visits?", "Yes. You can schedule visits, record notes and keep them with the patient record."],
  ["How is data protected?", "Data is held in the UK, access is controlled by role and partner, and activity is recorded in an audit trail. Our <a href=\"/security-compliance-integrations/\">security page</a> lists our current assurance."],
  ["How much does it cost?", "The price depends on your patient numbers, sites and the features you need. <a href=\"/book-a-demo/\" data-intent=\"quote\">Request a quote</a> and we will explain the options."],
  // product pages
  ["Can we keep our own referral and registration forms?", "Yes. We set up your forms, consent wording and welcome call questions with you before you go live. Each referring hospital can have its own version."],
  ["What happens when a prescription is close to running out?", "NYMO shows it on the due list, with the date of the last supply it covers. Your team can send a reminder to the referring hospital, and the reminder stays on the record."],
  ["Who makes the clinical check?", "Your pharmacist does. NYMO shows the information they need, records their decision and stops the item moving on until the check is complete."],
  ["What happens if a temperature reading is outside the range?", "The delivery is flagged in words and with an icon, and it waits for a named person in your team to review it. NYMO records what they decide. The decision itself stays with your pharmacist."],
  ["Can one hospital see another hospital’s patients?", "No. Each hospital or partner sees only its own patients and reports."],
  ["Does the AI make clinical decisions?", "No. NYMO Smart AI drafts summaries from visit notes and call records. It does not make clinical or dispensing decisions, and nothing is saved or shared until a clinician approves it."],
  ["Can we move our existing patients across?", "Yes. We help import patient and prescription data, and plan the switch around your delivery dates so that nobody’s supply is interrupted by the move."],
  ["Does using NYMO make us compliant?", "No software can do that. NYMO helps you keep the records that the RPS Professional Standards for Homecare Services and the national homecare KPIs ask for. How your service meets them is down to your team."],
  ["Can patients change a delivery date themselves?", "Yes, if you allow it. You choose which dates to offer, and your team sees the change straight away."],
  ["Can different teams see different things?", "Yes. Role-based permissions separate pharmacy, nursing, delivery and office staff, so each person sees what their job needs."],
];

/* The supply cycle (brief section 5): six numbered stops, each linking to its Workflows page. t and p are the brief's
   words. who = who does it; rec = what the patient's record gains at that stop. */
export const WORKFLOW: { t: string; p: string; href: string; icon: IconName; who: string; rec: string }[] = [
  { t: "Onboard", p: "Receive the referral, register the patient and record consent.", href: "/patient-onboarding/", icon: "user", who: "Patient services", rec: "Registered, with consent recorded" },
  { t: "Prescribe", p: "Track each prescription, its expiry and when the next one is needed.", href: "/prescription-supply-cycles/", icon: "doc", who: "Referring hospital", rec: "Prescription covers three more supplies" },
  { t: "Dispense", p: "Complete clinical and accuracy checks, then label and release.", href: "/specialist-dispensing/", icon: "clipboard", who: "Pharmacy team", rec: "Two checks by two people, released at 14:20" },
  { t: "Stock", p: "Pick from the right batch, including stock held for others.", href: "/inventory-consignment-stock/", icon: "box", who: "Stock team", rec: "Batch and expiry date kept with the supply" },
  { t: "Deliver", p: "Book the delivery, record temperatures and capture proof of delivery.", href: "/delivery-cold-chain/", icon: "van", who: "Your courier", rec: "Handed over at the door, readings in range" },
  { t: "Support", p: "Plan nurse visits and training, and record what happened.", href: "/homecare-nursing/", icon: "home", who: "Homecare nurse", rec: "Visit planned for the day after delivery" },
];

/* ---------- real-life photos ----------
   Brief: "Photos of pharmacy teams at work, delivery drivers at a front door, and nurses with patients at home".
   Avoid recognisable packs, spilled pills, syringes close up, ice, lorries and warehouses.
   Files: public/images, credits: public/images/CREDITS.md. A photo that is not there is left out. */
const PH = {
  platform: ["operations-team", "Four colleagues look at a screen together, two of them holding mugs"],
  pharmacy: ["pharmacy-team", "Two people in white coats and blue gloves work side by side at computers"],
  onboarding: ["welcome-call", "A person in a headset smiles at a desk, with colleagues on calls behind"],
  cycles: ["prescription-desk", "A person in a blue tunic smiles as they work at a computer"],
  dispensing: ["clean-room", "A person in protective clothing checks a tablet in a clean room"],
  stock: ["stock-check", "A person in a blue tunic reads a note between shelves of blue trays"],
  delivery: ["front-door-delivery", "A person signs a clipboard as a courier hands over boxes at the front door"],
  portals: ["patient-with-phone", "An older person smiles at a phone held by the person beside them"],
  nursing: ["nurse-and-patient", "A nurse in a blue tunic laughs with an older patient"],
  reporting: ["partner-review", "Three colleagues smile at a laptop during a meeting"],
  pmr: ["two-clinicians", "Two people in white coats talk through what is on their screens"],
  security: ["clinician-at-laptop", "A person in a white coat works at a laptop in a tidy office"],
  providers: ["service-desk", "Colleagues work at computers in a bright office with trees outside"],
  pharmacies: ["pharmacy-aisle", "A pharmacist in a white coat reads a label beside tall shelves"],
  supply: ["courier-on-foot", "A courier in a brown jacket carries boxes along a city street"],
  treatment: ["nurse-listening", "A nurse in a green tunic leans in and smiles at an older patient"],
  planning: ["planning-meeting", "Two colleagues smile across the table at a planning meeting"],
} satisfies Record<string, PhotoRef>;

export const HERO_PHOTO: PhotoRef = ["hero-home-visit", "A nurse in blue scrubs checks a patient’s blood pressure at the table in their home"];
export const HOME_PHOTO: PhotoRef = PH.planning;
export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  "/clinical-homecare-management-software/": PH.platform, "/clinical-homecare-pharmacy-software/": PH.pharmacy,
  "/patient-onboarding/": PH.onboarding, "/prescription-supply-cycles/": PH.cycles, "/specialist-dispensing/": PH.dispensing,
  "/inventory-consignment-stock/": PH.stock, "/delivery-cold-chain/": PH.delivery, "/patient-hospital-portals/": PH.portals,
  "/homecare-nursing/": PH.nursing, "/reporting-audit-trails/": PH.reporting, "/nymo-pmr-prescribing/": PH.pmr,
  "/security-compliance-integrations/": PH.security,
};

// Who we support (brief section 4): four equal cards, no icons
export const AUDIENCES: Card[] = [
  { t: "Clinical homecare providers", p: "Run full homecare services for NHS trusts and other partners from one system.", l: ["Homecare management software", "/clinical-homecare-management-software/"], img: PH.providers },
  { t: "Specialist pharmacies", p: "Dispense and check complex prescriptions with clear, recorded steps.", l: ["Homecare pharmacy software", "/clinical-homecare-pharmacy-software/"], img: PH.pharmacies },
  { t: "Medication supply companies", p: "Track stock, batches, expiry dates and consignment stock across sites.", l: ["Inventory and consignment stock", "/inventory-consignment-stock/"], img: PH.supply },
  { t: "Home-based treatment providers", p: "Plan nurse visits, training and treatments in patients’ homes.", l: ["Nursing coordination", "/homecare-nursing/"], img: PH.treatment },
];

// Platform features (brief section 6): six cards, each with one line icon
export const FEATURES: Card[] = [
  { icon: "user", t: "Patient onboarding", p: "Turn referrals into complete patient records, with consent and preferences.", l: ["Patient onboarding", "/patient-onboarding/"] },
  { icon: "repeat", t: "Supply cycle tracking", p: "See which patients need a new prescription or delivery, and when.", l: ["Prescription and supply cycles", "/prescription-supply-cycles/"] },
  { icon: "clipboard", t: "Specialist dispensing", p: "Record each check and who made it, from screening to release.", l: ["Specialist dispensing", "/specialist-dispensing/"] },
  { icon: "box", t: "Stock and consignment", p: "Track batches, expiry dates and stock that belongs to other organisations.", l: ["Inventory and consignment stock", "/inventory-consignment-stock/"] },
  { icon: "van", t: "Delivery and cold chain", p: "Plan deliveries and keep temperature and proof-of-delivery records.", l: ["Delivery and cold chain", "/delivery-cold-chain/"] },
  { icon: "home", t: "Nursing coordination", p: "Schedule nurse visits and keep visit notes with the patient record.", l: ["Nursing coordination", "/homecare-nursing/"] },
];

export const SECURITY: { t: string; p: string }[] = [
  { t: "Controlled access", p: "Role-based permissions separate pharmacy, nursing, delivery and office staff." },
  { t: "Separate partner views", p: "Each hospital or partner sees only its own patients and reports." },
  { t: "Full audit trail", p: "See who viewed, changed, checked or released each item, and when." },
  { t: "UK data hosting", p: "Data is held in secure UK cloud infrastructure and handled in line with UK GDPR." },
];

// Implementation (brief section 13)
export const SETUP: [title: string, text: string][] = [
  ["Plan", "We map your services, partners, sites and current supply cycles."],
  ["Configure", "We set up your workflows, stock locations, delivery rules and reports."],
  ["Move and train", "We help import patient and prescription data and train your teams."],
  ["Go live", "We plan the switch around delivery dates, with UK-based support on hand."],
];

// Trust strip (brief section 2): the marks alone, each linking to the Security page
export const TRUST: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129 clinical safety", "Independently penetration tested"];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO PMR", "Patient medication records and dispensing.", "PMR", true],
  ["NYMO prescribing", "Prescriptions linked to NHS services including EPS.", "Rx", true],
  ["NYMO Workforce", "Pharmacist and nurse registrations, training and competencies.", "Wf", false],
  ["NYMO Smart AI", "Notes and reports drafted for clinician approval.", "AI", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there). null = an NHS service or a standard, shown as
// text: the NHS identity may only be used with permission
export const INTEGRATIONS: [name: string, logo: string | null][] = [
  ["NHS Spine", null], ["EPS", null], ["FHIR-based connections", null], ["Google Calendar", "google-calendar"], ["Outlook", "outlook"],
  ["Xero", "xero"], ["QuickBooks", "quickbooks"],
];

export const PORTAL_PATIENT = ["Confirm or change delivery dates", "See upcoming nurse visits", "Send a message to the homecare team"];
export const PORTAL_HOSPITAL = ["Send referrals and prescriptions", "See each patient’s supply and delivery status", "Receive incident and intervention reports"];

/* Inner pages (sitemap 2-12). Built from the shared parts: short hero, problem, workflow with
   screens, feature cards, related pages, FAQs, final call to action.
   `step` = which stop on the supply-cycle line opens first. `mock` = which interactive screen. */
export const INNER: InnerPage[] = [
  {
    slug: "/clinical-homecare-management-software/", group: "Platform", h1: "Clinical homecare management software",
    title: "Clinical Homecare Management Software UK | NYMO",
    meta: "Clinical homecare management software for UK providers. Run referrals, prescriptions, dispensing, delivery, nursing and reporting on one record.",
    lead: "Referrals, prescriptions, dispensing, stock, delivery, nursing and reporting, on one record for each patient.",
    step: 0,
    main: {
      h2: "Know what today needs before the phone rings",
      p: ["A homecare service has hundreds of small deadlines running at once. A prescription to chase, a fridge parcel on the road, a nurse who needs the medicine to be there first. When each team keeps its own list, nobody sees the whole day.", "NYMO puts the day on one screen. Your team can see what is due, what is late and who has it, for every patient and every partner."],
      ticks: ["One list for pharmacy, delivery, nursing and office staff", "Late items shown first, with a named owner", "Every task opens the patient’s own record"],
      mock: "today",
    },
    features: {
      h2: "One platform for the whole service", items: [
        ["user", "Patients and partners", "Records for each patient, and settings for each referring hospital."],
        ["repeat", "Supply cycles", "Every patient’s next prescription, supply and visit, worked out in advance."],
        ["clipboard", "Pharmacy work", "Screening, labelling, checking and release, with each step recorded."],
        ["van", "Deliveries", "Booked dates, temperature records and proof of delivery in one place."],
        ["home", "Nursing", "Visits, training and notes, planned around the delivery."],
        ["chart", "Reporting", "KPIs and incident reports for each partner, from the work you have done."],
      ],
    },
    second: {
      h2: "Follow one patient the whole way", p: ["Choose any stop to see what happened, who did it and when. A colleague covering for the day can answer a patient’s question without ringing round four teams."],
      mock: "journey",
    },
    related: ["/clinical-homecare-pharmacy-software/", "/reporting-audit-trails/", "/pricing/"], faqs: [0, 1, 16, 9],
  },
  {
    slug: "/clinical-homecare-pharmacy-software/", group: "Platform", h1: "Clinical homecare pharmacy software",
    title: "Homecare Pharmacy Software for Dispensing Teams | NYMO",
    meta: "Homecare pharmacy software for UK specialist pharmacies. Screen, label, check and release complex prescriptions with every step recorded by name.",
    lead: "For homecare pharmacies and dispensing teams who handle complex prescriptions at volume.",
    step: 2,
    main: {
      h2: "A clear bench, and a clear next item",
      p: ["Homecare dispensing is planned work, but it rarely feels like it. Urgent items jump the queue, a query holds up a supply and the van leaves at four.", "NYMO orders the day’s work by delivery date. Pharmacists see what needs a clinical check, technicians see what is ready to assemble, and nothing leaves without its release."],
      ticks: ["Work ordered by when the patient needs it", "Queries held apart, with the reason and an owner", "Names and times on every check"],
      mock: "bench",
    },
    features: {
      h2: "Made for specialist pharmacies", items: [
        ["doc", "Prescription intake", "Paper and electronic prescriptions arrive in one queue."],
        ["search", "Clinical screening", "The patient’s history sits beside the prescription being checked."],
        ["clipboard", "Assembly and labels", "Labels come from the checked prescription, so nobody types them again."],
        ["shield", "Accuracy checks", "A second person confirms the item, the label and the batch."],
        ["box", "Batch records", "Batch and expiry details stay with every supply you release."],
        ["chat", "Interventions", "Record what you queried, who you spoke to and what changed."],
      ],
    },
    second: {
      h2: "Prescriptions and dispensing, side by side", p: ["NYMO PMR keeps the medication record next to the prescription that started it. Your team can see what was supplied last time before they prepare the next one."],
      mock: "pmr",
    },
    related: ["/specialist-dispensing/", "/nymo-pmr-prescribing/", "/inventory-consignment-stock/"], faqs: [12, 3, 6, 9],
  },
  {
    slug: "/patient-onboarding/", group: "Workflows", h1: "Patient onboarding and management",
    title: "Patient Onboarding for Clinical Homecare | NYMO",
    meta: "Patient onboarding software for clinical homecare: receive hospital referrals, register patients, record consent and make every welcome call count.",
    lead: "Referrals, registration, consent and welcome calls, so a new patient’s first supply arrives when it should.",
    step: 0,
    main: {
      h2: "A good start, without chasing for details",
      p: ["Most first deliveries are late for an ordinary reason. A phone number is missing, nobody asked about the fridge, or the consent form is in someone’s inbox.", "NYMO checks each referral as it arrives and shows what is missing. The hospital can add it from the portal, and your team can move on to the welcome call."],
      ticks: ["Missing details shown the moment a referral arrives", "Consent recorded with a date and a name", "Turnaround counted from referral to first supply"],
      mock: "referral",
    },
    features: {
      h2: "Everything you need before the first supply", items: [
        ["mail", "Hospital referrals", "From the portal or by secure message, all in one queue."],
        ["form", "Registration", "Contact details, delivery address and the people who can take a delivery."],
        ["shield", "Consent", "What the patient agreed to, when, and how they told you."],
        ["phone", "Welcome calls", "A short set of questions, with the answers saved to the record."],
        ["calendar", "Preferences", "Best days, safe places, access notes and how to get in touch."],
        ["history", "Changes over time", "A new address or a treatment break, with the history kept."],
      ],
    },
    second: {
      h2: "The questions that prevent a missed delivery", p: ["Is there space in the fridge? Who can sign for a parcel? Which day is never any good? Ask once on the welcome call, and the answers follow the patient through every supply."],
      mock: "register",
    },
    related: ["/prescription-supply-cycles/", "/patient-hospital-portals/", "/homecare-nursing/"], faqs: [4, 10, 16, 8],
  },
  {
    slug: "/prescription-supply-cycles/", group: "Workflows", h1: "Prescription and medication supply cycles",
    title: "Prescription and Supply Cycle Tracking Software | NYMO",
    meta: "Homecare medicines management software that tracks repeat prescriptions, expiry and reorder dates, so every supply is planned in good time.",
    lead: "Repeat prescriptions, reorder dates and supply tracking for every patient on your service.",
    step: 1,
    main: {
      h2: "See the gap before the patient does",
      p: ["A prescription can cover six months of treatment and still run out on a Friday that nobody noticed. By then the hospital clinic is closed and your team is arranging an urgent supply.", "NYMO looks ahead. It works out when each prescription ends and when the next supply is due, and lists the patients who need attention first."],
      ticks: ["Expiry and reorder dates worked out for each patient", "Due and late always shown in words", "Every reminder saved with a time and a name"],
      mock: "due",
    },
    features: {
      h2: "Supply that stays a step ahead", items: [
        ["repeat", "Repeat supplies", "Each cycle sets the date for the next one."],
        ["calendar", "Reorder dates", "Allow for the hospital’s turnaround as well as your own."],
        ["alert", "Early warnings", "Prescriptions close to running out move to the top of the list."],
        ["mail", "Hospital reminders", "Ask for the next prescription in good time, and track the reply."],
        ["user", "Stock at home", "Record what the patient has left before you send more."],
        ["history", "Treatment breaks", "Pause a cycle, note the reason and restart it on the right date."],
      ],
    },
    second: {
      h2: "Remind the referring hospital in good time", p: ["Choose how early each hospital likes to hear from you. The first reminder goes out on time, and anything without a reply comes back to your team."],
      mock: "remind",
    },
    related: ["/specialist-dispensing/", "/patient-hospital-portals/", "/nymo-pmr-prescribing/"], faqs: [11, 4, 6, 16],
  },
  {
    slug: "/specialist-dispensing/", group: "Workflows", h1: "Specialist dispensing workflows",
    title: "Specialist Dispensing Workflow Software | NYMO",
    meta: "Specialist dispensing software for homecare pharmacies: clinical checks, labelling, accuracy checks and release, each with a name and a time.",
    lead: "Clinical checks, labelling, accuracy checks and release, each with a name and a time.",
    step: 2,
    main: {
      h2: "Every check made, and shown to be made",
      p: ["Homecare prescriptions are complex and the supply may last for weeks. If something is questioned later, “we always check that” is not an answer.", "NYMO records each step as it happens. An item cannot be released until the clinical check and the accuracy check are both complete, and the two are made by different people."],
      ticks: ["Clinical check by a pharmacist", "Accuracy check by a second person", "Release held until both are done"],
      callout: "Your pharmacists make the decisions. NYMO keeps the order of the steps and the record of who did what.",
      mock: "checks",
    },
    features: {
      h2: "Calm, repeatable steps", items: [
        ["search", "Clinical check", "Treatment history, allergies and the last supply on one screen."],
        ["alert", "Queries", "Put an item on hold, say why and see who is dealing with it."],
        ["doc", "Labels", "Printed from the checked prescription, with the batch recorded."],
        ["box", "Items that go together", "Equipment and sundries listed with the medicine they belong to."],
        ["shield", "Release", "The final step, open only when every check is complete."],
        ["history", "A lasting record", "Look back at any supply and see each step in order."],
      ],
    },
    second: {
      h2: "Released to the right delivery", p: ["When an item is released it joins the patient’s booked delivery, with its storage needs attached. The dispatch bench can see what is ready and what is still waiting."],
      mock: "release",
    },
    related: ["/inventory-consignment-stock/", "/delivery-cold-chain/", "/clinical-homecare-pharmacy-software/"], faqs: [12, 19, 3, 17],
  },
  {
    slug: "/inventory-consignment-stock/", group: "Workflows", h1: "Inventory and consignment stock",
    title: "Homecare Inventory and Consignment Stock | NYMO",
    meta: "Inventory and consignment stock software for homecare pharmacies. Track stock levels, batches and expiry dates, and keep partners’ stock apart.",
    lead: "Stock levels, batches and expiry dates, with stock that belongs to others kept apart.",
    step: 3,
    main: {
      h2: "The right batch, from the right owner",
      p: ["Some of the stock on your shelves is yours. Some belongs to a hospital or another partner, and has to be counted, used and reported separately. A spreadsheet will let you pick from the wrong one.", "NYMO holds each owner’s stock in its own place. When your team picks an item, it shows the batch to use, and who that batch belongs to."],
      ticks: ["Your stock and consignment stock never mixed", "Shortest expiry offered first", "Batch recorded against each patient’s supply"],
      mock: "stock",
    },
    features: {
      h2: "Know what you hold, and for whom", items: [
        ["box", "Batch and expiry", "Recorded when stock arrives and kept through to the patient."],
        ["users", "Owners", "Each partner’s stock has its own count and its own report."],
        ["alert", "Short dates", "Stock close to expiry shown early enough to use it."],
        ["repeat", "Reorder levels", "Low stock appears on the list before it becomes a problem."],
        ["search", "Batch search", "Find every supply that used a batch, in one search."],
        ["clinic", "More than one site", "See what each site and fridge holds, and move stock between them."],
      ],
    },
    second: {
      h2: "Show each partner what was used", p: ["Consignment stock needs a clear account: what arrived, what was used and what is left. NYMO builds it from the supplies you released, so there is no month-end count to reconcile by hand."],
      mock: "consignment",
    },
    related: ["/specialist-dispensing/", "/reporting-audit-trails/", "/delivery-cold-chain/"], faqs: [3, 14, 19, 9],
  },
  {
    slug: "/delivery-cold-chain/", group: "Workflows", h1: "Medication delivery and cold chain management",
    title: "Medication Delivery and Cold Chain Software | NYMO",
    meta: "Medication delivery and cold chain software for homecare providers. Book deliveries, record temperatures and keep proof of delivery on file.",
    lead: "Delivery booking, temperature records and proof of delivery, kept with the patient’s supply history.",
    step: 4,
    main: {
      h2: "Know where it has been, not just that it arrived",
      p: ["A refrigerated medicine can reach the right door on the right day and still raise a question. Was it kept in range? Who took it in? Those answers often sit with the courier, in another system.", "NYMO keeps them with the delivery. Temperature data, handover time and proof of delivery are recorded against the patient’s supply, where your pharmacist can find them."],
      ticks: ["Readings outside the range on the label flagged for review", "Proof of delivery with a name and a time", "The record kept with the patient’s supply history"],
      callout: "NYMO records and flags. Whether a medicine is still suitable to use is a decision for your pharmacist.",
      mock: "coldchain",
    },
    features: {
      h2: "From dispatch bench to front door", items: [
        ["calendar", "Booking", "Offer dates that suit the patient and your delivery rules."],
        ["temp", "Temperature data", "Readings held against each refrigerated delivery."],
        ["alert", "Out of range", "Flagged in words, with a named person to review it."],
        ["pen", "Proof of delivery", "Who took it in, when, and how it was handed over."],
        ["repeat", "Failed deliveries", "Record the reason and book the next attempt at once."],
        ["box", "Returns and waste", "Note what comes back, and what happens to it."],
      ],
    },
    second: {
      h2: "See the day’s deliveries as they happen", p: ["Your team can see what has been delivered, what is on its way and who was not at home. If a delivery fails, the patient gets a call from you before they need to ring."],
      mock: "round",
    },
    related: ["/homecare-nursing/", "/patient-hospital-portals/", "/inventory-consignment-stock/"], faqs: [2, 13, 18, 1],
  },
  {
    slug: "/patient-hospital-portals/", group: "Platform", h1: "Patient and hospital portals",
    title: "Patient and Hospital Portals for Homecare | NYMO",
    meta: "Patient and hospital portals for clinical homecare. Patients confirm deliveries and message your team. Hospitals refer and follow supply status.",
    lead: "What patients and hospital teams can see and do for themselves, without phoning your office.",
    step: 0,
    main: {
      h2: "Answer the question before it is asked",
      p: ["“When is my delivery?” and “Has our patient started yet?” are fair questions. They also fill a homecare team’s phone lines every morning.", "Give each group its own secure place to look. Patients see their next delivery and visit. Hospital teams see the status of the patients they referred."],
      ticks: ["A simple view that works well on a phone", "Each hospital sees only its own patients", "Messages kept with the patient record"],
      mock: "portals",
    },
    features: {
      h2: "Helpful to them, lighter work for you", items: [
        ["calendar", "Delivery dates", "Patients confirm or change a date from the choices you offer."],
        ["home", "Nurse visits", "The next visit, who is coming and what to have ready."],
        ["chat", "Messages", "Questions reach the right team and stay on the record."],
        ["mail", "Hospital referrals", "Send a referral or a prescription, and see what is missing."],
        ["pulse", "Supply status", "Where each patient is in their supply cycle, at a glance."],
        ["chart", "Partner reports", "Incident and intervention reports, ready for that hospital."],
      ],
    },
    second: {
      h2: "Referrals that arrive complete", p: ["The hospital’s form asks for what your team needs. If something is missing, both sides can see it, and nobody has to write an email to find out."],
      mock: "referral",
    },
    related: ["/patient-onboarding/", "/delivery-cold-chain/", "/reporting-audit-trails/"], faqs: [18, 4, 14, 8],
  },
  {
    slug: "/homecare-nursing/", group: "Workflows", h1: "Homecare nursing coordination",
    title: "Homecare Nursing Coordination Software | NYMO",
    meta: "Homecare nursing coordination software for UK providers. Plan nurse visits, patient training and infusions, and keep visit notes on the record.",
    lead: "Nurse visits, patient training, infusions and visit notes, planned around each delivery.",
    step: 5,
    main: {
      h2: "The nurse, the medicine and the patient, on the same day",
      p: ["A nurse who arrives before the medicine has a wasted journey, and the patient has a wasted day. It happens when visits and deliveries live in two different diaries.", "NYMO plans them together. Each visit shows whether the delivery has arrived, what the visit is for and what the nurse needs to know before they knock."],
      ticks: ["Visits linked to the delivery they depend on", "Training recorded session by session", "Notes saved to the same patient record"],
      mock: "visits",
    },
    features: {
      h2: "Support for nurses on the road", items: [
        ["calendar", "Visit planning", "Match the visit to the nurse’s area, skills and diary."],
        ["home", "Before you knock", "Access notes, preferences and who else may be at home."],
        ["users", "Patient training", "Track each session until the patient is confident."],
        ["pulse", "Infusions", "Start and finish times, observations and how the patient felt."],
        ["pen", "Visit notes", "Written once, and seen by the pharmacy and office teams."],
        ["alert", "Raise a concern", "Report a problem from the visit, and see who has picked it up."],
      ],
    },
    second: {
      h2: "Notes finished before the next visit", p: ["NYMO Smart AI drafts a short summary from the nurse’s notes for the hospital team. The nurse checks it, changes what they need to and approves it."],
      callout: "The AI does not make clinical or dispensing decisions. Those stay with your pharmacists and nurses.",
      mock: "ai",
    },
    related: ["/delivery-cold-chain/", "/patient-onboarding/", "/patient-hospital-portals/"], faqs: [7, 15, 18, 8],
  },
  {
    slug: "/reporting-audit-trails/", group: "Platform", h1: "Clinical reporting and audit trails",
    title: "Homecare KPI Reporting and Audit Trails | NYMO",
    meta: "Homecare KPI reporting and audit trails for UK providers. Record deliveries, incidents and interventions as they happen, and report to partners.",
    lead: "KPIs, incidents, interventions and audit history, recorded as the work happens.",
    step: 4,
    main: {
      h2: "Report what happened, without rebuilding it",
      p: ["The month ends, and someone in your office spends three days joining spreadsheets for each trust. The figures are out of date by the time they are agreed.", "NYMO records the events behind the figures while the work is being done. Choose a partner and a month, and the report is ready to check."],
      ticks: ["Deliveries, referrals, incidents and interventions counted once", "Each partner’s figures kept separate", "Open any figure to see the records behind it"],
      callout: "NYMO helps you keep the records the national homecare KPIs ask for. It does not make a service compliant.",
      mock: "kpis",
    },
    features: {
      h2: "Clear answers for partners and inspectors", items: [
        ["chart", "KPI reports", "On-time deliveries, referral turnaround and more, for each partner."],
        ["alert", "Incidents", "What happened, what you did and what you changed."],
        ["chat", "Interventions", "Queries your pharmacists raised, and what came of them."],
        ["history", "Audit history", "Who viewed, changed, checked or released an item, and when."],
        ["doc", "Ready to share", "Send a report through the portal, not as an attachment."],
        ["calendar", "Regular reviews", "The same report each month, so meetings start with the facts."],
      ],
    },
    second: {
      h2: "The full story of one supply", p: ["Every action on a patient record, prescription or delivery is time-stamped, with the name of the person who made it. If a partner asks a question in six months, you can answer it in a minute."],
      mock: "events",
    },
    related: ["/patient-hospital-portals/", "/inventory-consignment-stock/", "/security-compliance-integrations/"], faqs: [5, 17, 14, 15],
  },
  {
    slug: "/nymo-pmr-prescribing/", group: "Platform", h1: "Connected NYMO PMR and prescribing",
    title: "NYMO PMR and Prescribing for Homecare | NYMO",
    meta: "NYMO PMR and prescribing for clinical homecare. Connect patient medication records, dispensing and prescriptions with NHS services including EPS.",
    lead: "How dispensing, prescribing and NHS services connect, so a prescription is only ever entered once.",
    step: 1,
    main: {
      h2: "One prescription, from signature to supply",
      p: ["When a prescription is retyped, a new chance to make a mistake comes with it. It also takes a pharmacist away from the check that matters.", "NYMO prescribing passes the prescription to NYMO PMR as it was written. The medication record, the dispensing steps and the supply all point back to the same source."],
      ticks: ["Prescriptions linked to NHS services including EPS", "One medication record for each patient", "Every change kept, with the version before it"],
      mock: "rx",
    },
    features: {
      h2: "Connected where it counts", items: [
        ["record", "NYMO PMR", "Medication records and dispensing for your pharmacy team."],
        ["doc", "NYMO prescribing", "Prescriptions written, signed and sent without retyping."],
        ["link", "NHS services", "Connections including EPS and the NHS Spine."],
        ["server", "FHIR-based connections", "A shared standard for exchanging records with other systems."],
        ["search", "Patient matching", "Check you have the right person before anything is added."],
        ["history", "Version history", "See what the prescription said on the day it was supplied."],
      ],
    },
    second: {
      h2: "The medication record, beside the next supply", p: ["Past supplies, queries and changes are on the same screen as the item being prepared. Your pharmacist does not need to open a second system to make a safe check."],
      mock: "pmr",
    },
    related: ["/clinical-homecare-pharmacy-software/", "/prescription-supply-cycles/", "/security-compliance-integrations/"], faqs: [6, 12, 11, 8],
  },
];

export const SECURITY_PAGE = {
  slug: "/security-compliance-integrations/", h1: "Compliance, security and integrations",
  title: "Security, Compliance and Integrations | NYMO Homecare",
  meta: "How NYMO Clinical Homecare protects patient data: UK hosting, role-based access, separate partner views, a full audit trail and NHS connections.",
  lead: "How patient data is protected, who can see it, and the systems NYMO connects to.",
};

// Every indexable page, for the sitemap
export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Home"], ...INNER.map((p): [string, string] => [p.slug, p.h1]), [SECURITY_PAGE.slug, SECURITY_PAGE.h1], ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms and conditions"], ["/accessibility/", "Accessibility"],
];
