// Testo della mail di benvenuto (approvato dal titolare il 28/12/2026).
// Versione con grafica e versione solo testo. Niente dati personali nei registri.
const APP = 'https://essereinregola.it/app.html';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Solo il primo nome, e solo se sembra un nome vero: altrimenti «Ciao,»
function primoNome(nome) {
  const n = String(nome || '').trim().split(/\s+/)[0] || '';
  if (!n || n.length > 30 || /[@\d<>]/.test(n)) return '';
  return n.charAt(0).toUpperCase() + n.slice(1);
}

function mailBenvenuto(nome) {
  const n = primoNome(nome);
  const saluto = n ? `Ciao ${n},` : 'Ciao,';
  const oggetto = 'Ti diamo il benvenuto in EssereInRegola';
  const testo = `${saluto}

grazie per la fiducia. Da oggi le carte del tuo locale stanno tutte in un posto solo.

Come funziona: ti dico quali documenti servono per ogni controllo, tu li carichi, io ti avviso prima che scadano.

Comincia da qui: apri il tuo locale e guarda quali documenti mancano.

Apri EssereInRegola: ${APP}

Se hai un dubbio rispondi a questa mail, ti aiutiamo volentieri.

A presto,
EssereInRegola
`;
  const f = "font-family:Archivo,'Helvetica Neue',Helvetica,Arial,sans-serif";
  const html = `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${oggetto}</title></head>
<body style="margin:0;padding:0;background:#ecebe2">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">Da oggi le carte del tuo locale stanno tutte in un posto solo.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ecebe2"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #d8d6c8">
<tr><td style="background:#1d4634;padding:22px 26px">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
  <td style="width:34px;height:34px;background:#ffffff;text-align:center;vertical-align:middle;${f};font-size:22px;font-weight:800;color:#1d4634;line-height:34px">&#10003;</td>
  <td style="padding-left:12px;${f};font-size:20px;font-weight:800;color:#ffffff;letter-spacing:-.01em">EssereInRegola</td>
  </tr></table>
</td></tr>
<tr><td style="padding:30px 26px 8px;${f};color:#1f1f1f;font-size:16px;line-height:1.6">
  <p style="margin:0 0 16px;font-size:17px;font-weight:700">${esc(saluto)}</p>
  <p style="margin:0 0 16px">grazie per la fiducia. Da oggi le carte del tuo locale stanno tutte in un posto solo.</p>
  <p style="margin:0 0 22px;padding:14px 16px;background:#f4f3ec;border-left:3px solid #1d4634"><b>Come funziona:</b> ti dico quali documenti servono per ogni controllo, tu li carichi, io ti avviso prima che scadano.</p>
  <p style="margin:0 0 18px">Comincia da qui: apri il tuo locale e guarda quali documenti mancano.</p>
</td></tr>
<tr><td align="center" style="padding:4px 26px 26px">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr><td align="center" style="background:#1d4634">
  <a href="${APP}" style="display:block;padding:16px 20px;${f};font-size:17px;font-weight:700;color:#ffffff;text-decoration:none">Apri EssereInRegola</a>
  </td></tr></table>
</td></tr>
<tr><td style="padding:0 26px 30px;${f};color:#1f1f1f;font-size:16px;line-height:1.6">
  <p style="margin:0 0 16px">Se hai un dubbio rispondi a questa mail, ti aiutiamo volentieri.</p>
  <p style="margin:0">A presto,<br><b>EssereInRegola</b></p>
</td></tr>
</table>
<p style="max-width:520px;margin:16px auto 0;${f};font-size:12px;line-height:1.5;color:#6b6a60;text-align:center">Ricevi questo messaggio perché hai appena creato il tuo account su EssereInRegola.<br><a href="https://essereinregola.it/privacy.html" style="color:#6b6a60">Informativa privacy</a></p>
</td></tr></table>
</body></html>`;
  return { oggetto, testo, html };
}
module.exports = { mailBenvenuto, primoNome };
