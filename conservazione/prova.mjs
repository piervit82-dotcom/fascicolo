// =========================================================
// EssereInRegola — PROVA A VUOTO della cancellazione dopo la prova
// (ordine 12 della Sentinella). QUESTO FILE NON CANCELLA NIENTE:
// legge e conta. Non contiene nessuna istruzione di cancellazione.
//
// Regola decisa dal titolare: se la prova finisce e la persona non
// si abbona, i dati restano 6 mesi dalla fine della prova, poi si
// cancellano. Per chi era già iscritto i 6 mesi partono dal giorno
// in cui ha ricevuto l'avviso della novità, mai prima.
//
// Mai toccati: chi paga (abbonati/{uid}), chi ha «A vita»
// (avita/{email}), i conti del titolare (variabile segreta
// TITOLARI, email separate da virgola), chi è ancora in prova.
// Mai cancellato chi non ha ricevuto per mail sia l'avviso dei
// 30 giorni sia quello dei 7 giorni (conservazione/{uid}).
//
// Il deposito è pubblico e i registri di GitHub si leggono da
// fuori: qui si stampano SOLO numeri. L'elenco con le email va,
// se SCRIVI_BANCO=1, nel documento privato banco/conservazione,
// che vede solo il titolare dal Banco.
// =========================================================
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ credential: applicationDefault(), projectId: 'essereinregola' });
const db = getFirestore();

const GIORNO = 86400000;
const PROVA_GIORNI = 30;
const ora = Date.now();
const TITOLARI = new Set((process.env.TITOLARI || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean));
const SCRIVI = process.env.SCRIVI_BANCO === '1';
const piuMesi = (ts, n) => { const d = new Date(ts); d.setMonth(d.getMonth() + n); return d.getTime(); };
const ms = v => (v && typeof v.toMillis === 'function') ? v.toMillis() : (typeof v === 'number' ? v : 0);
const data = ts => ts ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(ts)) : '';

const leggi = async nome => { const m = new Map(); (await db.collection(nome).get()).forEach(d => m.set(d.id, d.data())); return m; };
const [iscritti, avita, abbonati, conservazione] = await Promise.all(
  ['iscritti', 'avita', 'abbonati', 'conservazione'].map(leggi));

const conti = { totale: 0, titolare: 0, avita: 0, abbonato: 0, inProva: 0, senzaAvvisoNovita: 0, nelPeriodo: 0, avvisiMancanti: 0, sarebbeCancellato: 0, dataIscrizioneIllegibile: 0 };
const elenco = [];
for (const [uid, x] of iscritti) {
  conti.totale++;
  const email = String(x.email || '').toLowerCase();
  const dal = ms(x.dal);
  let stato, scade = null;
  if (email && TITOLARI.has(email)) stato = 'titolare';
  else if (email && avita.has(email)) stato = 'avita';
  else if (abbonati.has(uid)) stato = 'abbonato';
  else if (!dal) stato = 'dataIscrizioneIllegibile';
  else if (ora < dal + PROVA_GIORNI * GIORNO) stato = 'inProva';
  else {
    const c = conservazione.get(uid) || {};
    const novita = ms(c.novitaAvvisata);   // giorno dell'avviso della novità (solo per chi era già iscritto)
    const nuovo = !!c.regolaGiaNota;        // iscritto quando la regola dei 6 mesi era già scritta
    if (!nuovo && !novita) stato = 'senzaAvvisoNovita';
    else {
      const inizio = Math.max(dal + PROVA_GIORNI * GIORNO, novita || 0);
      scade = piuMesi(inizio, 6);
      if (ora < scade) stato = 'nelPeriodo';
      else if (!(c.avviso30 && c.avviso30.mail === true) || !(c.avviso7 && c.avviso7.mail === true)) stato = 'avvisiMancanti';
      else stato = 'sarebbeCancellato';
    }
  }
  conti[stato]++;
  elenco.push({ email, stato, iscritto: data(dal), scade: data(scade) });
}

console.log('PROVA A VUOTO — nessun dato è stato cancellato.');
console.log('Account letti:', conti.totale);
console.log('Mai toccati — conti del titolare:', conti.titolare, '· A vita:', conti.avita, '· abbonati:', conti.abbonato, '· ancora in prova:', conti.inProva);
console.log('Non ancora avvisati della novità (non partono):', conti.senzaAvvisoNovita);
console.log('Dentro i 6 mesi:', conti.nelPeriodo);
console.log('Scaduti ma senza i due avvisi per mail (NON si cancellano):', conti.avvisiMancanti);
console.log('Verrebbero cancellati se la cancellazione fosse accesa:', conti.sarebbeCancellato);
if (conti.dataIscrizioneIllegibile) console.log('Data di iscrizione non leggibile (NON si cancellano):', conti.dataIscrizioneIllegibile);

if (SCRIVI) {
  await db.collection('banco').doc('conservazione').set({ provaA_vuoto: true, quando: ora, conti, elenco });
  console.log('Elenco scritto nel Banco (privato).');
}
