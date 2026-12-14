// =========================================================
// EssereInRegola — controllo automatico delle scadenze
// Parte ogni ora (GitHub Actions). Per ogni account che ha
// acceso le notifiche e ha scelto quest'ora, legge le scadenze
// (documenti, scadenze aggiunte a mano, cassetta di pronto
// soccorso) e manda UNA notifica con quelle che scadono fra 30
// giorni, fra 7 giorni, oggi, o che sono scadute da 7 giorni.
// Non manda niente due volte nello stesso giorno.
// Variabili: FORZA=1 ignora ora e giorno (per le prove),
//            SOLO_UID=xxx lavora su un solo account.
// =========================================================
import { initializeApp } from 'firebase-admin/app';
import { GoogleAuth } from 'google-auth-library';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

// L'accesso arriva da GitHub tramite Google (federazione d'identità, senza chiavi).
// firebase-admin non legge da solo questo tipo di accesso: glielo passo io.
const auth = new GoogleAuth({ scopes: ['https://www.googleapis.com/auth/cloud-platform'] });
const credenziale = {
  async getAccessToken() {
    const client = await auth.getClient();
    const t = await client.getAccessToken();
    const scade = client.credentials && client.credentials.expiry_date;
    return { access_token: t.token, expires_in: scade ? Math.max(60, Math.floor((scade - Date.now()) / 1000)) : 3000 };
  }
};
initializeApp({ credential: credenziale, projectId: 'essereinregola' });
const db = getFirestore();
const msg = getMessaging();

const FORZA = process.env.FORZA === '1' || process.env.FORZA === 'true';
const SOLO = (process.env.SOLO_UID || '').trim();
const URL_APP = 'https://essereinregola.it/app.html?vai=scadenze';
const ICONA = 'https://essereinregola.it/icon-192.png';

