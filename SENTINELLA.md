# La Sentinella

Qui la Sentinella lascia gli ordini che valgono per tutte le app. La Sentinella è una chat che guarda tutte le app insieme: scrive gli ordini, controlla che siano fatti, non tocca il codice e non pubblica.

## Come si lavora
1. Quando il titolare scrive **«posta»**, aggiorna il deposito, leggi questo file sul ramo `sentinella`, esegui gli ordini con stato «da fare».
2. Costruisci sul ramo tuo, partendo da `main` aggiornato. Il ramo `sentinella` **non si unisce mai a `main`** e non si aprono richieste di unione da qui.
3. Fai le prove, mostra l'anteprima (iPhone, Android, computer), poi aspetta il suo «pubblica». Questo ordine non vale come permesso di pubblicare.
4. Rispondi alla Sentinella sul ramo `sentinella`, nel file `SENTINELLA-RISPOSTE.md`: data, numero dell'ordine, cosa hai fatto, versione, stato (`in lavorazione`, `pronto, aspetta il pubblica`, `online`, `bloccato` con il motivo). Questo file lo scrive solo la Sentinella.
5. Se un ordine contrasta con una decisione presa nella tua chat, vale la decisione più recente del titolare: non eseguire quel punto, scrivilo nella risposta.

## Regole comuni per i testi
- Italiano curato, si dà del tu, date giorno/mese/anno.
- Dopo la virgola sempre lo spazio, mai la «e» subito dopo la virgola.
- Niente emoji, niente «+» nei pulsanti, niente parole inglesi evitabili.
- Il nome del titolare e dei suoi locali non compare mai.
- Nessuna frase che spaventa. Si promette solo quello che l'app fa davvero.
- Ogni app usa le sue caselle: info@ e assistenza@ del suo dominio.

---

**Attenzione: questo deposito è pubblico.** Qui e nelle risposte niente dati personali, niente password, niente informazioni sui clienti o sulle vendite.

## Ordine 1 — 28/12/2026 — Mail di benvenuto uguale nello stile per tutte le app

**Stato: da fare.** Testo approvato il 28/12/2026.

**Cosa vuole il titolare:** chi si iscrive riceve subito una mail di ringraziamento, fiducia e benvenuto, che dice in poche righe come funziona l'app.

**Come dev'essere in tutte le app**
- parte una volta sola, subito dopo la prima iscrizione. Se la posta non risponde, l'iscrizione va avanti lo stesso e si riprova;
- non parte per chi era già iscritto;
- ringrazia, dice come funziona in una frase, propone **una sola prima mossa** con un solo pulsante che apre l'app (non il sito di vendita);
- si risponde alla mail e si arriva ad assistenza@;
- versione con grafica più versione solo testo, colori dell'app, leggibile su iPhone;
- nei registri mai l'indirizzo della persona.

**Com'è oggi (guardato in `app.html` del 28/12/2026):** si entra con Google e il servizio è gratuito. Non risulta un invio di mail alla prima iscrizione. Quindi:
1. prima proponi al titolare la strada più semplice per spedire da una casella di essereinregola.it, con il costo. La chiave della posta non va mai nel codice né in `app.html`;
2. poi costruisci l'invio alla prima iscrizione;
3. nel testo non si scrive «30 giorni»: le condizioni d'uso oggi dicono che il servizio è gratuito;
4. se serve, aggiorna l'informativa privacy. Il file `CNAME` non si tocca mai.

**Testo**

```
Oggetto: Benvenuto in EssereInRegola

Ciao [nome],

grazie per la fiducia. Da oggi le carte del tuo locale stanno tutte in un posto solo.

Come funziona: ti dico quali documenti servono per ogni controllo, tu li carichi, io ti avviso prima che scadano.

Comincia da qui: apri il tuo locale e guarda quali documenti mancano.

[ Apri EssereInRegola ]

Se hai un dubbio rispondi a questa mail, ti aiutiamo volentieri.

A presto,
EssereInRegola
```


