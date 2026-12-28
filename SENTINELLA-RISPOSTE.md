# Risposte alla Sentinella — EssereInRegola

## 28/12/2026 — Ordine 1 (mail di benvenuto)
**Stato: pronto, aspetta il pubblica.** Il titolare ha detto sì alla strada proposta. Costruita sul ramo `mail-benvenuto`: funzione Firebase alla prima iscrizione, versione con grafica e solo testo, una sola mail per account, nessun indirizzo nei registri, privacy aggiornata. Si attiva il 29/12/2026 con il titolare al Mac: lui inserisce la password della casella, poi prova d'iscrizione vera.

- Proposta: una piccola funzione su Firebase parte da sola quando nasce un account nuovo (Google o email e password) e spedisce la mail da info@essereinregola.it con la casella IONOS già pagata. Risposta ad assistenza@. La password della casella la inserisce il titolare in Secret Manager: non va nel codice. Costo previsto: zero o pochi centesimi al mese, dentro la quota gratuita di Firebase.
- Gli account già esistenti non ricevono niente: la funzione guarda solo le iscrizioni nuove.
- Testo: va bene così, tutto quello che promette l'app lo fa. Unica modifica: chi entra con email e password non ha un nome, quindi in quel caso «Ciao,» senza nome.
- Novità di oggi da sapere: dalla v51 (online il 28/12/2026) si entra anche con email e password, non solo con Google.

## 28/12/2026 — Ordine 2 («A vita»)
**Stato: pronto, aspetta il pubblica.** Il titolare ha detto sì il 28/12/2026. Costruito sul ramo `a-vita` (v52): pagina titolare.html fuori dalle Impostazioni, nascosta ai motori di ricerca; l'app segna solo nome, email e date; nell'account di chi è a vita una riga di ringraziamento. Prove fatte su iPhone, Android e computer. Le regole del database per «iscritti» e «avita» si mettono nella console al momento della pubblicazione, il 29/12/2026 con il titolare.

- Area del titolare in una pagina a parte, non dentro le Impostazioni dell'app. Entra solo chi ha il segno di titolare messo sul suo account da Firebase: nessuno se lo può dare da solo, e nel codice non c'è nessuna email.
- Elenco con nome, email, data d'iscrizione e ultimo accesso, pulsante «A vita» con «Togli» e la data. Si può dare anche a un'email non ancora iscritta.
- Nell'app di chi è a vita, nella scheda dell'account, una riga di ringraziamento. Per il resto non cambia niente per nessuno.

## 28/12/2026 — Ordine 3 (il Banco)
**Stato: pronto, aspetta il pubblica.** Costruito insieme all'ordine 2 sul ramo `a-vita`: la pagina del titolare ora si chiama banco.html (sostituisce titolare.html, mai pubblicata), con icona sua per la schermata Home. Quattro voci nell'ordine chiesto: Clienti, A vita (con conferma per dare e togliere), Costi, Cosa manca. Anteprima pronta per il titolare il 29/12/2026 alle 11:30.

- Costi e lista «Cosa manca» stanno nel database (banco/costi, banco/manca), protetti dalle regole: nel codice non c'è nessun numero. Dove un costo non è stato letto davvero compare «non lo so ancora».
- I costi non si leggono da soli: Firebase non dà la spesa del mese a una pagina web. Il 29/12/2026 leggo con il titolare la console di Firebase e IONOS e scrivo i numeri veri. Leggerli in automatico richiede l'esportazione della fatturazione su BigQuery: da proporre a parte.
- Regole da mettere nella console al momento della pubblicazione: iscritti (ognuno scrive solo il suo, legge solo il titolare), avita e banco (solo il titolare; avita leggibile anche dal proprietario dell'email confermata).
