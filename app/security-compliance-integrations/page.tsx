import { CtaBand, FaqBlock, IntegrationLogos, Page, PageHero, ProductsBlock, Related, SecHead, SecurityBlocks, Stage, TrustStrip, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { HeroPhoto, hasPhoto } from "@/components/site/Photo";
import { Audit } from "@/components/site/Mocks";
import { PAGE_PHOTOS, SECURITY_PAGE as P } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({ path: P.slug, title: P.title, description: P.meta });
const FAQ_IDX = [8, 14, 17, 6];
const ROLES: [role: string, sees: string, does: string, hidden: string][] = [
  ["Pharmacist", "Prescriptions, medication record, supplies and temperature data", "Clinical checks, release, review of flagged deliveries", "Other partners’ stock agreements"],
  ["Homecare nurse", "Their own patients, visits and delivery status", "Visit notes, training records, concerns", "Patients they are not looking after"],
  ["Delivery coordinator", "Names, addresses, delivery dates and storage needs", "Book, rebook and record handover", "Clinical notes and medication history"],
  ["Hospital team", "Supply and delivery status for the patients they referred", "Send referrals and prescriptions, read reports", "Any other hospital’s patients"],
];

export default function Security() {
  const photo = PAGE_PHOTOS[P.slug];
  return (
    <Page path={P.slug} schema={[crumbSchema(P.slug, P.h1), faqSchema(FAQ_IDX)]}>
      <PageHero h1={P.h1} lead={P.lead} media={hasPhoto(photo) ? <HeroPhoto src={photo} /> : null} />
      <section className="sec" aria-labelledby="s-h"><div className="wrap">
        <SecHead h2="Patient safety and data protection, built in" id="s-h" lead="A homecare record passes through many hands. Each person should see what their job needs, and nothing more." />
        <SecurityBlocks />
      </div></section>
      <section className="sec sec-pale" aria-labelledby="ro-h"><div className="wrap">
        <SecHead h2="Who can see what" id="ro-h" lead="An example of how a service might set up its roles. You decide the permissions for your own team." />
        <div className="tbl-wrap reveal" role="region" aria-labelledby="ro-h" tabIndex={0}><table className="roles"><thead><tr><th scope="col">Role</th><th scope="col">Sees</th><th scope="col">Can do</th><th scope="col">Does not see</th></tr></thead>
          <tbody>{ROLES.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>)}</tbody></table></div>
      </div></section>
      <section className="sec sec-dark on-dark" aria-labelledby="au-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="au-h">Know who checked it, <em>and when</em></h2><p className="lead" style={{ marginTop: 18 }}>A partner may ask who released a supply. A patient may ask who has looked at their record. NYMO keeps the answer: who viewed, changed, checked or released each item, with the date and the time.</p></div>
        <div className="reveal" style={vars({ "--d": 1 })}><Stage ry={4}><Audit /></Stage></div>
      </div></section>
      <section className="sec sec-pale after-dark" aria-labelledby="as-h"><div className="wrap">
        <SecHead h2="Our current assurance" id="as-h" lead="NYMO helps you keep the records that the RPS Professional Standards for Homecare Services and the national homecare KPIs ask for. Meeting them is the work of your team, not of any software." />
        <TrustStrip bare />
      </div></section>
      <section className="sec" aria-labelledby="int-h"><div className="wrap">
        <SecHead h2="Connected to the systems your team uses" id="int-h" />
        <ProductsBlock />
        <IntegrationLogos />
      </div></section>
      <Related slugs={["/reporting-audit-trails/", "/patient-hospital-portals/", "/pricing/"]} />
      <FaqBlock idx={FAQ_IDX} h2="Common questions" />
      <CtaBand />
    </Page>
  );
}