const roma = new Date();
const oraRoma = parseInt(new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', hour12: false }).format(roma), 10);
const oggi = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(roma); // AAAA-MM-GG
const giorni = ds => Math.round((Date.UTC(...ds.split('-').map((v, i) => i === 1 ? v - 1 : +v)) - Date.UTC(...oggi.split('-').map((v, i) => i === 1 ? v - 1 : +v))) / 86400000);
const piuUnMese = ds => { const [a, m, g] = ds.split('-').map(Number); const d = new Date(Date.UTC(a, m, g)); return d.toISOString().slice(0, 10); };
const ONDATE = new Set([30, 7, 0, -7]);
const PRESIDI = { guanti: 'Guanti sterili', iodio: 'Disinfettante (iodopovidone)', fisio: 'Soluzione fisiologica', garza10: 'Garze sterili 10 × 10', garza18: 'Garze sterili 18 × 40', teli: 'Teli sterili', pinzette: 'Pinzette sterili', cerotti: 'Cerotti', rotolo: 'Rotolo di cerotto', ghiaccio: 'Ghiaccio pronto uso' };

const leggi = d => { try { const x = d.data(); return x && x.j ? JSON.parse(x.j) : null; } catch (e) { return null; } };

function frase(g) {
  if (g === 0) return 'scade oggi';
  if (g === 7) return 'scade fra 7 giorni';
  if (g === 30) return 'scade fra 30 giorni';
  return 'è scaduto da una settimana';
}

async function perAccount(ref) {
  const uid = ref.id;
  const appDoc = await ref.collection('settings').doc('app').get();
  const app = appDoc.exists ? leggi(appDoc) : null;
  if (!app || !app.notifOn) return 'notifiche spente';
  const ora = app.notifOra !== undefined ? app.notifOra : 9;
  if (!FORZA && ora !== oraRoma) return 'non è la sua ora';

  const tokSnap = await ref.collection('notifiche').where('attivo', '==', true).get();
  const tokens = []; tokSnap.forEach(d => { if (d.data().token) tokens.push({ id: d.id, t: d.data().token }); });
  if (!tokens.length) return 'nessun telefono iscritto';

  const giaFatto = await ref.collection('avvisi').doc(oggi).get();
  if (giaFatto.exists && !FORZA) return 'già avvisato oggi';

  const locali = app.locali || [];
  const piuLocali = locali.length > 1;
  const voci = [];
  const aggiungi = (nome, data, loc) => {
    if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data)) return;
    const g = giorni(data);
    if (!ONDATE.has(g)) return;
    voci.push({ g, testo: nome + (piuLocali && locali[loc] ? ' (' + locali[loc] + ')' : '') + ': ' + frase(g), nome });
  };

  const docs = await ref.collection('docs').get();
  docs.forEach(d => { const r = leggi(d); if (r && r.scadenza) aggiungi(r.nome || 'Documento', r.scadenza, r.locale); });
  (app.scadenze || []).forEach(s => aggiungi(s.nome || 'Scadenza', s.data, s.locale));

  const casDoc = await ref.collection('settings').doc('cassette').get();
  const cas = casDoc.exists ? (leggi(casDoc) || {}).v || {} : {};
  for (const k of Object.keys(cas)) {
    const c = cas[k] || {}, loc = +k;
    for (const [id, x] of Object.entries(c.voci || {})) {
      if (x && x.ok && x.scad) aggiungi('Cassetta pronto soccorso, ' + (PRESIDI[id] || id).toLowerCase(), x.scad, loc);
    }
    if (c.ultimo) {
      const prossimo = piuUnMese(c.ultimo), g = giorni(prossimo);
      if (g === 0 || g === -7) voci.push({ g, testo: 'Cassetta pronto soccorso' + (piuLocali && locali[loc] ? ' (' + locali[loc] + ')' : '') + ': ' + (g === 0 ? 'oggi tocca il controllo del mese' : 'il controllo del mese è indietro di una settimana'), nome: 'Controllo cassetta' });
    }
  }

  if (!voci.length && !FORZA) return 'niente da segnalare';
  const ordine = { 0: 0, '-7': 1, 7: 2, 30: 3 };
  voci.sort((a, b) => ordine[a.g] - ordine[b.g]);

  let titolo, testo;
  if (!voci.length) { titolo = 'Prova: le notifiche funzionano'; testo = 'Quando qualcosa sta per scadere, ti avviso qui.'; }
  else if (voci.length === 1) {
    const v = voci[0];
    titolo = v.g === 0 ? 'Scade oggi' : v.g === -7 ? 'Ancora scaduto' : v.g === 7 ? 'Scade fra 7 giorni' : 'Scade fra 30 giorni';
    testo = v.testo + '. Tocca per vedere.';
  } else {
    titolo = voci.length + ' scadenze da guardare';
    testo = voci.slice(0, 3).map(v => v.testo).join('\n') + (voci.length > 3 ? '\ne altre ' + (voci.length - 3) + '.' : '');
  }

  const res = await msg.sendEachForMulticast({
    tokens: tokens.map(x => x.t),
    webpush: { notification: { title: titolo, body: testo, icon: ICONA, tag: 'scadenze-' + oggi }, fcmOptions: { link: URL_APP } },
    data: { url: URL_APP, titolo, testo }
  });
  let ok = 0;
  await Promise.all(res.responses.map(async (r, i) => {
    if (r.success) { ok++; return; }
    const cod = r.error && r.error.code;
    if (cod === 'messaging/registration-token-not-registered' || cod === 'messaging/invalid-registration-token' || cod === 'messaging/invalid-argument')
      await ref.collection('notifiche').doc(tokens[i].id).set({ attivo: false, spento: Date.now() }, { merge: true });
  }));
  if (ok) await ref.collection('avvisi').doc(oggi).set({ giorno: oggi, ts: Date.now(), titolo, voci: voci.map(v => v.testo) });
  return 'mandate ' + ok + ' su ' + tokens.length + ' (' + voci.length + ' scadenze) — uid ' + uid.slice(0, 6);
}

const refs = SOLO ? [db.collection('utenti').doc(SOLO)] : await db.collection('utenti').listDocuments();
console.log('Controllo del ' + oggi + ', ore ' + oraRoma + ' a Roma, account: ' + refs.length + (FORZA ? ' (prova forzata)' : ''));
let errori = 0;
for (const ref of refs) {
  try { const esito = await perAccount(ref); if (/^mandate/.test(esito) || FORZA) console.log('-', esito); }
  catch (e) { errori++; console.error('Errore su un account:', e.message); }
}
console.log('Fatto.' + (errori ? ' Errori: ' + errori : ''));
if (errori && errori === refs.length) process.exit(1);
