// NYMO Clinical Homecare: interactive product screens with made-up patients, hospitals and medicine names.
// Behaviour lives in lib/site/behaviour.js (each block is found by its data-attribute).
// Brief rules for screens: medicines always have made-up names; delivery and temperature status is written in words
// with an icon, never colour alone; the software flags and records, and a named person decides.
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import type { MockName } from "@/lib/site/content";

const PROVIDER = "Northfold Homecare";
const WHO = "Eleanor Marsh";
const RPH = "A. Rahman, pharmacist";
const TECH = "J. Cole, checker";
const NURSE = "M. Adeyemi, nurse";
const OFFICE = "S. Whitlock, patient services";
const HOSP = ["Larkmoor Hospital", "Wexcombe Hospital", "St Orrin’s Hospital"];
const MED = "Examplin", MED2 = "Samplexa", MED3 = "Fictanol"; // made up on purpose (brief)
const css = (o: Record<string, string | number>) => o as CSSProperties;

const Bar = ({ app, meta }: { app: string; meta: string }) => (
  <div className="scr-bar">
    <span className="app"><i aria-hidden="true">N</i>{app}</span>
    <span className="meta">{meta}</span>
  </div>
);
type Tone = "ok" | "warn" | "info" | "grey";
const ICON: Record<Tone, IconName> = { ok: "check", warn: "alert", info: "calendar", grey: "history" };
/** Status in words, with an icon (brief: "not colour alone") */
const Status = ({ tone, icon, children }: { tone: Tone; icon?: IconName; children: ReactNode }) => <span className={`pill pill-${tone}`}><Icon name={icon ?? ICON[tone]} />{children}</span>;
const Note = ({ children = "Made-up patients and medicine names." }: { children?: ReactNode }) => <p className="redact-note">{children}</p>;

