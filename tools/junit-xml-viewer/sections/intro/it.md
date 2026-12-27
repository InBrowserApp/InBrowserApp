## Come leggere un report JUnit XML

Scarica l’artefatto XML dal processo CI o scegli un report locale. Per esempio, Maven Surefire scrive spesso `TEST-*.xml` in `target/surefire-reports`. Con pytest esegui `pytest --junitxml=report.xml` e apri il file risultante. Scegli un report UTF-8 alla volta.

Seleziona un conteggio di stato per filtrare. Cerca per nome del test, classe o suite. Espandi un caso con dettagli per esaminare messaggio, traccia dello stack o output acquisito. Copia solo il necessario e controlla che i log non contengano segreti prima di condividerli.

## Cosa significano gli stati?

Il visualizzatore legge elementi `testcase` sotto un singolo `testsuite` o una raccolta `testsuites`, incluse suite annidate. Per esempio, un caso `test_total` con `<failure message="Expected 42"/>` conta come un test non riuscito. Un valore `time` di `0.25` indica un quarto di secondo.

- `failure` indica generalmente un’asserzione non soddisfatta.
- `error` indica spesso un’eccezione imprevista o un problema di configurazione.
- `skipped` indica un test non eseguito.
- Un caso senza questi tre elementi figli conta come superato. Se ne compaiono più di uno, errore prevale su mancata riuscita, poi ignorato.

## Perché i totali possono differire dal pannello CI?

I conteggi derivano dai casi nel file, non dai totali negli attributi della suite. I nomi duplicati contano separatamente. Un pannello CI può unire più file o raggruppare i tentativi. Attributi di stato specifici dell’esecutore ed estensioni per tentativi non vengono interpretati. Viene mostrato solo l’output collegato direttamente a un caso. Un report con soli totali di suite non contiene risultati individuali da mostrare.

Per cercare in un log di console separato usa il [visualizzatore di log testuali](/it/tools/text-log-viewer/). Per la struttura XML sottostante usa [XML in JSON](/it/tools/xml-to-json-converter/).