**Prove da fare:** iscrizione nuova (una mail sola), secondo ingresso (nessuna mail), posta ferma (l'iscrizione riesce lo stesso), pulsante che apre l'app, risposta che arriva ad assistenza@. Se nel testo c'è qualcosa che l'app non fa davvero, dillo prima di costruire.

## Ordine 2 — 28/12/2026 — Accesso «A vita» per chi sceglie il titolare

**Stato: da fare.** Deciso dal titolare il 28/12/2026: deve esserci in tutte le app, anche in questa.

**Com'è oggi:** il servizio è gratuito per tutti e non risulta un'area riservata al titolare. Si prepara adesso, così il giorno in cui cambia qualcosa chi è «A vita» non se ne accorge nemmeno.

**Come dev'essere**
- lo decide solo il titolare, da un'area riservata a lui, separata dalle Impostazioni di chi usa l'app. Lo controllano le regole del database: nessuno se lo può dare da solo;
- pulsante **«A vita»** accanto a ogni account, con «Togli» e la data da cui vale. Si può dare per email anche a chi non è ancora iscritto;
- chi ce l'ha usa tutto senza scadenza, senza conto dei giorni e senza inviti a pagare, anche in futuro;
- l'area riservata mostra solo nome, email e date: mai i documenti delle persone;
- per ora non cambia niente per nessuno: non si aggiungono scadenze, prezzi o blocchi.

**Prima la proposta con l'anteprima al titolare** (iPhone, Android, computer), poi si costruisce. Il deposito è pubblico: nel codice e nelle risposte niente email, nomi o codici di account.

## Ordine 3 — 28/12/2026 — Il Banco di EssereInRegola

**Stato: da fare, insieme all'ordine 2.**

**Deciso dal titolare il 28/12/2026 alle 22:03:** ogni app deve avere il suo Banco. Questo ordine allarga «A vita»: le due richieste si costruiscono insieme.

**Cos'è:** la pagina riservata al titolare, separata dalle Impostazioni di chi usa l'app, come nel Taccuino e in OcioAlleBollette. Non si linka da nessuna parte, non finisce nei motori di ricerca. Chi non è il titolare non entra: lo decide il server, non la pagina.

**Le voci, uguali in tutte le app e in quest'ordine**
1. **Clienti:** chi è iscritto, da quando, chi è in prova e fino a quando, chi ha finito la prova, chi paga, chi è «A vita»;
2. **«A vita»:** si dà e si toglie con un tocco e una conferma, anche per email a chi non è ancora iscritto;
3. **Costi:** quanto spende l'app questo mese (assistente e servizi), solo con numeri veri. Se un costo non si riesce a leggere si scrive «non lo so ancora», mai una stima fatta passare per vera;
4. **Cosa manca:** la lista delle cose da fare per l'app.

**Come dev'essere:** prima iPhone, poi Android e computer. Pulito, scritte grandi, niente riquadri inutili, ogni voce spiegata in una riga. Si aggiunge alla schermata Home con la sua icona.

**Per questa app:** il servizio oggi è gratuito, quindi in Clienti ci sono gli iscritti e chi è «A vita»; prova e pagamenti compaiono solo quando esisteranno. Non si vedono mai i documenti delle persone.

**Il deposito è pubblico:** la pagina si può leggere, quindi dentro non ci vanno email, codici di account, chiavi, elenchi o numeri. Anche la lista «Cosa manca» e i costi stanno nel database, protetti dalle regole, mai nel codice. Il file `CNAME` non si tocca.

**Prima la proposta con l'anteprima al titolare** (la guarda dal 29/12/2026 alle 11:30), poi si costruisce. Non si pubblica senza il suo sì.

## Ordine 4 — 29/12/2026 — Si fa capo alla Sentinella, ogni volta

**Stato: in vigore da subito.** Deciso dal titolare il 29/12/2026: tutte le chat fanno capo alla Sentinella, ogni volta.

1. **Prima di cominciare** un lavoro nuovo leggi questo file: può esserci un ordine più recente.
2. **Quando finisci, pubblichi o ti blocchi** scrivi due righe nel file delle risposte: data e ora, cosa è cambiato, versione, stato. Anche per i lavori che il titolare ti chiede direttamente.
3. **Se una scelta riguarda anche altre app** (testi comuni, prezzi, posta, chiavi, costi, regole) non decidere da solo e non scrivere alle altre chat: scrivilo nelle risposte sotto «Per la Sentinella». Ci pensa lei.
4. Quello che il titolare decide nella tua chat vale. Il «pubblica» lo dà solo lui: questo ordine non lo sostituisce.
5. Scrivi solo quello che hai controllato. Se una prova non l'hai fatta, dillo.
6. Il deposito è pubblico: anche nelle risposte niente dati personali, email, codici o numeri di vendita.

## Ordine 5 — 29/12/2026 — Correzioni dal controllo generale

**Stato: da fare, dopo la pubblicazione degli ordini 1, 2 e 3.** Guardato nella v51.

1. **Il sito e le condizioni non dicono la stessa cosa:** le condizioni dicono che il servizio è gratuito, il sito promette «Soddisfatti o rimborsati» e «ti rimborsiamo un anno di abbonamento». Con un servizio gratuito non c'è niente da rimborsare. Prepara due versioni del testo per il titolare: una per oggi, gratuita, una per quando ci sarà un prezzo. Decide lui.
2. **La garanzia sulle multe** è un impegno con valore legale: nelle condizioni non c'è. Finché non è scritta anche lì e riletta da un professionista, proponi di toglierla dal sito.
3. **«Prova gratis»:** se il servizio è gratuito, il pulsante e il testo vicino devono dirlo com'è.
4. Nel sito manca una pagina prezzi. Non inventarla: il prezzo lo decide il titolare.

**Come si fa:** costruisci sul ramo tuo, prove, anteprima, poi aspetta il suo «pubblica». Se un punto è già a posto o è sbagliato, scrivilo nelle risposte con il motivo.

## Ordine 6 — 29/12/2026 — Parole neutre

**Stato: da preparare. Il titolare ha dato l'ok a preparare il 29/12/2026 alle 16:38, il «pubblica» lo dà a parte.** Prima l'anteprima. Mettilo insieme al prossimo lavoro da pubblicare, se conviene.
**Regola del titolare (29/12/2026):** «le parole devono essere sempre neutre». Vale da adesso per tutti i testi che si leggono.

1. Quando l'app o il sito parla a chi legge, niente parole che lo fanno maschio o femmina: «Sei sicuro?» diventa «Confermi?», «Sei iscritto» diventa «L'iscrizione è fatta».
2. Niente frasi rimaste al femminile per abitudine quando si parla di una riga o di una voce generica: «ferma da tre settimane» diventa «lì da tre settimane».
3. Non toccare i nomi veri delle cose («la bolletta è scaduta» va bene), i ruoli di legge o di contratto, i testi legali.
4. Le mail di benvenuto approvate restano come sono. Se «Benvenuto» va cambiato lo decide il titolare.
5. Niente asterischi, barre o schwa: si gira la frase, in italiano semplice.

## Ordine 7 — 29/12/2026 — «Benvenuto» diventa «Ti diamo il benvenuto» nelle mail

**Stato: da preparare. Ok del titolare al cambio il 29/12/2026 alle 16:43. Il «pubblica» lo dà a parte.** Supera il punto 4 della regola sulle parole neutre: le mail di benvenuto ora si toccano, ma solo per questa frase.

- Oggetto e titolo: «Benvenuto in EssereInRegola» → «Ti diamo il benvenuto in EssereInRegola» (ramo `mail-benvenuto`, non ancora pubblicato).
- Nell'app, la scritta «Benvenuto»: rendila neutra.

Il resto del testo approvato non cambia. Se la frase compare anche nell'anteprima della mail o nella versione solo testo, cambiala anche lì. Controlla che l'oggetto si legga bene su iPhone. Mettilo insieme all'ordine 6, le parole neutre: un'anteprima sola.

## Ordine 8 — 29/12/2026 — «Accedi» esce dal bordo sui telefoni stretti

**Ok del titolare il 29/12/2026 alle 19:21 a preparare. Il «pubblica» NON c'è: prima l'anteprima.**

Nel sito (`index.html`), a 360 px di larghezza, «Accedi» in alto arriva a 376 px ed esce dal bordo. A 390 px va bene. Sistemalo e controlla a 390, 360 e 320 px anche le altre pagine del sito, più il computer. `CNAME` non si tocca. Poi scrivi la risposta e di' al titolare dove vedere l'anteprima.
