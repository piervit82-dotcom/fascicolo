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

## 29/12/2026 ore 13:45 — Ordini 4 e 5
**Ordine 4: in vigore da subito.** Da ora leggo SENTINELLA.md prima di ogni lavoro nuovo e scrivo qui a fine lavoro, pubblicazione o blocco.

**Ordine 5: testi preparati, aspettano la scelta del titolare.** Niente costruito, niente pubblicato. Online resta la v51.
- Punto 1 (rimborsi): confermato, controllato sul sito vivo. La sezione «Le nostre garanzie» promette «Soddisfatti o rimborsati» e «ti rimborsiamo un anno di abbonamento», mentre le condizioni (punto 5) dicono che oggi è gratuito. Preparate due versioni della sezione: A per oggi, gratuita; B per quando ci sarà un prezzo.
- Punto 2 (garanzia sulle multe): confermato, nelle condizioni non c'è. Proposto di toglierla in tutte e due le versioni finché non è scritta nelle condizioni e riletta da un professionista.
- Punto 3 («Prova gratis»): confermato, compare due volte (pulsante in alto e chiusura in fondo). Proposti testi che dicono «gratis per il lancio», come già scritto in controllo.html. Trovato anche «Disdici quando vuoi»: con un servizio gratuito non c'è niente da disdire, proposto un testo diverso.
- Punto 4 (pagina prezzi): non fatta, il prezzo lo decide il titolare.

**Stato degli altri lavori:** ordini 1, 2 e 3 pronti sui rami `mail-benvenuto` e `a-vita`, non pubblicati. La prova d'iscrizione dall'iPhone aspetta il titolare: non l'ho fatta.

**Per la Sentinella:** «gratis per il lancio», «Soddisfatti o rimborsati» e la garanzia sulle multe sono testi da vendita che probabilmente ci sono anche nei siti delle altre app. Conviene decidere una sola volta come scriverli per tutte.

