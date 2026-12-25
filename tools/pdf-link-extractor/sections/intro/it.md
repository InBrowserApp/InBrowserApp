## Come estrarre link da un PDF

Scegli un PDF per vedere gli indirizzi web dietro testi e immagini cliccabili. Cerca un dominio o parte di un percorso per filtrare l’elenco. Copia un URL, tutte le corrispondenze con un indirizzo per riga oppure scarica URL e numeri di pagina in CSV. Copia ed esportazione includono anche le corrispondenze oltre le righe visibili.

Un rapporto potrebbe collegare le parole «Leggi lo studio» alle pagine 2 e 7 a `https://example.org/study`. L’estrattore elenca l’indirizzo una volta con entrambe le pagine. Le pagine sono contate da 1 nell’ordine del file, copertina inclusa. I numeri stampati possono differire.

## Quali link appaiono nell’elenco?

Lo strumento legge destinazioni HTTP e HTTPS dalle annotazioni di link PDF. Il lettore può normalizzare gli indirizzi, per esempio aggiungendo una barra finale al dominio. Stringhe di query e frammenti diversi come `#results` rimangono separati. Salti interni, segnalibri, link email e numeri di telefono sono esclusi.

Alcuni visualizzatori rendono automaticamente cliccabili gli indirizzi stampati. Se il PDF contiene solo testo, usa [Estrai testo PDF](../pdf-text-extractor/) e poi [Estrai URL dal testo](../url-extractor/). Una scansione senza livello di testo può richiedere prima [OCR PDF](../pdf-ocr/).

## Controlla le destinazioni prima di condividere

Confronta gli indirizzi con le etichette visibili prima di pubblicare una brochure o inviare un rapporto. Il PDF rimane nel browser. Lo strumento mostra i link come testo senza aprirli o verificarne il funzionamento. Controlla i domini sconosciuti e rimuovi i token di accesso privati dagli elenchi condivisi.