/** Tabs: buttons and panels are paired by position (behaviour: data-tabset) */
const TabBar = ({ id, label, items }: { id: string; label: string; items: string[] }) => (
  <div className="seg" role="tablist" aria-label={label}>
    {items.map((t, i) => <button key={t} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{t}</button>)}
  </div>
);
const Panel = ({ id, i, children }: { id: string; i: number; children: ReactNode }) => (
  <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0}>{children}</div>
);
/** Filter buttons show or hide the rows that carry a matching data-s (behaviour: data-filter) */
const Filter = ({ items }: { items: [string, string][] }) => (
  <div className="seg" role="group" aria-label="Show">{items.map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div>
);
/** A line that can be ticked (behaviour: data-tick) */
const Tick = ({ on = false, children }: { on?: boolean; children: ReactNode }) => (
  <button type="button" className="tick-row" data-tick="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><span>{children}</span></button>
);
/** A button with its confirmation beside it (behaviour: data-do) */
const Do = ({ say, icon, ghost = false, children }: { say: string; icon: IconName; ghost?: boolean; children: ReactNode }) => (
  <div className="scr-foot"><button type="button" className={`mini-btn${ghost ? " ghost" : ""}`} data-do={say}><Icon name={icon} /><span>{children}</span></button><p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p></div>
);
/** Rows: name and detail, what, status */
type Row = [name: string, sub: string, what: string, tone: Tone, status: string, key: string];
const Rows = ({ rows }: { rows: Row[] }) => (
  <ul className="rv rc">{rows.map(([n, sub, w, tone, s, k]) => <li key={n + sub} data-s={k}><span className="rv-n"><b>{n}</b><small>{sub}</small></span><span className="rv-w">{w}</span><Status tone={tone}>{s}</Status></li>)}</ul>
);
/** Choose one, see what sits behind it (behaviour: data-pick) */
function Picks<T extends Record<string, string>>({ label, items, out, two = false }: { label: string; items: { n: string; k: string; v: T }[]; out: [keyof T & string, string][]; two?: boolean }) {
  return (
    <>
      <div className={`picks${two ? " two-up" : ""}`} role="group" aria-label={label}>{items.map((c, i) => <button key={c.n} type="button" data-pick-btn={JSON.stringify(c.v)} aria-pressed={i === 0}><b>{c.n}</b><small>{c.k}</small></button>)}</div>
      <dl className="kv rows" aria-live="polite">{out.map(([k, t]) => <div key={k}><dt>{t}</dt><dd data-out={k}>{items[0].v[k]}</dd></div>)}</dl>
    </>
  );
}

/* ---------------- 1. The supply-cycle line over a patient record: the signature part ----------------
   Five stops with a small status dot at each (brief), then the three facts everyone asks for.
   Used in the hero and on the management software page (behaviour: data-pick). */
const STOPS: { t: string; icon: IconName; s: string; c: string; what: string; who: string }[] = [
  { t: "Referral", icon: "mail", s: "Done", c: "done", what: "Referred, registered and consent recorded.", who: `${HOSP[0]}, 14 September` },
  { t: "Prescription", icon: "doc", s: "In date", c: "done", what: "Prescription covers three more supplies.", who: "Next one to request by 2 March" },
  { t: "Dispensing", icon: "clipboard", s: "Released", c: "done", what: "Clinical and accuracy checks complete.", who: `Released by ${RPH}, 11 January at 14:20` },
  { t: "Delivery", icon: "van", s: "On its way", c: "now", what: "Refrigerated parcel on its way to the door.", who: "Last reading 4.8 °C at 09:12" },
  { t: "Nurse visit", icon: "home", s: "Booked", c: "", what: "First training visit, after the delivery arrives.", who: NURSE },
];
const stopJson = (s: (typeof STOPS)[number]) => JSON.stringify({ what: s.what, who: s.who });
export function RecordLine() {
  return (
    <div className="rec" data-pick="" role="group" aria-label="Example patient record with a supply-cycle line">
      <div className="rec-line">
        <div className="rec-top"><p><small>Patient record</small><b>E. Marsh</b></p><p className="rec-meta"><b>Supply 4 of 6</b><small>{HOSP[0]}</small></p></div>
        <ol className="stops">
          {STOPS.map((s, i) => (
            <li key={s.t} className={s.c}>
              <button type="button" data-pick-btn={stopJson(s)} aria-pressed={i === 3}><span className="node"><Icon name={s.icon} /></span><span className="st"><b>{s.t}</b><small><i className="sdot" aria-hidden="true"></i>{s.s}</small></span></button>
            </li>
          ))}
        </ol>
        <p className="rec-say" aria-live="polite"><b data-out="what">{STOPS[3].what}</b> <span data-out="who">{STOPS[3].who}</span></p>
      </div>
      <dl className="rec-facts">
        <div><dt><Icon name="calendar" />Next delivery</dt><dd>Tue 12 January<small>Between 9 and 12</small></dd></div>
        <div><dt><Icon name="temp" />Temperature</dt><dd>In range<small>4.8 °C at 09:12</small></dd></div>
        <div><dt><Icon name="home" />Nurse visit</dt><dd>Wed 13 January<small>10:30, training</small></dd></div>
      </dl>
    </div>
  );
}
export const Journey = () => <div className="rec-wrap"><RecordLine /><p className="redact-note">Made-up patient. Choose a stop to see what happened there.</p></div>;

/* ---------------- 2. The problem: separate boxes with broken lines between them (brief section 3) ----------------
   The button joins the four boxes to one record (behaviour: data-mend) */
const BOXES: [IconName, string, string, string][] = [
  ["layout", "Spreadsheet", "Reorder dates, version 14", "a"], ["mail", "Email", "“Has this been signed yet?”", "b"],
  ["phone", "Phone", "Two missed calls from the ward", "c"], ["pen", "Paper delivery note", "Signed, left in the van", "d"],
];
export function BrokenChain() {
  return (
    <div className="apart" data-mend="" data-joined="false">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {["M27 24 L73 20", "M73 24 L76 74", "M73 78 L27 76", "M24 74 L27 24"].map((p) => <path key={p} className="gap" d={p} />)}
        {["M27 22 L50 50", "M73 22 L50 50", "M27 78 L50 50", "M73 78 L50 50"].map((p) => <path key={p} className="join" d={p} />)}
      </svg>
      {BOXES.map(([ic, t, x, k]) => <div key={t} className={`bx bx-${k}`}><span className="ic"><Icon name={ic} /></span><b>{t}</b><small>{x}</small></div>)}
      <div className="bx-core"><span><Icon name="link" /></span><b data-mend-title="">Nobody has the full picture</b>
        <button type="button" className="mini-btn" data-mend-btn=""><span>Join them up</span></button></div>
      <p className="sr" aria-live="polite" data-mend-live=""></p>
    </div>
  );
}

/* ---------------- 3. Today, across every team ---------------- */
const TODAY: [string, [string, string, string][]][] = [
  ["Prescriptions to chase", [["Runs out 19 Jan", WHO, `Reminder sent to ${HOSP[0]}`], ["Runs out 22 Jan", "Colin Webb", "No reply yet, call today"], ["Runs out 26 Jan", "Priya Nand", "New prescription in the post"]]],
  ["Items to release", [["Van at 16:00", "Tomas Reid", `${MED}, accuracy check`], ["Van at 16:00", "Joan Pell", `${MED2}, clinical check`], ["Tomorrow", "Amir Sadiq", `${MED3}, on hold with a query`]]],
  ["Deliveries out", [["09:00 to 12:00", WHO, "Refrigerated, in range"], ["10:00 to 13:00", "Hazel Moss", "Delivered at 10:41"], ["13:00 to 17:00", "Colin Webb", "Equipment only"], ["13:00 to 17:00", "Joan Pell", "Refrigerated, not yet collected"]]],
  ["Nurse visits", [["10:30", "Hazel Moss", "Second training visit"], ["14:00", "Priya Nand", "Infusion, two hours"]]],
];
export function Today() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Today" meta={PROVIDER} />
      <div className="scr-body">
        <div className="dash-tiles" role="tablist" aria-label="Show">{TODAY.map(([l, r], i) => <button key={l} type="button" role="tab" id={`td-t${i}`} aria-controls={`td-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}><b>{r.length}</b><span>{l}</span></button>)}</div>
        {TODAY.map(([l, r], i) => <Panel key={l} id="td" i={i}><table className="tbl"><caption className="sr">{l}</caption><thead className="sr"><tr><th scope="col">When</th><th scope="col">Patient</th><th scope="col">What</th></tr></thead><tbody>{r.map((c) => <tr key={c.join()}><td>{c[0]}</td><td><b>{c[1]}</b></td><td>{c[2]}</td></tr>)}</tbody></table></Panel>)}
        <Note />
      </div>
    </div>
  );
}

/* ---------------- 4. Pharmacy bench ---------------- */
const BENCH: Row[] = [
  ["Joan Pell", `${MED2}, four weeks`, "Van at 16:00", "info", "Clinical check", "c"], ["Tomas Reid", `${MED}, eight weeks`, "Van at 16:00", "info", "Accuracy check", "a"],
  ["Amir Sadiq", `${MED3}, four weeks`, "Dose changed, asked the ward", "warn", "On hold", "h"], [WHO, `${MED}, eight weeks`, RPH, "ok", "Released", "r"],
];
export function Bench() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Pharmacy work" meta="Tuesday 12 January" />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["c", "Clinical"], ["a", "Accuracy"], ["h", "On hold"], ["r", "Released"]]} />
        <Rows rows={BENCH} />
        <Note />
      </div>
    </div>
  );
}

/* ---------------- 5. Welcome call ---------------- */
export function Welcome() {
  return (
    <div className="screen">
      <Bar app="Welcome call" meta={WHO} />
      <div className="scr-body">
        <div className="tick-list" data-count-ticks=""><p className="as-h"><span className="scr-title">Questions to ask</span><span className="pill pill-info" data-count="">3 of 5 answered</span></p>
          <Tick on>Space in the fridge<small>Yes, middle shelf cleared</small></Tick><Tick on>Who can take a delivery<small>Eleanor, or her son Mark</small></Tick><Tick on>Best days<small>Tuesday or Thursday, before noon</small></Tick>
          <Tick>Getting to the door<small>Side gate, ring the lower bell</small></Tick><Tick>How to get in touch<small>Text first, then a call</small></Tick></div>
        <Do say="Saved to the patient record." icon="check">Save the answers</Do>
        <Note>Made-up patient. Call made by {OFFICE}.</Note>
      </div>
    </div>
  );
}

/* ---------------- 6. Referral: what is there, what is missing ---------------- */
export function Referral() {
  return (
    <div className="screen">
      <Bar app="New referral" meta={HOSP[0]} />
      <div className="scr-body">
        <div className="as-h"><div><div className="scr-title">{WHO}</div><div className="scr-sub">Received today at 08:52</div></div><Status tone="warn">One detail missing</Status></div>
        <dl className="kv rows">
          <div><dt>Treatment</dt><dd>Refrigerated injectable, every two weeks</dd></div><div><dt>Prescription</dt><dd>Attached, six supplies</dd></div>
          <div><dt>Consent</dt><dd>Recorded in clinic, 11 September</dd></div><div><dt>Training</dt><dd>Nurse visit requested</dd></div>
          <div><dt>Phone number</dt><dd className="miss"><Icon name="alert" />Not given</dd></div>
        </dl>
        <Do say="Asked in the hospital portal. The referral is waiting." icon="chat">Ask the hospital for it</Do>
        <Note>Made-up patient and hospital.</Note>
      </div>
    </div>
  );
}

/* ---------------- 7. Supply cycles: who needs a prescription, and when ---------------- */
const DUE: Row[] = [
  ["Colin Webb", HOSP[1], "Last supply covered: 22 January", "warn", "Reply 3 days late", "l"], [WHO, HOSP[0], "Last supply covered: 9 March", "info", "Request by 2 March", "d"],
  ["Priya Nand", HOSP[2], "Last supply covered: 26 January", "info", "Request by 14 January", "d"], ["Hazel Moss", HOSP[0], "Covered until 3 June", "ok", "Up to date", "o"],
];
export function DueList() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Prescriptions due" meta="All hospitals" />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["l", "Late"], ["d", "Due soon"], ["o", "Up to date"]]} />
        <Rows rows={DUE} />
        <Do say="Two reminders sent. Both are on the record." icon="mail">Remind the hospitals</Do>
        <Note>Made-up patients and hospitals.</Note>
      </div>
    </div>
  );
}
export function Reminders() {
  return (
    <div className="screen" data-pick="">
      <Bar app="Hospital reminders" meta={PROVIDER} />
      <div className="scr-body">
        <Picks label="Hospital" out={[["first", "First reminder"], ["second", "If no reply"], ["to", "Goes to"], ["now", "Right now"]]} items={[
          { n: HOSP[0], k: "38 patients", v: { first: "28 days before the prescription ends", second: "Again after 7 days, then a call from your team", to: "Homecare team inbox", now: "Two waiting for a reply, none late" } },
          { n: HOSP[1], k: "21 patients", v: { first: "42 days before, as their clinics are monthly", second: "Again after 10 days, then a call from your team", to: "Specialist nurse and pharmacy", now: "One late, call due today" } },
          { n: HOSP[2], k: "12 patients", v: { first: "21 days before the prescription ends", second: "Again after 5 days, then a call from your team", to: "Outpatient pharmacy", now: "Nothing waiting" } },
        ]} />
        <Note>Made-up hospitals.</Note>
      </div>
    </div>
  );
}

/* ---------------- 8. Dispensing: release stays closed until both checks are made (behaviour: data-gate) ---------------- */
export function Checks() {
  return (
    <div className="screen" data-gate="">
      <Bar app="Dispensing" meta={`${MED}, eight weeks`} />
      <div className="scr-body">
        <div className="as-h"><div><div className="scr-title">Tomas Reid</div><div className="scr-sub">Supply 2 of 6, batch EX-4417, expires 30 September</div></div><span className="pill pill-warn" data-gate-state=""><Icon name="lock" /><span>Release locked</span></span></div>
        <div className="tick-list">
          <Tick on>Clinical check<small>{RPH}, 11:06</small></Tick><Tick on>Labelled and assembled<small>D. Ferris, technician, 11:40</small></Tick>
          <Tick>Accuracy check<small>{TECH}: item, label, quantity and batch</small></Tick>
        </div>
        <div className="scr-foot"><button type="button" className="mini-btn" data-gate-btn="" disabled><Icon name="shield" /><span>Release</span></button><p className="scr-sub" role="status" data-gate-msg="">Waiting for the accuracy check.</p></div>
        <Note />
      </div>
    </div>
  );
}
const PARCEL: [string, string, Tone, IconName, string][] = [[`${MED}, eight weeks`, "Keep refrigerated", "ok", "check", "Released"], ["Sharps container", "Room temperature", "ok", "check", "Picked"], ["Patient guide", "With the parcel", "info", "history", "Waiting"]];
export function Release() {
  return (
    <div className="screen">
      <Bar app="Dispatch bench" meta="Van at 16:00" />
      <div className="scr-body">
        <div className="as-h"><div><div className="scr-title">Tomas Reid</div><div className="scr-sub">Wednesday 13 January, 9 to 12</div></div><Status tone="info" icon="temp">Refrigerated</Status></div>
        <ul className="rv two-col">{PARCEL.map(([n, k, tone, ic, s]) => <li key={n}><span className="rv-n"><b>{n}</b><small>{k}</small></span><Status tone={tone} icon={ic}>{s}</Status></li>)}</ul>
        <Do say="Packed at 15:12. The temperature logger is linked." icon="box">Pack and link the logger</Do>
        <Note />
      </div>
    </div>
  );
}

/* ---------------- 9. Stock and consignment ---------------- */
export function Stock() {
  return (
    <div className="screen" data-pick="">
      <Bar app={`Pick ${MED}`} meta="Main site" />
      <div className="scr-body">
        <Picks label="Whose stock" out={[["batch", "Use this batch"], ["exp", "Expires"], ["where", "Where"], ["left", "Left after this"], ["rule", "Can be used for"]]} items={[
          { n: "Our own stock", k: "64 packs", v: { batch: "EX-4417", exp: "30 September, the shortest date", where: "Fridge 2, shelf B", left: "62 packs", rule: "Any patient without a consignment agreement" } },
          { n: HOSP[0], k: "Consignment, 41 packs", v: { batch: "EX-4390", exp: "31 August, the shortest date", where: "Fridge 3, shelf A", left: "39 packs", rule: `Patients of ${HOSP[0]} only` } },
          { n: "Trial partner", k: "Consignment, 12 packs", v: { batch: "EX-T021", exp: "30 June, use soon", where: "Fridge 3, shelf D, locked", left: "10 packs", rule: "Named patients only" } },
        ]} />
        <Do say="Two packs picked. The batch is on the patient’s supply." icon="box">Pick two packs</Do>
        <Note>Made-up medicine, batches and partners.</Note>
      </div>
    </div>
  );
}
const HELD: [string, string, number, number, [string, string, string][]][] = [
  [HOSP[0], "December", 86, 45, [["EX-4390", "31 August", "39 left"], ["EX-4402", "31 October", "2 left"]]],
  [HOSP[1], "December", 40, 28, [["SA-1180", "30 November", "12 left"]]],
];
export function Consignment() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Consignment stock" meta="Held for others" />
      <div className="scr-body">
        <TabBar id="cg" label="Partner" items={HELD.map((h) => h[0])} />
        {HELD.map(([n, m, inn, used, rows], i) => (
          <Panel key={n} id="cg" i={i}>
            <dl className="trio"><div><dt>Arrived</dt><dd>{inn}</dd></div><div><dt>Used</dt><dd>{used}</dd></div><div><dt>Left</dt><dd>{inn - used}</dd></div></dl>
            <div className="meter" aria-hidden="true"><i style={{ width: `${(used / inn) * 100}%` }}></i></div>
            <p className="scr-sub" style={{ margin: "8px 0 10px" }}>{used} of {inn} packs used in {m}</p>
            <table className="tbl"><thead><tr><th scope="col">Batch</th><th scope="col">Expires</th><th scope="col">Count</th></tr></thead><tbody>{rows.map((r) => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
          </Panel>
        ))}
        <Do say="December report shared in the partner’s portal." icon="doc" ghost>Share the usage report</Do>
        <Note>Made-up partners and batches.</Note>
      </div>
    </div>
  );
}

/* ---------------- 10. Cold chain: readings against the range on the label ---------------- */
const LOGS: { id: string; who: string; r: [string, number][]; bad?: true; say: string }[] = [
  { id: "Delivery 5512", who: WHO, r: [["07:10", 4.2], ["08:00", 4.6], ["08:40", 5.3], ["09:12", 4.8], ["09:50", 4.9], ["10:24", 5.1]], say: "Handed to Eleanor Marsh at 10:24" },
  { id: "Delivery 5519", who: "Joan Pell", bad: true, r: [["12:30", 4.4], ["13:15", 5.0], ["14:05", 7.1], ["14:20", 9.3], ["14:45", 6.8], ["15:10", 5.2]], say: "9.3 °C at 14:20. Held for A. Rahman, pharmacist, to review" },
];
const TX = (i: number) => 34 + i * 54, TY = (v: number) => 128 - v * 10;
export function ColdChain() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Temperature record" meta="Range on the label: 2 to 8 °C" />
      <div className="scr-body">
        <TabBar id="cc" label="Delivery" items={LOGS.map((l) => l.id)} />
        {LOGS.map((l, i) => (
          <Panel key={l.id} id="cc" i={i}>
            <div className="as-h"><div className="scr-title">{l.who}</div>{l.bad ? <Status tone="warn">Outside the range, review needed</Status> : <Status tone="ok">In range throughout</Status>}</div>
            <svg className="temp-chart" viewBox="0 0 330 150" role="img" aria-label={`Readings: ${l.r.map(([t, v]) => `${v} °C at ${t}`).join(", ")}`}>
              <rect x="26" y={TY(8)} width="298" height={TY(2) - TY(8)} className="band" />
              <text x="4" y={TY(8) + 4}>8 °C</text><text x="4" y={TY(2) + 4}>2 °C</text>
              <polyline points={l.r.map(([, v], k) => `${TX(k)},${TY(v)}`).join(" ")} />
              {l.r.map(([t, v], k) => <g key={t}>{v > 8 ? <path className="out" d={`M${TX(k)} ${TY(v) - 7}l7 12h-14z`} /> : <circle cx={TX(k)} cy={TY(v)} r="4" />}<text x={TX(k)} y="146" textAnchor="middle">{t}</text></g>)}
            </svg>
            <p className={`flag${l.bad ? "" : " clear"}`}><Icon name={l.bad ? "alert" : "check"} />{l.say}</p>
          </Panel>
        ))}
        <Note>Made-up patients and readings.</Note>
      </div>
    </div>
  );
}
const ROUND: Row[] = [
  [WHO, "9 to 12, refrigerated", "Signed for at 10:24", "ok", "Delivered", "d"], ["Joan Pell", "13 to 17, refrigerated", "Next stop but two", "info", "On its way", "w"],
  ["Colin Webb", "13 to 17, equipment", "Nobody home at 13:52", "warn", "Not delivered", "n"], ["Hazel Moss", "9 to 12, refrigerated", "Signed for at 10:41", "ok", "Delivered", "d"],
];
export function Round() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Deliveries today" meta="Tuesday 12 January" />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["d", "Delivered"], ["w", "On its way"], ["n", "Not delivered"]]} />
        <Rows rows={ROUND} />
        <Do say="New date offered: Wednesday, 9 to 12. A text is on its way." icon="repeat">Rebook Colin Webb</Do>
        <Note>Made-up patients.</Note>
      </div>
    </div>
  );
}

/* ---------------- 11. Portals: patient on a phone in front of the hospital’s laptop (brief section 8) ---------------- */
const SLOTS = ["Tue 12 January", "Thu 14 January", "Fri 15 January"];
export function Portals() {
  return (
    <div className="pp">
      <div className="browser lap">
        <div className="browser-bar"><i></i><i></i><i></i><span>Hospital view</span></div>
        <div className="scr-body" data-filter="">
          <div className="as-h"><div><div className="scr-title">{HOSP[0]}</div><div className="scr-sub">Your patients only</div></div><button type="button" className="mini-btn" data-do="Referral started" data-do-near=""><Icon name="mail" /><span>New referral</span></button><p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p></div>
          <Filter items={[["all", "All"], ["a", "Needs you"], ["o", "On track"]]} />
          <ul className="rv two-col">
            {([[WHO, "Delivery on Tue 12 January", "ok", "On track", "o"], ["Hazel Moss", "Training complete", "ok", "On track", "o"], ["Tomas Reid", "Prescription ends 2 February", "warn", "Send a prescription", "a"], ["Ivy Chan", "Referral received today", "info", "Being registered", "o"]] as [string, string, Tone, string, string][]).map(([n, w, tone, s, k]) => <li key={n} data-s={k}><span className="rv-n"><b>{n}</b><small>{w}</small></span><Status tone={tone}>{s}</Status></li>)}
          </ul>
        </div>
      </div>
      <div className="phone ph-front"><div className="phone-in"><div className="phone-notch" aria-hidden="true"></div>
        <div className="ph-b" data-slots="">
          <p className="ph-hi">Hello Eleanor<small>Patient view</small></p>
          <div className="ph-card"><small>Your next delivery</small><b data-slot-now="">{SLOTS[0]}</b><small>Between 9 and 12. Someone needs to be in.</small></div>
          <div className="ph-slots" role="group" aria-label="Delivery date">{SLOTS.map((s, i) => <button key={s} type="button" data-slot={s} aria-pressed={i === 0}>{s}</button>)}</div>
          <button type="button" className="mini-btn" data-slot-ok=""><Icon name="check" /><span>Confirm this date</span></button>
          <p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p>
          <div className="ph-line"><Icon name="home" /><span>Nurse visit<small>Wed 13 January, 10:30</small></span></div>
          <div className="ph-line"><Icon name="chat" /><span>Message the team<small>We reply on working days</small></span></div>
        </div></div></div>
    </div>
  );
}

/* ---------------- 12. Nursing: the visit beside the delivery it depends on ---------------- */
export function Visits() {
  return (
    <div className="screen" data-pick="">
      <Bar app="Nurse visits" meta={`${NURSE}, Wednesday`} />
      <div className="scr-body">
        <Picks label="Visit" out={[["why", "Visit for"], ["del", "Delivery"], ["know", "Good to know"], ["last", "Last time"]]} items={[
          { n: "10:30", k: WHO, v: { why: "First training visit, 45 minutes", del: "Arrived Tuesday at 10:24, in range", know: "Side gate, ring the lower bell", last: "New patient, welcome call done" } },
          { n: "13:00", k: "Hazel Moss", v: { why: "Third training visit, 30 minutes", del: "Arrived Tuesday at 10:41, in range", know: "Hard of hearing, please face her when you speak", last: "Managed on her own, with prompts" } },
          { n: "15:00", k: "Priya Nand", v: { why: "Infusion, two hours", del: "Not yet arrived. Call the office before you leave", know: "Small dog, friendly", last: "Felt well throughout" } },
        ]} />
        <Note>Made-up patients.</Note>
      </div>
    </div>
  );
}

/* ---------------- 13. KPI dashboard (brief section 9: on-time deliveries, referral turnaround, open incidents) ---------------- */
const KPI: { t: string; big: string; cap: string; rows: [string, number, string][]; from?: number }[] = [
  { t: "On-time deliveries", big: "98%", cap: "Share of deliveries on the agreed day", from: 90, rows: [["Aug", 95, "95%"], ["Sep", 96, "96%"], ["Oct", 96, "96%"], ["Nov", 97, "97%"], ["Dec", 98, "98%"]] },
  { t: "Referral turnaround", big: "6 days", cap: "Working days from referral to first supply", rows: [["Aug", 9, "9"], ["Sep", 8, "8"], ["Oct", 8, "8"], ["Nov", 7, "7"], ["Dec", 6, "6"]] },
  { t: "Open incidents", big: "2", cap: "Incidents still open at the end of each month", rows: [["Aug", 5, "5"], ["Sep", 4, "4"], ["Oct", 4, "4"], ["Nov", 3, "3"], ["Dec", 2, "2"]] },
];
export function Kpis() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Partner report" meta={`${HOSP[0]}, December`} />
      <div className="scr-body">
        <div className="dash-tiles three" role="tablist" aria-label="Measure">{KPI.map((k, i) => <button key={k.t} type="button" role="tab" id={`kp-t${i}`} aria-controls={`kp-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}><b>{k.big}</b><span>{k.t}</span></button>)}</div>
        {KPI.map((k, i) => {
          const lo = k.from ?? 0, max = lo + (Math.max(...k.rows.map((r) => r[1])) - lo) * 1.12;
          return <Panel key={k.t} id="kp" i={i}><p className="scr-sub">{k.cap}{k.from ? `. The bars start at ${k.from}%` : ""}</p>
            <ul className="bars">{k.rows.map(([m, v, l]) => <li key={m} style={css({ "--v": `${((v - lo) / (max - lo)) * 100}%` })}><b>{l}</b><i aria-hidden="true"></i><span>{m}</span></li>)}</ul></Panel>;
        })}
        <Do say="Shared in the hospital’s portal." icon="doc" ghost>Share with the hospital</Do>
        <Note>Made-up figures.</Note>
      </div>
    </div>
  );
}

