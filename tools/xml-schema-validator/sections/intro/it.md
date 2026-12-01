## Convalidare un documento XML con uno schema XSD

Incolla il documento XML e la sua definizione di schema XML (XSD) principale o apri i file UTF-8 dal tuo dispositivo. Seleziona **Convalida XML** per verificare che elementi, attributi, tipi di dati e spazi dei nomi siano conformi allo schema. La convalida avviene nel browser.

## Leggere gli errori di convalida

I risultati distinguono un documento XML non ben formato, uno schema che non è stato caricato e un documento che viola una regola dello schema. Quando disponibili, usa il numero di riga e il percorso XML per individuare l’elemento interessato. Carica l’esempio e sostituisci `49.50` con `unknown` per vedere cosa succede quando lo schema richiede un numero decimale.

## Includere e importare schemi

Il validatore supporta XSD 1.0. Se lo schema principale rimanda a un altro file tramite `xs:include` o `xs:import`, espandi **Schemi inclusi o importati** e aggiungi i file indicati. Nello schema, usa nomi di file relativi come `types.xsd` per indicare file nella stessa cartella. Il validatore risolve i riferimenti usando i file che aggiungi.
