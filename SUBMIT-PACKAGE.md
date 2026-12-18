# SiagaWeb — Paket Siap Submit

Kompetisi: Open Agentic Web Challenge (Devpost). Pool ±Rp181 juta, juara 1 ±Rp90,5 juta.
Deadline: 11 Januari 2027 23:00 WIB. Gratis, online, individu dewasa Indonesia eligible, tanpa post X.
Status: prototipe jadi, test lolos 18 Desember 2026 (skor 95 DARURAT pada skenario uji). Belum daftar/hosting publik/submit — menunggu OK guru.

## Isi repo publik-ready
- `agent-manifest.json` — manifest jaringan agen (wajib URL publik .json saat submit)
- `agent-network.json` — graf agen data-only: coordinator → risk_triage, checklist, comms
- `runtime.js` — runtime browser validasi + jalankan graf, rule agents bawaan, tanpa API key (BYOK opsional)
- `index.html` — antarmuka
- `test.mjs` — `node test.mjs` → ALL TESTS PASS
- `README.md`, `LICENSE` (MIT), `.gitignore`

## Deskripsi submit (siap tempel, Inggris)
SiagaWeb is a portable multi-agent flood-preparedness network for Indonesian residents, built on the Worldwide Agentic Web MVP spec: a published agent-manifest.json, a resolved data-only agent-network.json (Neuro SAN data model), and a browser runtime that validates and runs the graph with built-in rule agents — no API key required. A coordinator agent routes resident reports to risk triage, an evacuation checklist agent, and a comms agent that drafts clear Bahasa Indonesia alerts (e.g. score 95 = DARURAT: move to high ground, call 112/BPBD).

## Skrip demo video (<2 menit, suara guru sendiri — narasi AI dilarang)
1. (0:00) "SiagaWeb: jaringan agen siaga banjir untuk warga Indonesia."
2. (0:15) Buka halaman publik, tunjuk manifest + graf agen coordinator → 3 agen.
3. (0:40) Input laporan banjir contoh → skor risiko + level DARURAT.
4. (1:05) Tunjuk checklist evakuasi + draf pesan peringatan Bahasa Indonesia.
5. (1:35) Terminal `node test.mjs` ALL TESTS PASS. Tutup satu kalimat manfaat.

## Checklist submit
- [ ] OK guru
- [ ] Daftar Devpost (akun sohyunk293)
- [ ] Hosting publik gratis HTTPS + CORS untuk agent-manifest.json/agent-network.json/index.html (GitHub Pages repo shin9-source)
- [ ] Screenshot antarmuka + hasil DARURAT
- [ ] Video YouTube <2 menit suara guru sesuai skrip
- [ ] Submit: URL .json publik + runtime + antarmuka + screenshot + video, sebelum 11 Januari 2027 23:00 WIB

## Langkah guru terkecil
Satu kata "gas" untuk daftar + hosting; satu rekaman suara <2 menit baca skrip di atas.