/* ---------------- 14. The story of one supply, and the audit trail ---------------- */
const EVENTS: [string, string][] = [["Prescription received", `${HOSP[0]}, 6 January at 11:15`], ["Clinical check complete", `${RPH}, 11 January at 10:02`], ["Accuracy check complete", `${TECH}, 11 January at 13:47`], ["Released", `${RPH}, 11 January at 14:20`], ["Delivered, readings in range", "K. Dunn, courier, 12 January at 10:24"]];
export function Events() {
  return (
    <div className="screen">
      <Bar app="Supply 4 of 6" meta={WHO} />
      <div className="scr-body" data-trail="">
        <ol className="tl">{EVENTS.map(([t, w], i) => <li key={t} className={i < 3 ? "done" : i === 3 ? "now" : undefined}><span>{t}<small>{w}</small></span></li>)}</ol>
        <div className="scr-foot"><button type="button" className="mini-btn" data-trail-next=""><span>Next event</span><Icon name="arrow" /></button><span className="scr-sub" aria-live="polite" data-trail-live="">Event 4 of {EVENTS.length}</span></div>
        <Note>Made-up patient and staff.</Note>
      </div>
    </div>
  );
}
const AUDIT: [string, string, string, string][] = [["12 Jan 10:24", "Proof of delivery saved", "K. Dunn, courier", "e"], ["11 Jan 14:20", "Supply released", RPH, "c"], ["11 Jan 13:47", "Accuracy check made", TECH, "c"], ["11 Jan 09:58", "Medication record viewed", RPH, "v"], ["8 Jan 16:05", "Delivery day changed", OFFICE, "e"]];
export function Audit() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Audit trail" meta={WHO} />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["c", "Checked"], ["e", "Changed"], ["v", "Viewed"]]} />
        <table className="tbl"><thead><tr><th scope="col">When</th><th scope="col">What</th><th scope="col">Who</th></tr></thead>
          <tbody>{AUDIT.map(([w, t, b, s]) => <tr key={w} data-s={s}><td>{w}</td><td><b>{t}</b></td><td>{b}</td></tr>)}</tbody></table>
        <Note>Made-up patient and staff.</Note>
      </div>
    </div>
  );
}

