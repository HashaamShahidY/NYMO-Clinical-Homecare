import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, Eyebrow, FaqBlock, Globe, IntegrationLogos, Net, Orbs, Page, ProductsBlock, SecHead,
  SecurityBlocks, Stage, SupplyCycle, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { AiNote, BrokenChain, ColdChain, Consignment, DueList, Kpis, Portals, RecordLine } from "@/components/site/Mocks";
import { AUDIENCES, FEATURES, HERO_PHOTO, HOME_FAQS, HOME_PHOTO, PORTAL_HOSPITAL, PORTAL_PATIENT, SETUP, SITE } from "@/lib/site/content";
import { HeroBackdrop, Photo, hasHeroPhoto, hasPhoto } from "@/components/site/Photo";
import { pageMeta } from "@/lib/site/meta";

// Copy is from the brief, section by section, word for word.
export const metadata = pageMeta({
  path: "/",
  title: "Clinical Homecare Software UK | NYMO Clinical Homecare",
  description: "Software for UK clinical homecare providers and specialist pharmacies. Manage referrals, prescriptions, dispensing, cold chain deliveries, nursing visits and KPIs.",
});

const faqIdx = Array.from({ length: HOME_FAQS }, (_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };

export default function Home() {
  const heroPhoto = hasHeroPhoto(HERO_PHOTO);
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ]}>
      {/* 1. Hero: a real home visit, with the supply-cycle line and patient record laid across its lower edge */}
      <section className={`hero on-dark${heroPhoto ? " has-photo" : ""}`} aria-labelledby="h1">
        {heroPhoto ? <HeroBackdrop src={HERO_PHOTO} /> : null}
        <Net density=".3" /><Orbs />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="h1" className="rise">Clinical homecare software, <em>from referral to the patient&rsquo;s door</em></h1>
            <p className="lead rise r2">Manage referrals, prescriptions, specialist dispensing, stock, cold chain deliveries and nursing visits in one connected platform, with a full audit trail at every step.</p>
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/clinical-homecare-management-software/">Explore the Platform</A></div>
            <p className="small rise r4">For clinical homecare providers, specialist pharmacies and <span className="nb">home-based</span> treatment services.</p>
          </div>
          <div className="hero-visual rise r3">
            {heroPhoto ? null : <Globe scale=".3" cx=".55" cy=".3" showLabels={false} />}
            <RecordLine />
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. The problem */}
      <section className="sec sec-pale" aria-labelledby="prob-h"><div className="wrap split">
        <div className="prose reveal"><h2 id="prob-h">One patient, many hands, too many systems</h2>
          <p className="lead" style={mt18}>A single homecare patient can involve a hospital, a prescriber, a pharmacy, a courier and a nurse. When each keeps its own records, prescriptions expire unnoticed, deliveries are missed and nobody can say where a fridge parcel has been.</p>
          <p className="lead">NYMO keeps one record that follows the patient through every step, so your team always knows what is due, what has happened and who did it.</p>
          <A className="link-arrow" href="/clinical-homecare-management-software/">See the platform<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><BrokenChain /></div>
      </div></section>

      {/* 4. Who we support */}
      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead h2="Built for every part of clinical homecare" id="who-h" />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 5. Supply cycle */}
      <SupplyCycle withCta />

      {/* 6. Platform features */}
      <section className="sec sec-pale" aria-labelledby="feat-h"><div className="wrap">
        <SecHead h2="Everything a homecare service needs to run safely" id="feat-h" />
        <div className="g3">{FEATURES.map((c, i) => <CardLink key={c.t} c={c} i={i % 3} />)}</div>
      </div></section>

      {/* 7. Specialist capabilities */}
      <section className="sec sec-dark on-dark" aria-labelledby="spec-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Designed for the detail <em>homecare depends on</em></>} id="spec-h" />
        <div className="split"><div className="prose reveal"><h3>Cold chain records you can rely on</h3><p className="lead">Record temperature data against each refrigerated delivery, flag readings outside the range on the label, and keep the record with the patient&rsquo;s supply history.</p><A className="link-arrow" href="/delivery-cold-chain/">Explore delivery and cold chain<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><ColdChain /></Stage></div></div>
        <div className="split rev"><div className="prose reveal"><h3>Stock that belongs to someone else</h3><p className="lead">Hold consignment stock separately, track it by batch and expiry, and report what was used for each partner.</p><A className="link-arrow" href="/inventory-consignment-stock/">Explore inventory and consignment stock<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage ry={4}><Consignment /></Stage></div></div>
        <div className="split"><div className="prose reveal"><h3>Fewer missed prescriptions</h3><p className="lead">See prescriptions that are close to running out, and remind the referring hospital in good time.</p><A className="link-arrow" href="/prescription-supply-cycles/">Explore prescription and supply cycles<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><DueList /></Stage></div></div>
      </div></section>

      {/* 8. Patient and hospital portals */}
      <section className="sec after-dark" aria-labelledby="po-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="po-h">Keep patients and hospitals informed without the phone calls</h2>
          <div className="two-lists">
            <div><h3>For patients</h3><ul className="ticks">{PORTAL_PATIENT.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div><h3>For hospital teams</h3><ul className="ticks">{PORTAL_HOSPITAL.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
          <A className="link-arrow" href="/patient-hospital-portals/">Explore patient and hospital portals<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Portals /></div>
      </div></section>

      {/* 9. Reporting and audit trails */}
      <section className="sec sec-pale" aria-labelledby="cr-h"><div className="wrap split">
        <div className="prose reveal"><h2 id="cr-h">Show your partners how your service performs</h2>
          <p className="lead" style={mt18}>NHS trusts measure homecare services against national KPIs. NYMO helps you record the events behind those KPIs as work happens, and report them to each partner without rebuilding spreadsheets.</p>
          <p className="lead">Every action on a patient record, prescription or delivery is time-stamped, with the name of the person who made it.</p>
          <A className="link-arrow" href="/reporting-audit-trails/">Explore reporting and audit trails<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Stage><Kpis /></Stage></div>
      </div></section>

      {/* 10. AI documentation */}
      <section className="sec" aria-labelledby="ai-h"><div className="wrap split ai-split">
        <div className="prose reveal"><Eyebrow>AI documentation</Eyebrow><h2 id="ai-h">Visit notes and reports, drafted sooner</h2>
          <p className="lead" style={mt18}>NYMO Smart AI helps turn nurse visit notes and call records into clear summaries and reports for the patient&rsquo;s hospital team. Your clinician checks, edits and approves every one before it is saved or shared.</p>
          <p className="callout">The AI does not make clinical or dispensing decisions. Those stay with your pharmacists and nurses.</p>
          <A className="link-arrow" href="/reporting-audit-trails/">Explore reporting and audit trails<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><AiNote /></div>
      </div></section>

      {/* 11. Connected NYMO products and integrations */}
      <section className="sec sec-dark on-dark" aria-labelledby="prod-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Connect homecare with prescribing <em>and the wider NYMO platform</em></>} id="prod-h" />
        <ProductsBlock />
        <IntegrationLogos />
      </div></section>

      {/* 12. Security and governance */}
      <section className="sec sec-pale after-dark" aria-labelledby="sg-h"><div className="wrap">
        <SecHead h2="Patient safety and data protection, built in" id="sg-h" />
        <SecurityBlocks />
        <p className="reveal center-link"><A className="link-arrow" href="/security-compliance-integrations/">Read about security and compliance<Icon name="arrow" /></A></p>
      </div></section>

      {/* 13. Implementation */}
      <section className="sec" aria-labelledby="impl-h"><div className="wrap">
        <SecHead h2="Move your patients across without missing a delivery" id="impl-h" />
        {hasPhoto(HOME_PHOTO) ? <figure className="group-photo reveal"><Photo src={HOME_PHOTO} sizes="(max-width: 1240px) 94vw, 1200px" /><figcaption>We plan the move around your delivery dates.</figcaption></figure> : null}
        <ol className="setup">{SETUP.map(([t, p], i) => <li key={t} className="reveal" style={vars({ "--d": i })}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol>
        <div className="btn-row reveal"><a className="btn btn-outline" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>

      {/* 14. FAQs */}
      <FaqBlock idx={faqIdx} />
      {/* 15. Final call to action */}
      <CtaBand />
    </Page>
  );
}