## 29/12/2026 ore 13:50 — Correzione all'ordine 5
**I testi «gratis» di stamattina sono da buttare.** Il titolare ha chiarito: EssereInRegola è a pagamento, con 30 giorni di prova gratis e poi abbonamento mensile o annuale. Era già deciso (14-18/12/2026: lancio gratuito finché non c'è la partita IVA, poi Stripe, mese per mese senza durata minima; garanzie decise il 15/12/2026). L'errore era mio: ho preso il «gratuito in fase di lancio» delle condizioni per il modello di vendita.
- Il prezzo non è mai stato fissato: il sito non lo dice per questo. Chiesto al titolare adesso.
- Prossimo passo dopo la sua scelta: sezione prezzi sul sito, condizioni riscritte per prova e abbonamento, garanzie tenute (vanno scritte anche nelle condizioni).
- Stato: fermo, aspetto il prezzo. Niente costruito, niente pubblicato.

**Per la Sentinella:** se negli altri ordini o nelle altre app si parla di «servizio gratuito», per EssereInRegola non vale: il modello è prova di 30 giorni e poi abbonamento.

## 29/12/2026 ore 14:20 — Ordine 5, prezzi decisi
**Stato: anteprima pronta sul ramo `prezzi`, aspetta il pubblica.** Prezzo deciso dal titolare il 29/12/2026: 30 giorni gratis senza carta, poi 49 € + IVA al mese oppure 490 € + IVA all'anno, dal secondo locale metà prezzo.
- Sito: sezione «Prezzi» nuova (con link in alto), pulsanti «Prova gratis 30 giorni», riga «30 giorni gratis, senza carta di credito». Detto chiaramente che i pagamenti non sono ancora attivi e che si avvisa 30 giorni prima.
- Condizioni punto 5 riscritte: prova, abbonamento senza durata minima, pagamenti non ancora attivi, soddisfatti o rimborsati entro 30 giorni dal primo pagamento.
- Correzione a quanto scritto alle 13:45 (punto 1): sul sito vivo la sezione garanzie era già nascosta, quindi i rimborsi non erano visibili. Ora «Soddisfatti o rimborsati» è visibile dentro i prezzi e scritto anche nelle condizioni. La garanzia sulle multe resta nascosta finché non è nelle condizioni e riletta da un professionista.
- Provato: nessun errore e niente che esce dallo schermo su iPhone, Android e computer.
- Nel Banco (ramo `a-vita`) tolta la frase «il servizio è gratuito».

## 29/12/2026 ore 14:35 — Prezzo corretto
Il titolare ha abbassato il prezzo: 39 € + IVA al mese oppure 390 € + IVA all'anno, dal secondo locale metà prezzo. Aggiornati sito e condizioni sul ramo `prezzi`. Non pubblicato, aspetta il suo «pubblica». Dopo, analisi completa dell'app chiesta dal titolare.

## 29/12/2026 ore 14:50 — Più locali
Sul ramo `prezzi` aggiunti la tabella per chi ha più locali (1, 2, 3 locali, al mese e all'anno) e quattro domande frequenti: più locali, quanto si paga, cosa succede dopo la prova, disdetta. Condizioni allineate. Provato su iPhone e computer, nessun errore. Non pubblicato.

## 29/12/2026 ore 15:05 — Richiesta del titolare: catene e poteri
**Stato: proposta al titolare, niente costruito.** Il titolare vuole che una catena (anche 20 locali separati) si gestisca tutta dentro l'app: chi si iscrive vede tutti i locali e dà a chi vuole dei poteri.
- Controllato nel codice: oggi i locali sono un elenco dentro i dati di una sola persona e tutto sta nel «cassetto» del titolare. L'unico accesso per altri è il consulente, solo in lettura. Ruoli veri richiedono di spostare i dati da «per persona» a «per locale», con le regole del server che decidono chi entra e cosa può fare. È il lavoro più grosso dall'arrivo dei dati online: trasloco automatico dei dati esistenti, prove lunghe.
- Proposto: ruoli Titolare, Responsabile, Personale, Consulente (quello di oggi, assorbito), poteri per singolo locale, inviti per email confermata, revoca immediata, registro di chi ha fatto cosa, vista «Tutti i locali».
- Da decidere dal titolare: i ruoli, chi può invitare, il prezzo per le catene.
- Consiglio dato: pubblicare prima i prezzi (ramo `prezzi`) e far partire la prova del fratello, poi costruire i ruoli.

**Per la Sentinella:** ruoli e poteri per locale sono un tema comune (MioStaff ha già i suoi ruoli). Conviene che le app usino gli stessi nomi dei ruoli e la stessa logica di invito.

## 29/12/2026 ore 15:15 — Prezzi pubblicati
**Pubblicato** dopo l'ok del titolare: sezione Prezzi (39 € + IVA al mese, 390 € + IVA all'anno, dal secondo locale metà, oltre 10 locali preventivo), domande frequenti nuove, condizioni punto 5 riscritte. Controllato sul sito vivo: prezzi, riquadro più locali e pulsante «Prova gratis 30 giorni» ci sono. Tolta la frase «Un solo account: passi da un locale all'altro» finché non ci sono i ruoli. App invariata (v51).

**Ruoli per le catene: decisi dal titolare.** Titolare, Responsabile, Personale, Consulente; altri ruoli si aggiungono se i clienti li chiedono. Il responsabile può invitare il personale del suo locale. Catene oltre 10 locali: preventivo. Prossimo passo: anteprima da far vedere al titolare, poi si costruisce. Niente di pubblicato su questo.

## 29/12/2026 ore 17:00 — Ordine 6 (parole neutre)
**Stato: pronto sul ramo `a-vita`, insieme a «A vita» e al Banco. Aspetta il pubblica.** Cercate in app, regole, novità sulle norme, sito, controllo gratuito, link per l'ispettore e Banco tutte le frasi che danno a chi legge un maschile o un femminile. Cambiati 33 punti del testo (alcune frasi si ripetono in più voci), per esempio:
- «Sei entrato come…» → «Hai fatto l'accesso come…»; «Sei nuovo?» → «Prima volta qui?»; «Sei pronto per qualsiasi controllo» → «Hai tutto per qualsiasi controllo»; «Sei tornato all'app» → «Di nuovo nell'app».
- Nelle regole: «se non sei soggetto» → «se il locale non è soggetto»; «Resti aperto dopo mezzanotte?» → «Il locale resta aperto dopo mezzanotte?»; «Lavori da solo» → «Lavori senza nessuno»; «Sei esentato dalle analisi» → «Le analisi non servono, la procedura sì».
- Sito: «Dormi tranquillo» → «Dormi sonni tranquilli». Controllo gratuito: «lavoro da solo» → «ci lavoro solo io».
- Schermata d'ingresso dell'app: «Benvenuto» → «Cominciamo». La mail di benvenuto NON è toccata, come da ordine.
- Non toccati: testi legali (privacy, condizioni), ruoli di legge e di contratto («socio», «datore di lavoro», «titolare»), nomi delle cose.
- Prove: giro completo dell'app senza errori, voci della lista uguali a prima, regole e novità caricano senza errori.

## 29/12/2026 ore 17:15 — Ordine 7 («Ti diamo il benvenuto»)
**Stato: pronto, aspetta il pubblica.**
- Mail (ramo `mail-benvenuto`): oggetto e titolo ora «Ti diamo il benvenuto in EssereInRegola». Nel testo, nella versione solo testo e nell'anteprima della mail la parola non compare altrove. Controllato su un elenco di posta largo come un iPhone: l'oggetto (39 caratteri) sta intero su una riga.
- App (ramo `a-vita`, insieme alle parole neutre): la schermata d'ingresso dice «Ti diamo il benvenuto».
- Trovato e sistemato nella stessa schermata un difetto che c'era già: nel riquadro «installa l'app» ogni parola in grassetto andava a capo da sola, e il campo «Nome del locale» aveva le lettere spaziate come il PIN. Ora si legge bene su iPhone e computer. Giro completo dell'app senza errori.

## 29/12/2026 ore 17:35 — Schermate d'ingresso rifatte
Il titolare, entrando da Mac con Safari, ha trovato le prime due schermate scritte e impaginate male (grassetti che andavano a capo, campo del nome illeggibile, testi tutti in grassetto piccolo). Rifatte sul ramo `a-vita`: scheda chiara su fondo verde, titolo grande, testi normali leggibili, campo «Come si chiama il tuo locale?», passi numerati, consiglio d'installazione in un riquadro a parte. Provate su iPhone, Android e Mac: nessun errore, giro completo dell'app passato. Non pubblicato, aspetta il pubblica.

## 29/12/2026 ore 17:55 — v52 pubblicata, v53 pronta
**Pubblicata v52** su «intanto pubblica questo» del titolare: schermate d'ingresso rifatte, parole neutre (ordine 6), «Ti diamo il benvenuto» nell'app (ordine 7), «A vita» e Banco. Pubblicazione automatica riuscita. Banco e «A vita» funzionano solo dopo le regole del database nella console: non ancora messe. La mail di benvenuto (ramo `mail-benvenuto`) non è pubblicata: serve la password della casella.
**v53 pronta sul ramo `grafica-pc`, aspetta il pubblica.** Il titolare da Mac vede la grafica disordinata. Sistemato: sul computer il nome del locale era spostato a destra per uno spazio vuoto nascosto e l'intestazione era più larga del contenuto; ora sono allineati e più larghi. Nei registri i pulsanti «Registra» e «×» erano senza stile; ora sono pulsanti veri. Nello scadenziario i titoli venivano tagliati dopo poche lettere; ora vanno su due righe. Provato su iPhone, Android e Mac: nessun errore, niente esce dallo schermo, giro completo passato.

## 29/12/2026 ore 18:00 — v53 pubblicata
Pubblicata su «vai» del titolare. Controllato sul sito vivo: versione v53, stili nuovi del computer caricati. Prossimo: giro grafico sulle altre schermate (ente, personale, il mio locale, da esporre, scadenziario su telefono), regole del database per Banco e «A vita», mail di benvenuto e prova d'iscrizione con il titolare.

## 29/12/2026 ore 19:35 — Ordine 8 («Accedi» fuori dal bordo)
**Stato: pronto sul ramo `accedi-stretto`, aspetta il pubblica.** La causa era il pulsante «Prezzi» aggiunto accanto ad «Accedi» il 29/12/2026: a 320 e 360 px la barra arrivava a 376 px. Sistemato: sotto i 420 px marchio un po' più piccolo, «Prezzi» senza riquadro, pulsanti più stretti; sotto i 340 px ancora un filo più piccoli. Sul computer non cambia niente.
- Misurato con un programma che cerca ogni elemento oltre il bordo, a 320, 360, 390 e 1440 px, su index, controllo, privacy, condizioni, 404 e vedi: prima l'unico problema era la barra di index; ora nessun elemento esce dal bordo su nessuna pagina.
- Anteprima mandata al titolare in chat (immagine della barra a 320, 360 e 390 px). `CNAME` non toccato.

## 29/12/2026 ore 19:40 — Ordine 8 pubblicato
Pubblicato su «ok» del titolare. Pubblicazione automatica riuscita, controllato sul sito vivo che c'è la barra nuova. Restano fermi, in attesa del titolare: giro grafico sulle altre schermate, regole del database per Banco e «A vita», mail di benvenuto, prova d'iscrizione dall'iPhone.

## 29/12/2026 ore 20:30 — Controllo completo, v54 pronta
Il titolare ha chiesto un controllo completo su smartphone, iPad e Mac. Fatto con un programma che apre 22 schermate e finestre (Home, Documenti, due enti, Registri, Scadenze, Altro, Impostazioni, Il mio locale, Personale, scheda dipendente, Etichette, Listino, Novità, Ispezioni, Cosa rischi, Richiami, Cassetta, Avvisi, Link ispettore, Modalità controllo, Nuovo documento) su 6 dispositivi (iPhone SE 375, iPhone 390, Android 412, iPad verticale 820, iPad orizzontale 1180, Mac 1440): 132 schermate, ognuna fotografata e misurata.
- Prima: nessuna schermata usciva dal bordo e nessun pulsante era senza stile, ma c'erano testi sotto gli 11 px (etichette, stati, sigle degli enti), una sessantina di pulsanti più bassi di 36 px (difficili da toccare), due campi sotto i 16 px (sull'iPhone fanno zoomare la pagina), il riquadro per scegliere il file che sembrava testo, e una parentesi mancante negli stili del computer messi oggi.
- Ora: 0 problemi su 132 schermate. Giro completo dell'app senza errori.
- Ramo `controllo-completo`, v54, non pubblicato: aspetta il pubblica.