/* ---------------- 15. PMR and prescribing ---------------- */
export function Pmr() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="NYMO PMR" meta={WHO} />
      <div className="scr-body">
        <TabBar id="pm" label="Medication record" items={["Supplies", "Queries", "Allergies"]} />
        <Panel id="pm" i={0}><table className="tbl"><thead><tr><th scope="col">Supply</th><th scope="col">Medicine</th><th scope="col">Batch</th></tr></thead><tbody>{[["4, 11 January", "EX-4390"], ["3, 16 November", "EX-4351"], ["2, 21 September", "EX-4302"]].map(([s, b]) => <tr key={s}><td>{s}</td><td><b>{MED}</b><small>Eight weeks</small></td><td>{b}</td></tr>)}</tbody></table></Panel>
        <Panel id="pm" i={1}><ul className="rv two-col"><li><span className="rv-n"><b>Interval on the prescription</b><small>Ward confirmed every two weeks, 6 January</small></span><Status tone="ok">Resolved</Status></li><li><span className="rv-n"><b>Travel in February</b><small>Asked for an early supply, 8 January</small></span><Status tone="info" icon="history">With the ward</Status></li></ul></Panel>
        <Panel id="pm" i={2}><p className="flag"><Icon name="alert" />Latex. Use the latex-free sundries pack.</p><p className="scr-sub">Confirmed with the patient on the welcome call.</p></Panel>
        <Note>Made-up patient and medicine.</Note>
      </div>
    </div>
  );
}
export function Rx() {
  return (
    <div className="screen" data-pick="">
      <Bar app="Prescription RX-2093" meta={WHO} />
      <div className="scr-body">
        <Picks label="Version" two out={[["med", "Medicine"], ["dose", "Directions"], ["cover", "Covers"], ["by", "Signed"], ["pmr", "In NYMO PMR"]]} items={[
          { n: "Current version", k: "6 January", v: { med: `${MED}, made-up pen`, dose: "One dose every two weeks", cover: "Six supplies of eight weeks", by: `Dr P. Lindqvist, ${HOSP[0]}`, pmr: "Received as written, nothing retyped" } },
          { n: "Earlier version", k: "4 January, replaced", v: { med: `${MED}, made-up pen`, dose: "One dose every week, corrected by the ward", cover: "Six supplies of eight weeks", by: `Dr P. Lindqvist, ${HOSP[0]}`, pmr: "Kept for the record, never supplied" } },
        ]} />
        <Note>Made-up prescription.</Note>
      </div>
    </div>
  );
}

