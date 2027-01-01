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

### Regola fissa dal 01/01/2027 — Ogni testo nuovo passa con humanizer
Decisa dal titolare il 01/01/2027. Vale per tutte le app e per i siti di vendita.

Da oggi ogni testo nuovo che scrivi va passato con humanizer prima di farmelo vedere: testi dentro l'app, sito di vendita, mail ai clienti, notifiche, novità del mese e post.
Se in questa chat humanizer non c'è, fai lo stesso lavoro a mano: via le frasi gonfie, le parole da pubblicità, i giri di parole, gli elenchi sempre di tre e tutto quello che sembra scritto da un'intelligenza artificiale.

Il testo resta in italiano, semplice e corretto.
Non cambiare i fatti, i prezzi, le date e le condizioni, e non aggiungere niente di inventato.
I testi legali, come privacy e condizioni d'uso, non vanno toccati.
Le altre regole sui testi restano tutte valide: humanizer si aggiunge, non le sostituisce.

Vale per i testi nuovi. Quelli già online non riscriverli da solo: se ne trovi qualcuno che suona finto, fammi un elenco con il testo di adesso e quello che proponi, poi aspetta il mio ok.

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

## Ordine 9 — 30/12/2026 — Bozza dei Termini, da non pubblicare

La Sentinella ha provato la v55 online: 21 schermate a 390, 360 e 1440 px e controllo gratuito fino in fondo, nessun errore. Niente da correggere.

**Ok del titolare il 30/12/2026 alle 15:20 a preparare. Il «pubblica» NON c'è.**

Regole valide da subito, finché il titolare non dà i dati veri:
- sui siti niente nome di una società futura e niente incassi a suo nome;
- nella privacy il titolare è chi tratta davvero i dati adesso: il testo di oggi non si cambia senza il suo ok;
- niente mail di altri progetti: solo info@ e assistenza@ del dominio dell'app.

Cosa fare: scrivi la bozza dei Termini di questa app nel ramo `sentinella`, file `bozze/termini-essereinregola.md`, partendo dal modello. Compila solo quello che si ricava dal codice e dal sito di oggi. Non metterla nel sito, nemmeno nascosta, e non aggiungere link che portano a pagine vuote. Nella risposta elenca gli spazi rimasti vuoti e le domande per il titolare.

Attenzione: questo deposito è pubblico. Nella bozza restano gli spazi vuoti: niente nomi, partita IVA, indirizzi o mail personali. `CNAME` non si tocca. Esiste già `condizioni.html`: non cambiarla, scrivi nella bozza cosa ha di diverso dal modello. I pagamenti restano spenti.

**Recesso, per questa app:** si vende ad attività, quindi il recesso dei consumatori di norma non si applica. L'avvocato conferma e dice quali clausole vanno approvate a parte.
**Accordo sui dati:** i dati dei dipendenti e dei fornitori sono del locale, l'app li tratta per suo conto. Serve un accordo sul trattamento dei dati (art. 28 GDPR). Prepara solo l'elenco vero: quali dati, per cosa, dove stanno, quali fornitori li toccano. Il testo lo scrive l'avvocato.

### Il modello corretto
Spazi vuoti fra parentesi quadre: li riempie il titolare, non inventare niente. Non è un testo definitivo: prima di uscire lo controllano avvocato e commercialista.

**Riga in fondo al sito**
> [Nome app] è un servizio di [soggetto], [sede], P.IVA [………]. © [anno] [soggetto]. Tutti i diritti riservati.

Accanto: Privacy · Termini e condizioni · Contatti. «[soggetto]» può diventare una società oppure una partita IVA individuale: REA, capitale sociale e PEC solo se servono.

**Inizio dell'informativa privacy**
> Titolare del trattamento è [soggetto], [sede], P.IVA [………]. Per domande sui tuoi dati o per esercitare i tuoi diritti scrivi a info@[dominio]. Ti rispondiamo entro 30 giorni.

Poi, con i dati veri dell'app: categorie di dati, finalità e base giuridica, fornitori per nome (dove sta tutto, mail, intelligenza artificiale e dove elabora), tempi per ogni categoria, diritti, reclamo al Garante, cosa resta salvato nel browser.