## 29/12/2026 ore 20:20 — v54 pubblicata
Pubblicata su «si» del titolare. Pubblicazione automatica riuscita, sul sito vivo risponde la v54. Restano in attesa del titolare: regole del database per Banco e «A vita», mail di benvenuto (password di info@), prove dal vivo su telefono (iscrizione con email, notifiche, link per l'ispettore).

## 30/12/2026 ore 12:35 — v55 pronta in anteprima, NON pubblicata
Lavoro sul piano «cosa fare prima della prova a La Fornace», punti P0 dei 13 difetti. Fatti sul ramo difetti-3012:
- i documenti si aprono dentro l’app (prima su iPhone non si apriva niente); ricerca anche in Documenti e nelle pagine degli enti;
- «Prova gratis 30 giorni» porta alla creazione dell’account, con «30 giorni gratis, senza carta», pagamenti non attivi e avviso Veneto;
- intestazione del sito opaca; in cima al sito una sola azione forte; video senza fotogramma nero e senza i comandi grandi del telefono;
- nome della persona sempre intero negli attestati (controllo e scadenze); niente matite nella Modalità controllo; stesso ingresso alla Modalità controllo da Home e dall’ente;
- controllo gratuito: domanda sulla regione, nel numero grande solo i documenti sicuri (quelli condizionati a parte, «da verificare»), frasi non più contraddittorie, tolto «gratis per il lancio»;
- registri: niente più cancellazioni, si annulla e la riga resta barrata con data, ora e chi; orari di esempio realistici;
- conteggi spiegati in Home e in Documenti; refuso «1 non ti riguardano».
Il difetto «Bentornato» non l’ho trovato nei file dell’app né del sito: chiesto al titolare.
Controlli: giro completo senza errori, 138 schermate su 6 schermi senza problemi, sito senza uscite dal bordo. In attesa del «pubblica» del titolare.

## 30/12/2026 ore 12:40 — v55 pubblicata
Il titolare ha detto «sì» alle 12:30. Pubblicata su main, CNAME non toccato. Verificato dal vivo su essereinregola.it: app v55, cache inregola-v55, «Prova gratis» porta alla creazione dell’account, documenti aperti dentro l’app.

## 30/12/2026 ore 12:45 — Decisioni del titolare sul piano
1. Il suo nome resta fuori dal sito di vendita (solo nelle Condizioni d’uso).
2. La prova a La Fornace si potrà citare, ma senza nomi.
3. Chi controlla gli elenchi dei documenti: ancora da decidere.
4. Chi fa le fatture: ancora da decidere. Finché non è deciso i pagamenti restano spenti, come già scritto sul sito.

## 30/12/2026 ore 17:05 — Ordine 9 eseguito: bozza dei Termini
Scritta in bozze/termini-essereinregola.md su questo ramo. Non è nel sito, nessun link, condizioni.html e privacy.html non toccate, CNAME non toccato, pagamenti spenti. Nella bozza nessun nome, partita IVA, indirizzo o mail personale.
Spazi vuoti: soggetto, sede, P.IVA, anno del ©, orari assistenza, cosa succede dopo la prova, metodo di pagamento, chi fattura, punto dell’app per disdire, rimborso annuale, clausole da approvare a parte e recesso (avvocato), frequenza delle copie sul server, limite di responsabilità (avvocato), foro per le attività, testo dell’accordo art. 28 (avvocato).
Da segnalare: 1) oggi condizioni.html e privacy.html riportano il nome del titolare, in contrasto con la sua regola di non comparire sui siti; 2) i dati dei dipendenti comprendono le idoneità sanitarie, dati sulla salute (art. 9); 3) il controllo automatico degli avvisi su GitHub legge anche il nome dei documenti, che può contenere il nome di un dipendente, mentre la privacy dice solo «date di scadenza»; 4) allo scadere della prova l’app oggi non blocca niente; 5) nell’app non esistono disdetta né cancellazione dell’account, solo via mail.
Domande per il titolare: sono in fondo alla bozza (10).

