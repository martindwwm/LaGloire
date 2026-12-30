function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function openPrintSheet(title, bodyHtml) {
  const win = window.open('', '_blank', 'width=760,height=680');
  if (!win) return;
  const safeTitle = escapeHtml(title);
  win.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"/><title>${safeTitle}</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0f172a;padding:36px;margin:0}
    .sheet{max-width:620px;margin:0 auto;background:#fff;border:2px solid #0d1938;border-radius:16px;padding:32px;box-shadow:0 10px 30px rgba(0,0,0,.08)}
    .head{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #eab308;padding-bottom:16px;margin-bottom:22px}
    .brand{font-size:18px;font-weight:800;color:#0d1938;letter-spacing:.04em}
    .tag{background:#fef9c3;color:#854d0e;border:1px solid #eab308;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:18px 0;background:#f1f5f9;padding:16px;border-radius:12px}
    .lbl{font-size:11px;text-transform:uppercase;color:#64748b;display:block}
    .val{font-size:15px;font-weight:700;color:#0f172a}
    .foot{margin-top:24px;padding-top:14px;border-top:1px solid #e2e8f0;font-size:12px;color:#475569;display:flex;justify-content:space-between}
  </style></head><body><div class="sheet">${bodyHtml}</div>
  <script>window.onload=()=>{window.print();}</script></body></html>`);
  win.document.close();
}

export function printDonationReceipt(item, user, typeLabel, meta = {}) {
  const code = escapeHtml(`LG-${String(user?.id || 1).padStart(4, '0')}`);
  const date = escapeHtml(String(item.createdAt || '').slice(0, 10));
  const ref = escapeHtml(item.reference);
  const donorName = escapeHtml(user?.fullName || item.donorName);
  const donorEmail = escapeHtml(user?.email || item.donorEmail);
  const safeType = escapeHtml(typeLabel);
  const safeAmount = escapeHtml(`${Number(item.amount).toLocaleString()} ${item.currency}`);
  const safeStatus = escapeHtml(meta.statusLabel || 'Confirmé & Vérifié');
  const safePayment = meta.paymentLabel ? escapeHtml(meta.paymentLabel) : '';
  const safeIntention = item.prayerIntention ? escapeHtml(item.prayerIntention) : '';

  openPrintSheet(`Recu-${item.reference}`, `
    <div class="head">
      <div><div class="brand">LAGLOIRE DE DIEU · CONFÉRENCE &amp; MINISTÈRE</div><small>Attestation &amp; Reçu Officiel d'Offrande</small></div>
      <span class="tag">${ref}</span>
    </div>
    <p>Donateur Membre : <strong>${donorName}</strong> (${code}) — ${donorEmail}</p>
    <div class="grid">
      <div><span class="lbl">Type d'offrande</span><span class="val">${safeType}</span></div>
      <div><span class="lbl">Montant enregistré</span><span class="val">${safeAmount}</span></div>
      <div><span class="lbl">Date</span><span class="val">${date}</span></div>
      <div><span class="lbl">Statut</span><span class="val">${safeStatus}</span></div>
      ${safePayment ? `<div><span class="lbl">Mode de règlement</span><span class="val">${safePayment}</span></div>` : ''}
    </div>
    ${safeIntention ? `<p><em>Intention associée : « ${safeIntention} »</em></p>` : ''}
    <div class="foot"><span>LaGloire de dieu — Document officiel</span><span>Certifié le ${date}</span></div>
  `);
}

export function printMemberCard(user, roleLabel) {
  const code = escapeHtml(`LG-${String(user?.id || 1).padStart(4, '0')}`);
  const since = escapeHtml(user?.createdAt ? user.createdAt.slice(0, 10) : '—');
  const fullName = escapeHtml(user?.fullName || '');
  const email = escapeHtml(user?.email || '');
  const safeRole = escapeHtml(roleLabel);

  openPrintSheet(`Carte-Membre-${code}`, `
    <div class="head">
      <div><div class="brand">LAGLOIRE DE DIEU · CONFÉRENCE &amp; MINISTÈRE</div><small>Carte Officielle de Membre</small></div>
      <span class="tag">#${code}</span>
    </div>
    <h2 style="margin:0 0 4px">${fullName}</h2>
    <p style="margin:0;color:#475569">${email}</p>
    <div class="grid">
      <div><span class="lbl">N° Membre</span><span class="val">#${code}</span></div>
      <div><span class="lbl">Engagement</span><span class="val">${safeRole}</span></div>
      <div><span class="lbl">Membre depuis</span><span class="val">${since}</span></div>
      <div><span class="lbl">Statut</span><span class="val">Membre Actif</span></div>
    </div>
    <p style="font-style:italic;color:#334155">« Car nous sommes ouvriers avec Dieu. » — 1 Corinthiens 3:9</p>
  `);
}
