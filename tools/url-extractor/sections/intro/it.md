## Come estrarre i link da un testo

Incolla una conversazione, una newsletter o degli appunti in Markdown nel campo **Testo originale**. L’estrattore di URL elenca gli indirizzi web nell’ordine in cui compaiono, uno per riga. Funziona nel browser senza aprire i link. Se modifichi il testo, l’elenco si aggiorna subito.

Per esempio, da `Leggi [la guida](https://example.org/guide).` si ottiene `https://example.org/guide`. Se lo stesso indirizzo compare una seconda volta, viene conteggiato di nuovo. Con l’opzione **Rimuovi duplicati** attiva, nell’elenco compare solo la prima occorrenza. Disattivala per mantenere tutte le ripetizioni, per esempio se vuoi verificare quante volte viene citata una fonte.

## Quali indirizzi vengono inclusi?

L’estrattore cerca gli indirizzi che iniziano con `http://`, `https://` o `www.`. Esclude gli indirizzi email, i percorsi relativi come `/guide` e i domini senza prefisso come `example.org`. Quando copi da una pagina web, includi gli indirizzi effettivi. Il solo testo di un link, come «Leggi di più», non contiene alcun URL da estrarre.

Di norma l’estrattore esclude la punteggiatura che circonda il link e le parentesi di chiusura senza la corrispondente apertura. Conserva le parentesi che fanno parte del link, come in `https://example.org/wiki/Paris_(Texas)`. Nel testo semplice non è sempre chiaro dove finisca un URL. Se il punto o il punto interrogativo finale fa parte dell’indirizzo, confrontalo con l’originale prima di usare l’elenco.

## Copiare i link o salvare un file di testo

Premi **Copia URL** per trasferire l’elenco visualizzato negli appunti e incollarlo in un foglio di calcolo o in un documento. **Scarica TXT** salva lo stesso elenco in un file di testo con codifica UTF-8. Il testo originale resta invariato in entrambi i casi.

L’estrattore conserva gli indirizzi così come sono scritti, inclusi i parametri di query e i frammenti. Per esempio, `www.example.org/news?id=7#today` mantiene sia l’identificativo dell’articolo sia la sezione. Una differenza tra maiuscole e minuscole, nei parametri o nella presenza della barra finale basta a distinguere due link.

Per eliminare i parametri delle campagne dai link che iniziano con `http://` o `https://`, usa [Rimuovi parametri di tracciamento dagli URL](/it/tools/url-tracking-cleaner/). Gli indirizzi che iniziano con `www.` restano invariati. Per esaminare un singolo URL completo, apri [Parser e Builder URL](/it/tools/url-parser-builder/).