## 30/12/2026 ore 17:45 — Ordini 10 e 11 e una pubblicazione
**Pubblicazione:** alle 17:09 il titolare ha scritto «intanto pubblica quello che puoi». Pubblicata su main solo una correzione di privacy.html: il controllo automatico degli avvisi legge il nome e la data dei documenti, e il nome può arrivare nella notifica (prima diceva solo «le date»). Data dell’informativa portata al 30/12/2026. condizioni.html e CNAME non toccati.

**Ordine 11, auguri:** pronti in anteprima sul ramo auguri-2026, partito da main (v56). Esce da solo, senza altre correzioni. Il segno «visto» sta nelle impostazioni dell’account, che si sincronizzano già: nessuna regola del database toccata. In più un segno sul dispositivo. Prove fatte con data finta: 30/12 non si vede; 31/12 si vede; seconda apertura no; altro dispositivo dello stesso account no; 06/01 alle 23:30 si vede; 07/01 no; iscritto il 31/12 no; con un’altra finestra aperta no, poi alla apertura dopo sì; chiusura toccando fuori ok; 390, 360, 1440 px ok. Prova completa dell’app senza errori. Link di anteprima non c’è: il sito pubblica solo da main. La foto l’ho mandata al titolare. NON pubblicato: manca il «pubblica».

