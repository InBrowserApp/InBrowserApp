## Come confrontare due file .env

Scegli file locali o incolla il contenuto in ciascun pannello. Usa `.env.example` come A e il file da controllare come B. **Solo in A** elenca le variabili mancanti in B. **Solo in B** mostra chiavi aggiuntive da documentare eventualmente. Scambia i file per invertire il confronto.

Per esempio, se A contiene `PORT=3000` e `LOG_LEVEL=info`, mentre B contiene `PORT=8080` e `DEBUG=false`, il rapporto mostra `LOG_LEVEL` solo in A, `DEBUG` solo in B e `PORT` tra i valori diversi. Un’assegnazione vuota come `TOKEN=` conta come variabile definita.

## Cosa conta come differenza?

I nomi distinguono maiuscole e minuscole. Ordine, commenti e virgolette equivalenti non influiscono sul risultato. Il parser accetta il prefisso facoltativo `export` e valori tra virgolette su più righe. Usa lettere (A–Z, a–z), cifre (0–9) e trattini bassi per nomi che iniziano con una lettera o un trattino basso. Metti tra virgolette un valore contenente un `#` letterale. Se un nome compare due volte, si usa l’ultima assegnazione. Correggi le righe non valide nell’editor e ricarica il file.

Il confronto usa stringhe, quindi `001` è diverso da `1`. Riferimenti come `${HOST}` restano letterali. Non vengono eseguiti comandi shell. Controlla le regole di espansione ed escape del tuo caricatore. Il [convertitore .env](/it/tools/env-converter/) usa lo stesso parser per JSON e YAML.

## Condividere un rapporto di configurazione

Lo strumento legge entrambi gli input nel browser. I valori sono nascosti ed esclusi dal rapporto copiato. Anche i nomi possono rivelare servizi interni, quindi controlla il rapporto prima di condividerlo. Cancella gli input al termine. Usa [confronto testo](/it/tools/text-diff/) per esaminare riga per riga file non sensibili quando commenti e formattazione sono importanti.
