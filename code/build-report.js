// n8n Code node ("Run Once for All Items")
// Crea il report HTML dei lead (Gotenberg lo trasforma in PDF).
const leads = $input.all().map(i => i.json).sort((a, b) => (b.score || 0) - (a.score || 0));
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const oggi = new Date().toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' });
const count = p => leads.filter(l => l.priorita === p).length;
const media = leads.length ? Math.round(leads.reduce((s, l) => s + (Number(l.score) || 0), 0) / leads.length) : 0;
const color = p => ({ alta: '#2b8a3e', media: '#e67700', bassa: '#868e96' }[p] || '#868e96');

const rows = leads.map((l, i) => `
  <tr>
    <td>${i + 1}</td>
    <td><b>${esc(l.azienda)}</b><br><small>${esc(l.settore)}</small></td>
    <td>${esc(l.citta)}</td>
    <td>${esc(l.email) || '—'}<br><small>${esc(l.telefono)}</small></td>
    <td class="num">${Number(l.score) || 0}</td>
    <td><span class="tag" style="background:${color(l.priorita)}">${esc(l.priorita)}</span></td>
  </tr>`).join('');

const html = `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>Report lead</title>
<style>
  @page { size: A4; margin: 18mm 14mm; }
  body { font-family: Arial, Helvetica, sans-serif; color: #212529; font-size: 11pt; }
  h1 { margin: 0; font-size: 20pt; } .sub { color: #868e96; margin: 4px 0 18px; }
  .kpi { display: flex; gap: 10px; margin-bottom: 18px; }
  .kpi div { flex: 1; border: 1px solid #dee2e6; border-radius: 6px; padding: 10px; }
  .kpi b { display: block; font-size: 18pt; }
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; background: #f1f3f5; padding: 7px; font-size: 9.5pt; }
  td { padding: 7px; border-bottom: 1px solid #e9ecef; vertical-align: top; }
  small { color: #868e96; } .num { text-align: right; font-weight: bold; }
  .tag { color: #fff; padding: 2px 8px; border-radius: 10px; font-size: 9pt; }
  tr { page-break-inside: avoid; }
</style></head><body>
<h1>Report lead</h1>
<div class="sub">Generato automaticamente con n8n · ${oggi}</div>
<div class="kpi">
  <div>Lead totali<b>${leads.length}</b></div>
  <div>Priorità alta<b style="color:#2b8a3e">${count('alta')}</b></div>
  <div>Priorità media<b style="color:#e67700">${count('media')}</b></div>
  <div>Score medio<b>${media}</b></div>
</div>
<table><thead><tr><th>#</th><th>Azienda</th><th>Città</th><th>Contatti</th><th>Score</th><th>Priorità</th></tr></thead>
<tbody>${rows}</tbody></table>
</body></html>`;

return [{ json: { html, leads: leads.length } }];