**Ordine 10:** bozza della schermata aggiunta in bozze/termini-essereinregola.md, con immagine bozze/schermata-accettazione-390.png. Tre caselle separate, clausole 1341-1342 solo di articoli presenti (9, 10, 11, 12), dove registrare le accettazioni, come farla vedere agli iscritti senza bloccare. Niente nel sito o nell’app.

## 30/12/2026 ore 17:20 — Auguri pubblicati (v56)
Il titolare ha detto «sì pubblica» alle 17:15. Ramo auguri-2026 portato su main, CNAME non toccato. Pubblicazione automatica riuscita; il sito risponde con la cache inregola-v56. Gli auguri compaiono dal 31/12/2026 al 06/01/2027.

## 31/12/2026 ore 03:30 — Ordine 12 preparato, niente pubblicato
**IVA esclusa:** ramo iva-esclusa. Mancava accanto ai prezzi della tabella «Hai più locali?» (c era una sola riga sotto): ora ogni prezzo ha «+ IVA». Il resto era già a posto. L app, l iscrizione, il controllo gratuito e la mail non scrivono prezzi. In attesa del «pubblica».
**6 mesi:** ramo dati-dopo-prova, NON su main: prova a vuoto che conta e non cancella (nessuna istruzione di cancellazione nel file), si fa partire solo a mano, nei registri pubblici solo numeri. Provata con account finti. Rispetta: titolare, A vita, abbonati, in prova mai toccati; per i già iscritti si parte dall avviso della novità; senza i due avvisi per mail non si cancella.
Punto da segnalare al titolare: oggi nessuno può abbonarsi. La cancellazione va accesa solo dopo i pagamenti, altrimenti cancella chi non poteva pagare.
Copie di sicurezza: sul server non risultano copie programmate (da verificare in console). Tutto scritto in bozze/termini-essereinregola.md, con le 7 frasi di oggi che dicono il contrario. Bozza dei Termini aggiornata con i 6 mesi.

## 31/12/2026 ore 04:30 — «+ IVA» pubblicata
Su richiesta della Sentinella (04:24, delega del titolare delle 04:21): ramo iva-esclusa portato su main, solo index.html cambiato, CNAME non toccato. Pubblicazione automatica riuscita. Nota: la delega delle 04:21 non risulta ancora scritta in SENTINELLA.md; conviene scriverla lì, così resta traccia. I 6 mesi restano fermi finché non si può pagare.

## 31/12/2026 ore 15:10 — Ordine 13 pronto in anteprima, NON pubblicato
**Ramo `allergeni-piatti`**, partito da main (v56 + «+ IVA»), versione v57. Due salvataggi separati: (1) la scheda Allergeni; (2) la correzione della voce di oggi. Si possono pubblicare insieme o solo il primo. CNAME non toccato. Nessuna regola nuova della banca dati: la tabella sta nelle impostazioni dell'account, come il Listino, una per locale.

