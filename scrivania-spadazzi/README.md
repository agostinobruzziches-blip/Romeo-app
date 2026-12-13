# Scrivania – Dott.ssa Federica Spadazzi

Dashboard per la posta di Federica: ogni mattina mostra cosa è urgente, a chi deve rispondere, chi aspetta una sua risposta, le date trovate nelle mail e le pratiche aperte. Per ogni mail da gestire ha già pronta la **bozza di risposta**, che lei può modificare e inviare senza aprire Gmail.

È un **artefatto di claude.ai** (`index.html`), non una pagina web autonoma: usa i servizi che il visualizzatore di claude.ai mette a disposizione della pagina.

## Com'è fatta (versione semplificata)

Una sola colonna, uguale su telefono e PC, in due pagine:

1. **Le cose da fare**:
   - il punto di oggi, scritto da Claude, con la barra "ti restano N mail" e il pulsante "Comincia dalla prima";
   - tre gruppi: *Prima di tutto*, *Da rispondere*, *Aspetti una risposta*. Ogni mail è una riga con chi scrive, cosa serve e un pulsante (Rispondi / Sollecita / Leggi);
   - *I prossimi 7 giorni*: il calendario e le date trovate nelle mail, con "Metti in agenda";
   - in fondo, chiuse: le mail solo da leggere e quelle già sbrigate.
2. **Una mail alla volta**:
   - cosa ti chiede, le date con "Metti in agenda" e "Leggi la mail";
   - la risposta già pronta e modificabile, con un grande "Invia" da toccare due volte;
   - sotto, tre link: chiedi a Claude di riscriverla, finiscila in Gmail, non serve rispondere.

   Dopo l'invio passa da sola alla mail successiva.

## Come funziona dietro

| Pezzo | Cosa fa | Da dove |
|---|---|---|
| Lettura posta | Conversazioni degli ultimi 21 giorni (in arrivo, senza promozioni/social/forum) e inviate | connettore **Gmail** di chi apre la pagina: `search_threads`, `get_thread` |
| Classificazione | Categoria, urgenza, azione (rispondere / aspetti risposta / leggere), riassunto, pratica, scadenze | **Claude** (`sample.json`), una chiamata ogni 20 conversazioni nuove |
| Il punto di oggi | 3–5 frasi sulla giornata | Claude, modello veloce, in cache per un'ora |
| Bozze | Pronte in automatico per le 8 più importanti, le altre su richiesta; ritocchi ("più breve", testo libero) | Claude, con le informazioni dello studio (sedi, fondo spese, link prenotazione) |
| Invio | Solo dopo "Invia" e "Sì, invia"; risponde nella stessa conversazione | Gmail `reply` |
| Bozza in Gmail | Per finirla dal telefono | Gmail `create_draft` |
| Calendario | Prossimi 30 giorni di Google Calendar + date trovate nelle mail, con "Aggiungi" | **Google Calendar**: `list_events`, `create_event` |

Su questo dispositivo (`localStorage`, chiave `scrivania-spadazzi-v1`) restano solo classificazioni, bozze, mail segnate come fatte e date già aggiunte, per non rifare il lavoro a ogni apertura. Il pulsante in fondo alla pagina le cancella.

## Profilo: per chi è la scrivania

Dal pulsante **Impostazioni** in alto (o dal riquadro che compare prima di collegare la posta):

| | Uso generico (predefinito) | Studio medico-legale |
|---|---|---|
| Per chi | chiunque | la Dott.ssa Spadazzi |
| Categorie | Clienti, Fornitori, Colleghi, Amministrazione, Appuntamenti, Personale, Altro | Paziente, Avvocato, CAF, INPS/INAIL, Tribunale/CTU, Assicurazione… |
| Urgenze | scadenze entro 48 ore, solleciti, problemi con clienti, ordini, pagamenti | udienze, CTU, termini, visite fissate, solleciti |
| Bozze | Lei/tu secondo l'interlocutore, firma scelta dall'utente | informazioni dello studio, fondo spese, link di prenotazione, firma "Dott.ssa Federica Spadazzi" |
| Notifiche automatiche (scheda "Aggiornamenti" di Gmail) | escluse | incluse |

Il profilo (tipo, nome, firma, lavoro in poche parole) è salvato nel browser (`scrivania-profilo-v1`). Classificazioni e bozze ricordano con quale profilo sono state fatte: se il profilo cambia, vengono rifatte.

## Due modi

- **Demo**: mail, calendario e bozze inventati. Si vede sempre, anche a chi non ha i connettori.
- **La tua posta**: compare il pulsante "Collega la mia posta" se chi apre la pagina può usare connettori e Claude. Alla prima volta claude.ai chiede il permesso per Gmail, Google Calendar e Claude. Dalla volta dopo la posta si carica da sola.

## Da sapere

- La pagina legge la posta **di chi la apre**: se la apre Agostino, legge la Gmail di Agostino.
- Chi apre un artefatto pubblicato da un'altra organizzazione non può usare i propri connettori: vede solo la demo. Per usarla con la sua posta, Federica deve aprire una copia pubblicata dal **suo** account Claude (oppure far parte della stessa organizzazione).
- Classificazione e bozze consumano l'utilizzo Claude di chi apre la pagina.
- Il contenuto delle mail passa da Claude, sul suo account, come già succede quando usa Claude con Gmail.
- Niente viene inviato o aggiunto al calendario senza un tocco esplicito e, per l'invio, una conferma. Se una bozza contiene ancora `[DA COMPLETARE …]` o `[LINK PRENOTAZIONE]`, la conferma lo segnala.

## Da fare

- Sostituire `[LINK PRENOTAZIONE]` in `STUDIO` con l'indirizzo vero quando la pagina prenotazioni sarà pubblicata.
- Valutare un'etichetta Gmail "Fatto" (oggi "Segna come fatto" vale solo su questo dispositivo).
- Valutare l'archiviazione dopo l'invio.