/* ---------------- 16. AI documentation: the nurse’s note beside the drafted summary (brief section 10) ---------------- */
export function AiNote() {
  return (
    <div className="ai2 is-waiting" data-ai="">
      <div className="screen ai-doc">
        <Bar app="Visit note" meta="13 January" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">{WHO}</div><Status tone="grey" icon="pen">Nurse’s note</Status></div>
          <div className="letter">
            <p data-line="1">First training visit. E. watched, then did it herself with prompts.</p>
            <p data-line="2">Bit nervous about doing it alone. Would like one more visit.</p>
            <p data-line="3">Parcel in the fridge, middle shelf. Knows what to do if the fridge fails.</p>
            <p data-line="4">Leaflet left. Next visit in two weeks?</p>
          </div>
          <p className="scr-sub"><Icon name="user" className="inl" />Written by {NURSE}</p>
        </div>
      </div>
      <div className="screen ai-final">
        <Bar app="NYMO Smart AI" meta="Summary" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">For {HOSP[0]}</div><span className="pill pill-warn" data-ai-state="">Waiting for approval</span></div>
          <div className="letter">
            <p data-line="1">Eleanor completed her first training visit and managed with prompts.</p>
            <p data-line="2">She has asked for one more supported visit before going it alone.</p>
            <p data-line="3">Storage at home was checked, and she knows who to call.</p>
            <p data-line="4">A second visit is suggested for 27 January.</p>
          </div>
          <div className="stamp" hidden data-approved=""><Icon name="shield" /><div><b>Approved by M. Adeyemi</b><small><span data-approved-time=""></span>, saved to the record</small></div><button type="button" className="mini-btn ghost" data-ai-reset="">Undo</button></div>
          <div className="ai-tools" data-ai-wait=""><button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Approve summary</span></button><span className="scr-sub">Nothing is saved or shared until the nurse approves it.</span></div>
        </div>
      </div>
    </div>
  );
}

export const MOCKS: Record<MockName, () => ReactNode> = {
  today: Today, journey: Journey, bench: Bench, register: Welcome, referral: Referral, due: DueList, remind: Reminders, checks: Checks, release: Release,
  stock: Stock, consignment: Consignment, coldchain: ColdChain, round: Round, portals: Portals, visits: Visits, kpis: Kpis, events: Events,
  pmr: Pmr, rx: Rx, audit: Audit, ai: AiNote,
};
/** These sit flat; every other screen floats on the 3D stage */
export const UNSTAGED = new Set<MockName>(["portals", "ai", "journey"]);