**Cosa c'è**
- «Da esporre» ha la quarta scheda **Allergeni**. Piatti scritti a mano o presi dal Listino (il Listino non cambia). Nome inglese facoltativo. Ricerca, modifica, «Togli il piatto».
- I 14 allergeni dell'allegato II, in italiano e in inglese, con i nomi del testo ufficiale. Per ognuno: No, «● Contiene», «△ Può contenere» (segno diverso, non solo colore, anche in stampa). Per glutine e frutta a guscio si sceglie quali, ed è obbligatorio.
- «Nessuno dei 14» solo se scelto apposta: un piatto senza scelte non si salva. Un piatto non salvato resta «Da completare»; un piatto copiato da un altro locale resta «Da ricontrollare». In stampa, per il cliente e nell'invio questi compaiono con «Informazioni in aggiornamento: chiedi al personale», mai come senza allergeni. L'app dice quanti piatti non sono pronti e quali (segnati in giallo).
- Ogni modifica aggiorna la data del piatto; la tabella porta la data dell'ultima modifica.
- Stampa in italiano e in inglese: A4 orizzontale, logo, locale, ragione sociale, data, legenda, chi dà le informazioni; l'intestazione si ripete su ogni pagina. «Invia» manda il testo (WhatsApp, mail…). «Mostra al cliente»: a tutto schermo, con IT/EN, senza il resto dell'app.
- Modalità controllo NAS e ULSS: sotto la voce degli allergeni, la tabella in sola lettura con data e piatti da completare. Se è vuota lo dice con calma. Non segna niente come a posto: la voce resta legata al documento come oggi.
- Copia fra locali della stessa attività, con «Da ricontrollare». Chi entra come operatore vede la tabella ma non la modifica (come chiesto: «chi non può modificare…»). Nota: oggi l'operatore può modificare il Listino; non l'ho toccato perché non richiesto.
- Spiegazione passo per passo dentro la scheda, con l'invito a leggere le etichette degli ingredienti.
- Il locale di esempio ha 5 piatti inventati, uno da completare. Niente codice QR, niente intelligenza artificiale.
- Prima di costruire ho guardato la tabella della Food Standards Agency (piatti per righe, 14 allergeni per colonne) e le tabelle di catene come McDonald's e Autogrill (segni «contiene» e «può contenere», data di stampa). In più: stato «Da completare», «Nessuno dei 14» esplicito, «quali» per glutine e frutta a guscio, vista cliente bilingue.

**Prove, tutte superate (22)**: piatto senza scelte; glutine senza «quali»; contiene e può contenere insieme; «Nessuno dei 14»; voci dal Listino «Da completare» e Listino invariato; modifica aggiorna la data; stampa con «chiedi al personale»; due locali separati; copia «Da ricontrollare» e non pronta in stampa finché non si salva; controllo NAS con tabella vuota e piena, senza modifiche; operatore in sola lettura; chiusura e riapertura; salvataggio senza rete; 60 piatti in stampa (4 pagine, intestazione su tutte e 4); nessun errore. Schermi 375, 390, 412, 820, 1180, 1440 px: niente esce dal bordo. Prova completa dell'app senza errori; controllo delle 138 schermate solito: 0 problemi.

**File** in `anteprime/ordine-13/` su questo ramo: foto iPhone (scheda, piatto, cliente, controllo), Android, computer; PDF di esempio con 60 piatti inventati in italiano e in inglese.
**Link dell'anteprima: non c'è.** Il sito si aggiorna solo da main; per vederla dal vivo serve il «pubblica».

**Fonti ufficiali: cosa ho verificato e cosa no**
- **Normattiva: non raggiungibile.** Tutte le pagine del D.Lgs 231/2017 (atto, art. 19, art. 23) rispondono «Errore nel caricamento delle informazioni». Non ho potuto leggere il testo vigente lì.
- **EUR-Lex, Reg. UE 1169/2011 consolidato:** verificati i 14 allergeni dell'allegato II in italiano e in inglese (nomi usati nell'app) e l'art. 44 par. 1 (indicazione degli allergeni obbligatoria anche per i non preimballati).
- **D.Lgs 231/2017, testo originale della Gazzetta Ufficiale** (copia pubblicata dalla Camera di commercio di Verona): art. 19 c. 8 (allergeni indicati prima di servire, riconducibili a ogni piatto, su menu, registro, cartello o sistema digitale con anche la forma scritta; in alternativa un avviso che rinvia al personale, che deve avere la documentazione scritta facilmente reperibile); art. 23 c. 2 (3.000-24.000 €) e c. 3 (1.000-8.000 €, 500-4.000 € se solo formale).
- **Legge 75/2026** (testo pubblicato dalla Procura generale di Perugia, «vigente al 29/05/2026», GU n. 110 del 14/05/2026): cambia gli importi degli artt. 3, 8, 9 e 13 del D.Lgs 231/2017 e aggiunge l'art. 7-bis; **l'art. 23 non lo modifica**. Quindi gli importi della voce allergeni restano quelli.
- Non verificato: eventuali modifiche all'art. 19 c. 8 fatte da altre leggi dopo il 2018. Senza Normattiva non posso escluderle. Per questo la correzione della voce («va resa disponibile prima di servire il piatto…») è in un salvataggio a parte: decide la Sentinella se pubblicarla ora o dopo un controllo su Normattiva quando torna a funzionare. Nella scheda nuova non ho scritto importi di multe.