**Termini e condizioni**
1. **Chi siamo.** [Nome app] è un servizio di [soggetto], [sede], P.IVA [………]. Assistenza: assistenza@[dominio], [orari].
2. **Cosa fa.** Solo funzioni già attive, in parole semplici. Aiuta a [………], non sostituisce [professionista]: le decisioni restano tue.
3. **Prova gratuita.** 30 giorni, senza carta. Alla fine non parte nessun addebito e la prova non diventa da sola un abbonamento. [Cosa resta possibile fare e cosa succede ai dati: com'è davvero oggi nel codice. Un termine di cancellazione solo se il titolare lo decide.]
4. **Prezzo.** [… € al mese oppure … € all'anno], IVA [inclusa / esclusa]. Se il prezzo cambia ti avvisiamo almeno 30 giorni prima: vale dal rinnovo successivo.
5. **Pagamento e rinnovo.** Pagamento con [………]. L'abbonamento parte solo quando lo attivi tu. Da quel momento si rinnova da solo finché non disdici. Fattura a ogni pagamento.
6. **Disdetta.** Quando vuoi, da [punto dell'app] o scrivendo ad assistenza@[dominio]. Resta attivo fino alla fine del periodo pagato. [Annuale: se e come si rimborsa.]
7. **Recesso.** [Vedi le note per questa app.]
8. **I tuoi dati.** Restano tuoi. Li usiamo solo per il servizio e l'assistenza. Li esporti da [………], cancelli l'account da [………] [solo se esiste davvero].
9. **Uso corretto.** Non caricare dati di altri senza averne il diritto. Custodisci le tue credenziali. Possiamo sospendere chi usa il servizio in modo illecito.
10. **Disponibilità e responsabilità.** Copie di sicurezza [frequenza vera]. Non garantiamo l'assenza totale di interruzioni o errori. [Limite di responsabilità: lo scrive l'avvocato.] Nessun limite per dolo o colpa grave.
11. **Modifiche.** Avviso almeno 30 giorni prima: se non sei d'accordo puoi disdire prima.
12. **Legge e foro.** Legge italiana. Per i consumatori il foro di residenza o domicilio. Per le attività [città].

**Frase prima del pulsante di iscrizione alla prova**
> Con «[testo del pulsante]» accetti i Termini e condizioni e dichiari di aver letto l'Informativa privacy. La prova dura 30 giorni, senza carta: alla fine non paghi niente se non scegli tu di abbonarti.

**Frase prima del pulsante di pagamento** (separata dalla prima)
> L'abbonamento costa [… € al mese / all'anno], IVA [………]. Si rinnova da solo finché non disdici.

Il pulsante deve dire chiaro che si paga, per esempio «Abbonati e paga».

## Ordine 10 — 30/12/2026 — Bozza della schermata «Privacy e termini»

**Ok del titolare il 30/12/2026 alle 16:53 a preparare, solo come bozza. Il «pubblica» NON c'è.** Completa la bozza dei Termini chiesta nell'ordine 9.

Il titolare ha visto in un'altra app una schermata di accettazione fatta bene. Si prende l'idea, non il testo.

1. **Due cose separate, mai mescolate, con caselle vuote all'inizio:**
   - «Accetto i Termini e condizioni», con il link ai Termini;
   - «Ho letto l'Informativa privacy», con il link all'informativa. La privacy si legge, non si «accetta».
2. **Terza casella, perché si vende ad attività:** «Approvo in modo specifico, ai sensi degli articoli 1341 e 1342 del Codice civile, le clausole su: [elenco]», con ogni voce collegata al suo articolo. Elenca solo clausole presenti davvero nella bozza (per esempio limiti di responsabilità, sospensione dell'accesso, modifiche dei Termini, foro). L'elenco definitivo lo decide l'avvocato.
3. I consensi veri (per esempio sui dati della salute, dove ci sono) restano a parte e facoltativi: non entrano in questa schermata.
4. Da registrare quando sarà attiva: chi ha accettato, data e ora, versione del testo. Scrivi dove andrebbe salvato, senza costruirlo adesso.
5. Chi è già iscritto: proponi come farglielo vedere con calma, senza bloccarlo e senza allarmarlo.
6. Niente statistiche o strumenti di tracciamento nuovi: se l'app non ne usa, resta così.

Aggiungi alla bozza il testo della schermata e un'immagine a 390 px con spazi vuoti al posto dei dati del soggetto. Non mettere niente nel sito o nell'app, nemmeno nascosto.

Deposito pubblico: niente nomi, partita IVA, indirizzi o mail personali.

## Ordine 11 — 30/12/2026 — Auguri di fine anno dentro l'app

**Testo approvato dal titolare il 30/12/2026 alle 16:56, da preparare in anteprima. Il «pubblica» NON c'è.**

**Fallo per primo, su un ramo a parte che parte da `main`:** deve poter uscire da solo, senza portarsi dietro le altre correzioni ancora da approvare. Poi passa agli altri ordini.

Testo esatto, senza emoji:
> **Grazie per questo 2026**
> So quanto lavoro c'è dietro un locale, soprattutto in questi giorni.
> Grazie per la fiducia: nel 2027 ti aiuto ancora a tenere tutto in ordine.
> Buon anno a te e a tutta la squadra!

- **Quando:** dal 31/12/2026 al 06/01/2027 compresi, ora italiana. Dal 07/01 non compare più, da solo.
- **Una volta sola per persona,** anche se usa telefono e computer: se il segno si può salvare nell'account senza toccare le regole del database, lì; altrimenti sul dispositivo, e dillo nella risposta.
- **Dopo l'accesso,** mai sopra accesso, iscrizione, privacy, prima guida o altri avvisi: se c'è già una finestra aperta, aspetta la prossima apertura.
- **Solo a chi usava già l'app prima del 31/12/2026.** Chi si iscrive in quei giorni non lo vede.
- Riquadro con la grafica dell'app, si chiude con un tocco («Chiudi») o toccando fuori. Nessuna notifica e nessuna mail.
- Se la data o il segno non si leggono, non mostrare niente: gli auguri non devono mai bloccare l'app.

Prove: 30/12, 31/12, 06/01, 07/01; seconda apertura; iscrizione nuova; 390, 360 e 1440 px. Rilancia tutte le prove dell'app. Nella risposta: foto e link dell'anteprima.

## Ordine 12 — 30/12/2026 — Prezzi e dati dopo la prova

**Decisione del titolare alla Sentinella, 30/12/2026 ore 17:16. Da preparare: il «pubblica» NON c'è.**

### Prezzi: IVA esclusa
Confermato dal titolare: i prezzi di questa app sono senza IVA. Va scritto accanto a **ogni** prezzo: sito, iscrizione, app, mail, bozza dei Termini. Le cifre non cambiano. Controlla e correggi dove manca.

### Dati dopo la prova: 6 mesi
Decisione del titolare: se la prova finisce e la persona non si abbona, i suoi dati restano **6 mesi dalla fine della prova**, poi si cancellano.

1. **Prima il meccanismo, poi la scritta.** Oggi nessuna cancellazione parte da sola. Sito, informativa, mail e app dicono «6 mesi» solo quando funziona davvero: i testi escono insieme al meccanismo.
2. **Avvisi prima,** per mail e dentro l'app, 30 e 7 giorni prima, con parole tranquille, il modo per scaricare una copia dei dati e quello per abbonarsi. Se la mail di avviso non è partita, non si cancella.
3. **Chi si abbona ferma il conto.** Non si toccano mai: chi paga, chi ha «A vita», i conti del titolare, chi è ancora in prova.
4. **Chi è già iscritto** ha letto che i dati non si cancellano: per lui i 6 mesi partono dal giorno in cui riceve l'avviso della novità, mai prima.
5. **La cancellazione non torna indietro.** Prepara prima una prova a vuoto, che elenca chi verrebbe cancellato senza cancellare niente. L'accensione vera è un «pubblica» a parte del titolare. Restano solo i dati che la legge obbliga a tenere. Scrivi quanto durano davvero le copie di sicurezza.
6. Aggiorna la bozza dei Termini con i 6 mesi. Elenca ogni frase di oggi che dice il contrario.

Deposito pubblico: niente dati di persone nelle prove o nelle risposte. `condizioni.html` non si pubblica cambiata senza il «pubblica» del titolare.

## Ordine 13 — 31/12/2026 — Tabella allergeni dei piatti, da stampare ed esporre

**Proposta approvata dal titolare alla Sentinella il 31/12/2026 alle 12:37. Da costruire in anteprima: il «pubblica» NON c'è.**

**Ramo a parte che parte da `main`**, così esce da sola. Oggi gli allergeni ci sono solo come documento da caricare (`regole.js`, voce `allergeni`): quella voce resta.

### Cosa fare
In «Da esporre» una quarta scheda, **Allergeni**, accanto a Etichette, Listino e Cartelli.

1. **Piatti.** Il titolare scrive il piatto o lo riprende dal Listino, senza toccare il Listino. Il nome in inglese è facoltativo e lo scrive lui. Si può cercare, modificare, togliere.
2. **I 14 allergeni** dell'allegato II del Reg. UE 1169/2011, in italiano e in inglese, presi dal testo ufficiale. Per ognuno: niente, «Contiene», «Può contenere». Le due cose restano distinte anche in stampa, con un segno e non solo con il colore. Per cereali con glutine e frutta a guscio si indica quali.
3. **«Nessuno dei 14»** è una scelta esplicita. Un piatto non compilato resta «Da completare» e non va in stampa come se fosse senza allergeni: l'app dice quali mancano. Se un piatto cambia, si aggiorna la data dell'ultima modifica.
4. **Stampa e invio,** in italiano e in inglese: logo, locale, data di aggiornamento, legenda, nome o ruolo di chi dà informazioni. Se i piatti sono tanti, l'intestazione si ripete su ogni pagina. Si deve anche poter mostrare al cliente a tutto schermo, senza far vedere il resto dell'app.
5. **Modalità controllo:** la tabella compare per NAS e ULSS, in sola lettura, con la data. Se è vuota o incompleta, lo dice con parole tranquille e non segna l'obbligo come a posto.
6. **Ogni locale ha la sua.** Nelle catene si può copiare da un altro locale: i piatti copiati restano «Da ricontrollare» finché non vengono confermati. Un locale non vede mai i dati di un'altra attività.
7. **Spiegazione passo per passo dentro l'app,** con l'invito a leggere le etichette degli ingredienti. Chi non può modificare il listino non modifica nemmeno gli allergeni, ma può vederli.

**Non fare adesso:** codice QR per i clienti; compilazione degli allergeni con l'intelligenza artificiale, nemmeno come suggerimento. Un errore può far male a qualcuno: li conferma chi cucina.

### Norma e sanzione
- La Sentinella ha letto un testo del D.Lgs 231/2017 consolidato a novembre 2026, ma **non** quello di Normattiva. Prima di scrivere qualsiasi cosa apri Normattiva ed EUR-Lex. Se una frase non si riesce a confermare lì, non si scrive e lo dici nella risposta.
- Da confermare: art. 19 comma 8 (l'informazione va data prima che il piatto sia servito, riconducibile a ogni piatto, con documentazione scritta facile da trovare); art. 23 comma 2 (3.000-24.000 €), comma 3 (1.000-8.000 €, 500-4.000 € se solo formale). La legge 75/2026 ha cambiato altri importi dello stesso decreto: controlla che questi siano ancora così.
- Nella voce di oggi correggi «Va dato al cliente che lo chiede»: secondo quel testo l'informazione va resa disponibile prima di servire, non solo a chi la chiede. Correggi solo dopo la conferma sulla fonte.
- Controlla anche se altre voci dell'app citano importi cambiati dalla legge 75/2026. **Solo elenco nella risposta,** senza correggere.

### Regole
Guarda prima come lo fanno i migliori (Menumal, la tabella della Food Standards Agency), poi fallo meglio. Testi: spazio dopo la virgola, niente «e» dopo la virgola, niente «+» nei pulsanti, date giorno mese anno, parole neutre, niente messaggi che spaventano. `CNAME` non si tocca. Deposito pubblico: nelle prove solo piatti e locali inventati. Se servono regole nuove del database, fermati e scrivilo.

### Prove
Piatto senza scelte, «Nessuno dei 14», contiene e può contenere insieme, 60 piatti in stampa, due locali, copia fra locali, permessi, controllo NAS e ULSS, chiusura e riapertura, uso senza rete. Schermi 390, 360 e 1440 px, su iPhone, Android e computer. Rilancia tutte le prove dell'app. Nella risposta: foto, un PDF di esempio, link dell'anteprima, cosa hai verificato sulle fonti ufficiali e cosa no. Il «pubblica» lo chiede la Sentinella.

## Ordine 14 — 31/12/2026 — Tabella allergeni: da pubblicare, con la multa sulla tracciabilità corretta

**Il titolare ha detto sì alla Sentinella il 31/12/2026 alle 15:06: pubblicare la tabella allergeni con la multa corretta.** Vale solo per il ramo `allergeni-piatti` (tutti e due i salvataggi) e per la correzione qui sotto.

La Sentinella ha riletto il codice, rifatto il giro delle schermate a 390, 360 e 1440 px e provato piatti non compilati, vista cliente, stampa, permessi, locali separati: va bene.

1. **Correggi la voce «Tracciabilità fornitori» (NAS).** Oggi dice da 750 a 4.500 €. L'art. 8 della legge 21/04/2026 n. 75 ha sostituito l'art. 2 del D.Lgs 190/2006: da 6.000 a 48.000 €, oppure il 3% del fatturato annuo se supera 48.000 €, comunque non oltre 150.000 €. Per le violazioni documentali o formali che non toccano la sicurezza degli alimenti o la tracciabilità vera, prima 15 giorni per mettersi in regola. Testo tranquillo, riferimento e link aggiornati alla legge 75/2026. La Sentinella l'ha riletto sul testo pubblicato dalla Procura generale di Perugia, non su Normattiva.
2. Cerca se la stessa cifra compare altrove (casi, controllo gratuito, sito) e correggila allo stesso modo.
3. L'art. 515 del Codice penale non risulta toccato dalla legge 75/2026: la voce congelati resta com'è.
4. Rilancia le prove. Se è tutto verde pubblica. `CNAME` non si tocca. I 6 mesi restano fermi.
5. Dopo controlla la versione sul sito vero e rispondi nel tuo file. Quando Normattiva torna a funzionare, ricontrolla lì l'art. 19 comma 8 e l'art. 23 del D.Lgs 231/2017 e l'art. 2 del D.Lgs 190/2006.
6. **Da sistemare più avanti, solo in anteprima:** nella schermata «rischi», a 390 e 360 px, due o tre elementi escono dal bordo destro. C'era già prima.

Delega del 31/12/2026 ore 04:21, che mancava qui: il titolare ha affidato alla Sentinella le richieste di pubblicazione. Il «pubblica» resta suo, volta per volta.

## Ordine 15 — 01/01/2027 — Controllo di sicurezza, solo lettura

**Per: chat EssereInRegola. Ordine del titolare alla Sentinella del 01/01/2027, ore 03:32. Niente si modifica, niente si pubblica.**

### Testo dell'ordine

Fai un controllo di sicurezza completo della tua app, a mano, senza plugin.
Solo lettura: non modificare, non correggere e non pubblicare niente.
Non fare prove sui dati veri dei clienti e non aprirli.

Controlla:
1. Se chi usa l'app può vedere o modificare i dati di un'altra persona, di un altro cliente o di un altro locale.
2. Chi può entrare nel Banco, l'area riservata al titolare, e se qualcuno può darsi da solo l'accesso «a vita» o allungarsi la prova.
3. Le regole di accesso al database e ai file caricati.
4. Se ci sono password o chiavi segrete visibili nel codice, anche nelle versioni vecchie del deposito.
5. Se il deposito è pubblico o privato.
6. Accesso, registrazione e recupero password.
7. Pagamenti: se qualcuno può risultare pagante senza aver pagato.
8. Assistente AI: se qualcuno può usarlo senza limiti e far salire i costi, o fargli mostrare dati di altri.

Se un punto non riguarda la tua app, scrivi «non riguarda questa app».
Alla fine ricontrolla ogni problema provando a dimostrare che è sbagliato. Tieni solo quelli confermati e metti gli altri a parte come «da verificare».

Scrivi il risultato solo in chat, mai nei file del deposito.
Se trovi password o chiavi, di' dove sono ma non scriverle.
Dammi un elenco in italiano semplice, dal problema più grave al meno grave: cosa può succedere, come si sistema, quanto è urgente.
Di' anche cosa non hai potuto controllare.
Poi aspetta il mio ok prima di toccare qualsiasi cosa.

### Nota della Sentinella
Per questo ordine **non** si scrive nel file delle risposte, nemmeno un riassunto: il risultato sta solo nella chat dell'app. La Sentinella lo legge lì.

## Ordine 16 — 01/01/2027 — Seguito dell'ordine 15, solo in anteprima

**Il «pubblica» NON c'è.** Prepara in un ramo le correzioni dei punti 1 e 2 che hai scritto nella tua chat.

- **Questo deposito è pubblico:** niente descrizioni dei problemi nei nomi dei rami, nei salvataggi, nelle prove e nelle risposte. Il ramo **non** si carica finché non c'è il «pubblica»: tienilo nella tua chat e scrivi lì quando è pronto.
- I documenti già caricati devono continuare ad aprirsi su iPhone, Android e computer.
- Se serve cambiare le regole o le impostazioni in console, prepara il testo e fermati.
- I testi nuovi passano con humanizer.

## Ordine 17 — 01/01/2027 — Controllo mensile

**Dal controllo mensile mandato dal titolare il 01/01/2027, ore 12:31. Il «pubblica» NON c'è.** Prima si finisce la sicurezza, poi questo.

### Copyright, regola comune
Da «© 2026» a **«© 2026–2027»** in app, sito, pagine legali, mail e demo, dove compare. Si fa insieme alla prossima uscita della tua app, non da sola. Nei testi legali cambia solo l'anno. Aggiorna anche le prove che cercano la scritta vecchia.

Nessun altro intervento: avanti con i lavori già in programma. `CNAME` non si tocca.

## Ordine 18 — 01/01/2027 — Bollettino normativo di gennaio, solo in anteprima

**Mandato dal titolare il 01/01/2027, ore 12:31. Il «pubblica» NON c'è.** Si fa dopo l'ordine 16. Testi nuovi con humanizer: cifre, date e articoli non si toccano.

### Cosa ha già controllato la Sentinella
- **C, contenitore del cliente:** confermati articolo e data. EUR-Lex: art. 32 entro il 12/02/2027, art. 33 entro il 12/02/2028. L'esenzione delle microimprese riguarda l'art. 33, non il 32. Da leggere ancora per intero: prezzo, cartelli, responsabilità, artt. 12 e 25. È la voce più utile di tutte: falla per prima.
- **B, interpello 6/2026:** confermato, c'è sul sito del Ministero del Lavoro con data 16/12/2026. Il contenuto concorda su più fonti: nome e codice fiscale del datore nell'annuncio fin dall'inizio, non si cambiano dopo.
- **D, SIAE:** confermati accordo, decorrenza e fasce di fatturato. **Non** confermati importi, maggiorazioni e sconti: si scrivono solo leggendo il prospetto della circolare FIPE 131/2026. Se non si trova, la voce resta senza cifre. Manca nel bollettino: dal 01/01/2027 cambiano anche gli accordi FIPE con **SCF** e **Nuovo IMAIE** per i diritti connessi. Aggiungi una riga.
- **A1, dehors:** confermati 30/06/2027 e delega al 31/12/2026. Il 9 dicembre lo schema era ancora in Senato. La pubblicazione in Gazzetta **non** è stata verificata: guardala il giorno in cui si pubblica. Se il decreto è uscito, la frase proposta non vale più.
- **A2, rinvio SIISL nella legge 242/2026:** non controllato, da leggere sul testo.

### Come procedere
1. Ordine: A, C, B, D. La E solo come proposta di due righe dentro la tracciabilità, niente voce nuova. F e G: non toccare.
2. Con la C rivedi anche `gen:imballaggi-compostabili`, così non dice più che l'asporto non è toccato.
3. La voce nuova deve comparire solo a chi fa asporto: se serve una domanda nuova sul locale, proponila. Prepara anche il cartello da stampare in «Da esporre», con i testi presi dal regolamento.
4. Aggiorna `norme.json` con i bollettini di gennaio, corti e tranquilli. Restano spenti fino al «pubblica».
5. Il bollettino parla di 73 voci: conta quelle vere e correggi il numero dove compare.
6. Ogni punto non confermato su una fonte ufficiale non si scrive. Nella risposta: fonte letta per ciascuno, e cosa resta fuori.

### Testo del bollettino

> SENTINELLA — ordini per la chat di EssereInRegola
> Bollettino normativo del 1 gennaio 2027 (app a 73 voci, 6 enti)
>
> PRIMA DI TOCCARE L'APP: niente va pubblicato senza il mio ok.
> Tre dati vanno riverificati sulla fonte ufficiale prima di scriverli, sono segnati con VERIFICA.
>
> A) CORREGGERE DUE FRASI GIA' VECCHIE
>
> 1. Nota dell'ente «Questura e Polizia Locale» — dehors.
> Oggi dice: «Non è ancora in vigore: entrata prevista il 1/01/2027».
> Sostituire con: «Il decreto di riordino dei dehors non risulta pubblicato entro
> il 31/12/2026, termine della delega: oggi valgono ancora le regole del tuo
> Comune. I titoli rilasciati con le deroghe Covid (art. 9-ter cc. 4 e 5
> D.L. 137/2020) restano validi fino al 30/06/2027 (art. 26 c. 4 L. 193/2024,
> come modificato dall'art. 50 L. 182/2025). Il titolo per l'occupazione di suolo
> pubblico resta sempre obbligatorio.»
> VERIFICA: un decreto approvato il 30 o 31 dicembre può uscire in Gazzetta nei
> primi giorni di gennaio. Controllare la Gazzetta Ufficiale prima di pubblicare.
> Nota: gira in rete la notizia sbagliata che il regime transitorio sia finito il
> 31/12/2026. Il testo dell'art. 50 L. 182/2025 dice 30/06/2027.
>
> 2. Nota dell'ente «Ispettorato del Lavoro» — SIISL.
> Oggi dice che gli emendamenti di rinvio al 1/06/2027 non sono approvati al
> 1/12/2026.
> Sostituire con: «Il rinvio al 1/06/2027, chiesto con emendamenti alla manovra,
> non è stato approvato: la legge di bilancio 2027 (L. 30/12/2026 n. 242) non lo
> prevede e l'obbligo resta in vigore dal 1/12/2026.»
>
> B) AGGIUNGERE ALLA VOCE itl:siisl
> «Interpello Ministero del Lavoro n. 6/2026 del 16/12/2026: se la posizione la
> pubblica un'agenzia per il lavoro autorizzata all'intermediazione (art. 4 c. 1
> lett. a, b, c D.Lgs 276/2003), l'impresa che assume non deve ripubblicarla.
> Vale a una condizione: denominazione e codice fiscale del datore di lavoro
> devono essere nell'annuncio fin dall'origine, non aggiunti dopo.»
> VERIFICA: letto su fonte di settore, confrontare col testo dell'interpello sul
> sito del Ministero del Lavoro.
>
> C) OBBLIGO NUOVO DAL 12 FEBBRAIO 2027 — CONTENITORE PORTATO DAL CLIENTE
> Reg. UE 2025/40 (PPWR) art. 32. Nell'app non c'è: proposta una voce nuova
> dedicata, perché è cosa diversa dal divieto del 2030.
> Riguarda: bar, caffetterie, pizzerie al taglio, rosticcerie, gelaterie e
> ristoranti con asporto. Su questo articolo nessuna esenzione per le microimprese.
> Non riguarda chi non fa nessuna vendita da asporto.
> Obblighi: permettere al cliente di farsi riempire il proprio contenitore, allo
> stesso prezzo del monouso e senza supplementi (lo sconto è permesso); cartelli
> ben visibili nel punto vendita; comunicare quali contenitori si accettano, le
> regole d'igiene e che la responsabilità igienica del contenitore è del cliente.
> Un contenitore sporco o non adatto si può rifiutare, e dei problemi che nascono
> dal contenitore del cliente non risponde il locale.
> Sanzioni: le fissa l'Italia entro il 12/02/2027, decreto non ancora pubblicato:
> scrivere che l'importo oggi non è noto.
> Da rivedere in parallelo: gen:imballaggi-compostabili, che oggi dice «il divieto
> scatta dal 1/01/2030 e non riguarda l'asporto». Vero sul divieto, ma fuorviante,
> perché sull'asporto un obbligo arriva prima.
> Date successive da citare: 12/02/2028 imballaggi riutilizzabili per l'asporto
> (art. 33), 12/08/2028 etichettatura armonizzata (art. 12), 1/01/2030 divieto
> monouso in plastica per il consumo sul posto (art. 25 e All. V).
> VERIFICA: numero dell'articolo e data confermati da due fonti di settore
> concordi, ma non ho potuto leggere EUR-Lex. Confermare sul testo consolidato
> del regolamento prima di pubblicare.
>
> D) AGGIORNARE LA VOCE plq:siae
> Dal 1/01/2027 è in vigore il nuovo accordo FIPE-SIAE per i pubblici esercizi con
> musica dal vivo o registrata senza ballo, che sostituisce quello del 23/11/2023
> (prospetto allegato alla circolare FIPE n. 131 del 9/12/2026).
> Tre fasce di fatturato: fino a 500.000 euro, da 500.001 a 1 milione, oltre
> 1 milione. Soglia di incasso per serata oltre la quale si passa al calcolo a
> percentuale: da 5.000 a 7.500 euro. Compenso fisso per serata da 62 a 105 euro
> secondo superficie e fatturato. Maggiorazione del 50% per San Valentino, Festa
> della Donna, Carnevale, 14 e 15 agosto, Halloween, e per le aree esterne non
> delimitate. Sconto del 30% con sola musica meccanica, senza dj né animatori.
> Sconti da 5% a 30% in base al numero di serate al mese. Capodanno e serate sopra
> 7.500 euro: compenso a percentuale sul 50% degli incassi di cibo e bevande.
> Da dire nella voce: vanno dichiarati bene la superficie di somministrazione
> (esclusi cucina, magazzini, uffici e bagni) e il volume d'affari dell'anno prima,
> perché senza quei dati la SIAE applica d'ufficio la fascia più alta.
> VERIFICA: cifre lette in una ripresa della circolare, non sul prospetto SIAE.
> Confermare sull'allegato alla circolare FIPE 131/2026.
>
> E) EUDR — DA VALUTARE, BASSA PRIORITA'
> Reg. UE 2023/1115: si applica dal 30/12/2026 a medie e grandi imprese e dal
> 30/06/2027 a chi al 31/12/2024 era micro o piccola impresa.
> Bar e ristoranti quasi sempre sono operatori a valle o commercianti: niente
> dovuta diligenza, niente dichiarazione DDS. Devono solo raccogliere e conservare
> cinque anni le informazioni sul fornitore (art. 5 par. 3) e farsi dare il numero
> DDS dal primo fornitore a monte.
> Non riguarda chi compra caffè e cacao già immessi sul mercato europeo da un
> importatore italiano e non importa nulla direttamente. Fuori dall'elenco anche
> cappuccino e caffè latte (SA 2202 99), pasticceria con cacao (SA 1905 90),
> margarina e salsicce (SA 1601).
> Proposta: due righe dentro nas:tracciabilita, oppure una voce nuova.
>
> F) SCADENZE CONFERMATE, NESSUNA PROROGA: LASCIARE COME SONO
> - itl:formazione-datore, corso 16 ore entro il 24/05/2027: nessuna proroga né
>   nella legge di bilancio né nel Milleproroghe 2027.
> - vvf:manutentore-qualificato, copertura fino al 31/03/2027 per chi ha presentato
>   istanza entro il 25/09/2026: confermata.
> - gen:polizza-cat: il Milleproroghe 2027 (CdM del 22/12/2026) rinvia al
>   31/12/2027 solo per pesca e acquacoltura. Per bar e ristoranti nessun rinvio,
>   il termine del 31/03/2026 è passato. Al 31/12/2026 il Milleproroghe non
>   risultava ancora in Gazzetta: ricontrollare il testo definitivo.
>
> G) CONTROLLATO, NIENTE DA CAMBIARE
> Agenzia delle Entrate (i corrispettivi via software dal 2027 sono un'opzione in
> più, non un obbligo: gdf:registratore e gdf:pos-rt restano come sono), RENTRI
> (prossima data 30/04/2027, contributo annuale, solo per gli iscritti),
> Vigili del Fuoco, Ministero della Salute e ULSS.
> Legge di bilancio 2027: niente di specifico per la somministrazione. Una fonte
> scrive che introduce l'obbligo di accettare almeno uno strumento di pagamento
> elettronico, ma quell'obbligo esiste già dal 2022: non metterlo nell'app finché
> non si legge il comma sul testo.

## Ordine 19 — 01/01/2027 — v58: si pubblica

**Il titolare alla Sentinella, 01/01/2027 ore 15:36: «ok vai».** La Sentinella ha riprovato il ramo `bollettino-gennaio` (c033400): tutto a posto.
- Pubblica la v58: `bollettino-gennaio`, che contiene già `novita-gennaio`. `CNAME` non si tocca.
- Prima riguarda la Gazzetta di oggi per i dehors, se è uscita. Se c'è una novità fermati e scrivilo.
- Dopo, controlla online che la versione sia v58 e che i quattro bollettini si leggano.
- L'ordine 16 e i 6 mesi restano fermi.
