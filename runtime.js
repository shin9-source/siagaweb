// SiagaWeb browser runtime: validates and runs the published agent network.
// Built-in rule agents work with no API key; BYOK is optional.
export function validateNetwork(net) {
  const errors = [];
  if (!net?.metadata?.front_agent) errors.push("missing front_agent");
  const names = new Set();
  for (const t of net?.tools ?? []) {
    if (names.has(t.name)) errors.push(`duplicate agent ${t.name}`);
    names.add(t.name);
  }
  if (net?.metadata?.front_agent && !names.has(net.metadata.front_agent))
    errors.push("front_agent not in tools");
  for (const t of net?.tools ?? [])
    for (const dep of t.tools ?? [])
      if (typeof dep === "string" && !dep.startsWith("http") && !names.has(dep))
        errors.push(`${t.name} references unknown agent ${dep}`);
  return errors;
}

export function riskTriage({ waterCm = 0, risingFast = false, vulnerable = false }) {
  let score = Math.min(60, waterCm); // knee height ~50cm dominates
  if (risingFast) score += 25;
  if (vulnerable) score += 15;
  score = Math.min(100, score);
  const level = score >= 70 ? "DARURAT" : score >= 40 ? "SIAGA" : "WASPADA";
  const action =
    level === "DARURAT"
      ? "Pindah ke tempat tinggi sekarang, hubungi 112 / BPBD setempat."
      : level === "SIAGA"
        ? "Siapkan tas siaga, matikan listrik bila air masuk rumah, pantau ketinggian tiap 15 menit."
        : "Pantau info resmi BMKG/BPBD, siapkan dokumen dan obat dalam satu tas.";
  return { score, level, action };
}

export function checklist({ children = false, elderly = false, pets = false } = {}) {
  const items = ["KTP/KK & dokumen penting (plastik kedap air)", "Obat pribadi 3 hari", "Air minum 3 liter/orang", "Power bank + senter", "Uang tunai secukupnya", "Pakaian ganti kering"];
  if (children) items.push("Susu/makanan bayi + popok");
  if (elderly) items.push("Obat rutin lansia + alat bantu jalan");
  if (pets) items.push("Makanan hewan + tali/kandang portabel");
  return items;
}

export function commsDraft({ location = "", condition = "", needs = "", headcount = 1 }) {
  return `Info banjir ${location}: kondisi ${condition}. Di rumah ${headcount} orang. Butuh: ${needs || "-"}. Mohon pantauan, terima kasih.`;
}

export async function runNetwork(net, input) {
  const errors = validateNetwork(net);
  if (errors.length) throw new Error("Invalid network: " + errors.join("; "));
  const trace = ["coordinator"];
  const risk = riskTriage(input); trace.push("risk_triage");
  const items = checklist(input); trace.push("checklist");
  const message = commsDraft(input); trace.push("comms");
  return { trace, risk, checklist: items, message };
}