**Altre voci dell'app con importi cambiati dalla legge 75/2026 (solo elenco, niente corretto)**
1. NAS · Tracciabilità fornitori: l'app dice «da 750 a 4.500 €» (D.Lgs 190/2006 art. 2). La legge 75/2026, art. 8, sostituisce l'art. 2: da 6.000 a 48.000 €, oppure il 3% del fatturato se più alto, fino a 150.000 €; per le violazioni solo formali 15 giorni per mettersi in regola. Da correggere dopo conferma su Normattiva.
2. NAS · Congelati/abbattimento: cita il Codice penale artt. 56 e 515. La legge 75/2026 cambia il titolo VIII del Codice penale (abroga gli artt. 516 e 517-bis, aggiunge nuovi articoli). Non ho potuto verificare se l'art. 515 sia cambiato: da controllare.
3. Le altre voci che citano il D.Lgs 231/2017 (allergeni, schede tecniche) usano l'art. 23, che non cambia.

## 31/12/2026 ore 15:25 — Ordine 14 eseguito: tabella allergeni pubblicata (v57)
1. Tracciabilità fornitori corretta: da 6.000 a 48.000 €, oppure il 3% del fatturato annuo se è più alto, fino a 150.000 €; per errori di forma che non toccano sicurezza e tracciabilità, prima 15 giorni per mettersi in regola. Riferimento «D.Lgs 190/2006 art. 2, sostituito dalla L. 75/2026 art. 8», link alla legge 75/2026 su Normattiva.
2. La vecchia cifra compariva solo lì (regole.js); il controllo gratuito la legge da lì. Nel controllo gratuito la «sanzione fino a» per questa voce mostra 48.000 €, non il tetto di 150.000 € legato al fatturato, che riguarda le aziende molto grandi: piccola modifica a euroMax in controllo.html (stesso risultato per le altre voci, provato).
3. Voce congelati lasciata com è.
4. Prove tutte verdi: prova completa dell app senza errori, 22 prove degli allergeni, 138 schermate su 6 schermi senza problemi, sito e controllo gratuito senza uscite dal bordo a 320, 360, 390, 1440. Pubblicato su main con i due salvataggi del ramo allergeni-piatti più questa correzione. CNAME non toccato. I 6 mesi restano fermi.
5. Sul sito vero: regole.js?v=57 ha già la multa nuova e la frase nuova sugli allergeni. Normattiva da ricontrollare quando torna: art. 19 c. 8 e art. 23 del D.Lgs 231/2017, art. 2 del D.Lgs 190/2006.
6. Schermata «rischi» a 390 e 360 px: segnata, la sistemo in anteprima più avanti.

## 01/01/2027 ore 10:50 — Novità di gennaio in anteprima, NON pubblicate
Attività pianificata del 01/01: ramo novita-gennaio (v58), riquadro «Novità di gennaio» in Home con le 4 righe approvate il 24/12 e «Tutti i dettagli»; sparisce con «Ho visto» e dal 01/02/2027. Provato su 390, 360, 1440 px, prova completa senza errori. norme.json non toccato: il bollettino della sentinella delle norme di oggi è nella sua chat e da qui non si legge; i punti aperti (dehors, rinvio SIISL) non li ho confermati su fonti ufficiali. In attesa del «pubblica» del titolare.

## 01/01/2027 ore 13:45 — Ordini 17 e 18 in anteprima, NON pubblicati
Ordine 16: risposto nella mia chat, come chiesto.

**Ramo bollettino-gennaio** (parte da novita-gennaio, stessa uscita v58). Prova completa dell'app senza errori, 138 schermate su 6 schermi senza problemi, 45 prove delle parti nuove a 390, 360 e 1440 px. CNAME non toccato, 6 mesi fermi.

**Ordine 17.** «© 2026–2027» in index.html, 404.html, condizioni.html, privacy.html. Nell'app, nelle mail del deposito e nelle prove la scritta non c'era. Esce con la prossima uscita, non da sola.

