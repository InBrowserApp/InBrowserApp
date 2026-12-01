## Come controllare un Dockerfile

Incolla il Dockerfile o seleziona **Apri file**, poi scegli **Controlla Dockerfile**. Seleziona una segnalazione per andare alla riga e alla colonna corrispondenti. Con **Carica esempio** puoi provare lo strumento su un Dockerfile con un errore e un avviso. La verifica avviene nel browser.

## Leggi gli errori e gli avvisi

Gli errori segnalano problemi come un’istruzione `FROM` mancante, un’istruzione non riconosciuta o argomenti non validi. Ad esempio, `COPY` richiede un’origine e una destinazione. Gli avvisi segnalano istruzioni deprecate come `MAINTAINER` e ripetute come `CMD`. Mantieni il `CMD` adatto a ogni fase e usa `LABEL` per i metadati dell’immagine. Se ricevi un avviso su un’opzione, controlla quale versione della sintassi Dockerfile la supporta. I risultati mostrano il messaggio originale del parser insieme alla spiegazione nella tua lingua.

## Controlla un Dockerfile con più fasi di build

Ogni `FROM` avvia una fase di build. Quando usi `AS`, assegna un nome univoco a ciascuna fase, così un riferimento come `COPY --from=build` può individuare quella giusta. Lo strumento esamina le istruzioni e gli argomenti nel testo fornito. Docker può anche risolvere i contesti di build con nome, le immagini di base e i file a cui fanno riferimento le istruzioni. [Riferimento Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Controlla il progetto con Docker

Esegui `docker build --check .` dalla cartella del progetto. BuildKit esegue i controlli con il contesto di build e la versione della sintassi Dockerfile usati dal progetto. Se il Dockerfile ha un altro nome, usa `docker build --check -f Dockerfile.dev .`. Questo può individuare problemi che dipendono dal contesto, come un file sorgente escluso da `.dockerignore`. [Controlli di build di Docker](https://docs.docker.com/build/checks/)
