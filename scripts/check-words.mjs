/* Wording rules from the brief, tested on the built pages (run `npm run build` first).
   1. NYMO is software only: no page may say NYMO supplies, dispenses, delivers or prescribes.
   2. No medicine, brand or drug company is named. Medicines in the screens have made-up names (Examplin, Samplexa, Fictanol).
   3. "Patient", never "customer" or "client". "Medicine", never "drug".
   4. NYMO helps keep the records the standards ask for. It never makes a service compliant, and nothing "meets" or is "approved by" a standard.
   5. "Clinical homecare software", never plain "homecare software": that is social care, a different market.
   6. The AI and the software flag and draft. People decide. */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const root = join(process.cwd(), ".next", "server", "app");
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) files.push(p); } })(root);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<(?:img|meta)[^>]*?(?:alt|content)="([^"]*)"[^>]*>/g, " $1. ").replace(/<\/(p|li|h\d|b|dd|small|div)>/g, ". ").replace(/<[^>]+>/g, " ").replace(/&#x27;|&rsquo;|’/g, "'").replace(/\s+/g, " ").replace(/(\. ?)+/g, ". ");
const RULES = [
  [/(?<!does )\b(we|NYMO) (will |can |also )?(suppl(y|ies)|dispenses?|delivers?|prescribes?) /i, "NYMO doing the supply"],
  [/\b(adalimumab|etanercept|insulin|methotrexate|semaglutide|tirzepatide|infliximab|trastuzumab|interferon|somatropin|heparin|humira|enbrel|dupixent|ozempic|mounjaro|abbvie|novartis|pfizer|sanofi|roche|amgen|sciensus|healthnet|lloyds)\w*\b/i, "a real medicine or company"],
  [/\bdrugs?\b|\bcustomers?\b|\bclients?\b/i, "use medicine and patient"],
  [/\b(fully |RPS[- ]|MHRA[- ]|GDP[- ]|CQC[- ])compliant\b|(meets?|guarantee\w*|satisf\w+) (the )?(RPS|MHRA|GDP|CQC|national|homecare) (professional )?(standards?|KPIs?)|approved by (the )?(RPS|MHRA|CQC|NHS)|(RPS|MHRA|NHS|CQC)[- ]approved/i, "compliance claim"],
  [/(?<!clinical |nymo clinical )homecare software\b/i, "social care market"],
  [/\b(AI|NYMO) (will )?(decides|chooses|diagnos\w+|releases|prescribes)\b/i, "software deciding"],
  [/employe[er]s?\b|occupational|SEQOHS|surveillance|questionnaire/i, "words from another NYMO site"],
  [/never miss(es|ed)?\b|100%|zero missed|guaranteed?\b/i, "promise"],
];
let bad = 0;
for (const p of files) {
  const f = relative(root, p), all = text(readFileSync(p, "utf8"));
  for (const [rule, why] of RULES) for (const m of all.matchAll(new RegExp(rule, rule.flags + "g"))) {
    if (/customer/i.test(m[0]) && /^(terms|privacy-policy)/.test(f)) continue; // NYMO's own customers, in the legal pages
    const near = all.slice(Math.max(0, m.index - 50), m.index + m[0].length + 30);
    bad++; console.error(`${f} (${why}): "${near.trim()}"`);
  }
}
console.log(`${files.length} pages checked, ${bad} problem${bad === 1 ? "" : "s"}.`);
process.exit(bad ? 1 : 0);