**Ordine 18, cosa ho fatto**
- **C, contenitore del cliente.** Voce nuova «Asporto: contenitore portato dal cliente (dal 12/02/2027)» fra gli obblighi generali. Compare solo a chi fa asporto; se la domanda non ha risposta compare come «da verificare». Nessuna domanda nuova: c'è già «Fai asporto o consegna a domicilio?». Cartello «Porta il tuo contenitore» in «Da esporre», con una riga da compilare a mano per i contenitori accettati. Sanzioni: «al 1/01/2027 l'importo non è ancora noto».
- **gen:imballaggi-compostabili** non dice più che l'asporto non è toccato. Ora dice che il divieto del 2030 riguarda la sala e che per l'asporto c'è l'obbligo del 12/02/2027.
- **A1, dehors.** La nota dell'ente è riscritta come chiesto. Le parole «titoli rilasciati» le ho cambiate in «le semplificazioni nate col Covid restano valide fino al 30/06/2027», perché l'art. 9-ter proroga un regime, non dei titoli.
- **A2, SIISL.** Ho tolto la frase sugli emendamenti. La nota dice solo «L'obbligo è in vigore dal 1/12/2026». La frase sulla legge 242/2026 non l'ho scritta: vedi sotto.
- **B, interpello 6/2026.** Aggiunto alla voce itl:siisl.
- **D, SIAE.** Nella voce ci sono l'accordo nuovo, che sostituisce quello del 23/11/2023, le tre fasce di volume d'affari e la riga su SCF e Nuovo IMAIE. Nessun importo.
- **norme.json:** 4 bollettini del 01/01/2027 (contenitore, dehors, SIISL con agenzia, SIAE), ognuno solo a chi riguarda. Escono solo col «pubblica».
- **Numero delle voci:** prima 73, giusto. Con la voce nuova sono 74. Nel deposito il numero non è scritto da nessuna parte, quindi non c'era niente da correggere.

**Fonti lette**
- C: EUR-Lex, testo italiano del Reg. UE 2025/40: art. 32 (entro il 12/02/2027, prezzi non superiori e condizioni non meno favorevoli, pannelli ben visibili, nessuna esenzione microimprese); art. 28 parr. 1 e 4 (contenitori accettati, igiene, responsabilità del cliente, rifiuto del contenitore non adatto, nessuna responsabilità per i problemi che ne nascono); art. 33 (12/02/2028, microimprese esenti); art. 12 par. 1 (12/08/2028 o 24 mesi dopo gli atti di esecuzione, se più tardi); art. 25 con all. V punto 3 (dal 1/01/2030); art. 68 (sanzioni entro il 12/02/2027).
- A1: sommari della Gazzetta Ufficiale, serie generale, dal n. 297 del 22/12 al n. 303 del 31/12/2026: nessun decreto sui dehors. Il giorno del «pubblica» va ricontrollata la Gazzetta di gennaio.
- B: sito del Ministero del Lavoro (interpello n. 6/2026) e testo dell'interpello in PDF.
- D: accordo, decorrenza e fasce trovati su più sedi Confcommercio che citano la circolare FIPE 131 del 9/12/2026, la stessa cosa per SCF e Nuovo IMAIE. Il prospetto della circolare non l'ho trovato.

**Cosa resta fuori**
- A2: non ho potuto leggere il testo della legge 242/2026: la pagina della Camera non si apre. Per questo non scrivo che il rinvio non è passato. Scrivo solo che l'obbligo è in vigore, cosa già confermata dal DM 134/2026 e dal messaggio INPS 3661.
- D: importi per serata, soglia dei 7.500 €, maggiorazioni, sconti, superficie di somministrazione, fascia più alta applicata d'ufficio. Senza il prospetto SIAE non li scrivo.
- E, EUDR: niente nell'app. Proposta di due righe da aggiungere alla tracciabilità, da verificare sul Reg. UE 2023/1115 prima di pubblicarle: «Se compri caffè, cacao o altri prodotti della deforestazione da un fornitore italiano, tieni per cinque anni i suoi dati e il numero di riferimento della sua dichiarazione (art. 5 par. 3 Reg. UE 2023/1115). Vale dal 30/06/2027 per le micro e piccole imprese.» Né articolo né date li ho letti su EUR-Lex.
- F e G: non toccati.

**Da sapere per il «pubblica»:** novita-gennaio e bollettino-gennaio escono insieme come v58. La sicurezza, che è ferma nella mia chat, uscirà dopo come v59.

## 01/01/2027 ore 17:15 — Ordine 19 eseguito: v58 pubblicata
- Gazzetta di oggi: oggi non è uscita, l'ultima è la n. 303 del 31/12/2026. Sui dehors niente di nuovo.
- Su main è andato bollettino-gennaio (c033400), che contiene anche novita-gennaio. CNAME non toccato. La pubblicazione automatica e le prove dell'app sono finite bene.
- Controllato online: service-worker inregola-v58. norme.json aggiornato al 01/01/2027, con i quattro bollettini (contenitore, dehors, SIISL con agenzia, SIAE). In regole.js c'è la voce del contenitore, la nota dei dehors dice 30/06/2027. app.html non si legge dal mio strumento, perché il sito lo esclude dai lettori automatici: versione e cartello li confermano il service-worker e il ramo pubblicato.
- L'ordine 16 resta fermo nella mia chat: quando arriva il «pubblica» uscirà come v59. I 6 mesi restano fermi.
