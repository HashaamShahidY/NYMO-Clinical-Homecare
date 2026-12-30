import { Icon } from "@/components/core/Icon";
import { CtaBand, FaqBlock, Page, PageHero, SecHead, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/pricing/",
  title: "Clinical Homecare Software Pricing | NYMO",
  description: "Clinical homecare software pricing for specialist pharmacies, homecare providers and larger groups. Tell us your patients and sites, and we will quote.",
});

// Brief: "Agree pricing for specialist pharmacies, homecare providers and larger groups", so every plan is by quote.
const PLANS: [name: string, text: string, list: string[]][] = [
  ["Specialist pharmacy", "For pharmacies that dispense and supply medicines for patients at home.", ["Prescriptions and supply cycles", "Clinical checks, labels and release", "Batch, expiry and stock records", "Delivery and temperature records"]],
  ["Homecare provider", "For services that run the whole journey, from referral to nurse visit.", ["Everything in Specialist pharmacy", "Referrals and patient onboarding", "Nurse visits and training", "Patient and hospital portals"]],
  ["Larger group", "For providers with several sites, many partners or high patient numbers.", ["Everything in Homecare provider", "Consignment stock for each partner", "Reporting across sites and partners", "Help moving patients and records across"]],
];
const SETUPS: [string, string][] = [["Specialist pharmacy", "Dispensing and supply"], ["Homecare provider", "Pharmacy, delivery and nursing"], ["Larger group", "Several sites or many partners"]];
const MODS: [string, string][] = [["Patient and hospital portals", "Delivery dates, referrals and status, without a phone call"], ["Consignment stock", "Partners’ stock held and reported separately"], ["Nursing coordination", "Visits, patient training and notes"], ["NYMO Workforce", "Pharmacist and nurse registrations and training"], ["NYMO Smart AI", "Summaries drafted for clinician approval"]];
const FAQ_IDX = [9, 16, 10, 6];

export default function Pricing() {
  return (
    <Page path="/pricing/" schema={[crumbSchema("/pricing/", "Pricing"), faqSchema(FAQ_IDX)]}>
      <PageHero h1="Pricing for homecare providers and pharmacies" lead="The price depends on your patient numbers, sites and the features you need. Build your setup below and we will send a quote.">
        <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/" data-intent="quote">Request a Quote<Icon name="arrow" /></a><a className="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div>
      </PageHero>

      <section className="sec" aria-labelledby="plans-h"><div className="wrap">
        <SecHead h2="Three ways to start" id="plans-h" lead="Every plan includes UK data hosting, role-based access and a full audit trail." />
        <div className="g3 plan-cards">
          {PLANS.map((x, i) => (
            <article key={x[0]} className="card reveal" style={vars({ "--d": i })}>
              <h3>{x[0]}</h3><p className="plan-price">Priced by quote</p><p>{x[1]}</p>
              <ul>{x[2].map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
              <a className="btn btn-outline" style={{ marginTop: "auto" }} href={`/book-a-demo/?package=${encodeURIComponent(x[0])}`} data-intent="quote">Request a quote<span className="sr"> for {x[0]}</span></a>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec sec-pale" aria-labelledby="qb-h"><div className="wrap">
        <SecHead h2="Build your setup" id="qb-h" lead="Choose what you need. We will confirm the price in your quote." />
        <form className="qb" data-quote="">
          <div className="qb-card">
            <fieldset><legend className="qb-step"><i>1</i>What does your service do?</legend>
              <div className="svc-grid">
                {SETUPS.map((s, i) => (
                  <label key={s[0]} className="svc" data-svc-card=""><input type="radio" name="svc" value={s[0]} defaultChecked={i === 0} /><b>{s[0]}</b><small>{s[1]}</small></label>
                ))}
              </div></fieldset>
            <fieldset><legend className="qb-step"><i>2</i>How many patients do you support?</legend>
              <div className="range"><label className="sr" htmlFor="qsize">Number of patients</label><input id="qsize" type="range" min={50} max={5000} step={50} defaultValue={250} data-q-size="" /><output htmlFor="qsize" data-q-size-out="">250 patients</output></div></fieldset>
            <fieldset style={{ marginBottom: 0 }}><legend className="qb-step"><i>3</i>What do you need?</legend>
              <div className="mods">
                {MODS.map((m) => <label key={m[0]} className="mod"><input type="checkbox" name="mod" value={m[0]} /><span><b>{m[0]}</b><small>{m[1]}</small></span></label>)}
              </div></fieldset>
          </div>
          <aside className="qb-sum on-dark" aria-labelledby="sum-h"><h2 id="sum-h">Your setup</h2><div data-q-summary="" aria-live="polite"></div>
            <a className="btn btn-primary" href="/book-a-demo/" data-intent="quote" data-q-link="">Request a quote for this setup<Icon name="arrow" /></a>
            <p className="fine">Your price is confirmed in your quote.</p></aside>
        </form>
      </div></section>

      <FaqBlock idx={FAQ_IDX} h2="Pricing questions" />
      <CtaBand />
    </Page>
  );
}
