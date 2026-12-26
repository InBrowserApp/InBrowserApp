## Come verificare un numero di telefono

Inserisci un numero con il segno più e il prefisso internazionale. Per un numero nazionale, seleziona il Paese o l’area geografica in cui è stato assegnato. Un `+` iniziale ha la precedenza sulla selezione. Per trovare più numeri in un’email o in un documento, usa l’[estrattore di numeri di telefono](../phone-number-extractor/).

Ad esempio, seleziona Regno Unito e inserisci `020 7946 0958`. In questo caso lo zero iniziale è un prefisso di selezione nazionale. Lo stesso numero appare come `+44 20 7946 0958` nel formato internazionale. Mantieni le cifre originali quando inserisci un numero nazionale. In alcuni Paesi, tra cui l’Italia, lo zero iniziale può far parte del numero internazionale.

## Quale formato devo copiare?

- **E.164** usa un segno più e fino a 15 cifre, compreso il prefisso internazionale. Per l’esempio, salva `+442079460958` in un database di contatti. Usa un campo di testo per conservare il segno più.
- **Internazionale** e **Nazionale** usano spazi e punteggiatura familiari per la visualizzazione. Il formato nazionale presuppone che chi legge conosca l’area geografica.
- **Link telefonico** fornisce un URI per un sito web o una [vCard](../vcard-generator/). Inserisci `+1 202 555 0148 ext. 23` per ottenere `tel:+12025550148;ext=23`. L’interno appare separato dal numero principale e non rientra nel formato E.164.

## Che cosa significa un risultato valido?

Una lunghezza possibile da sola non basta. Il controllo usa le regole di numerazione di libphonenumber-js per verificare anche le cifre. Un intervallo introdotto di recente potrebbe mancare fino all’aggiornamento delle regole. I numeri brevi di servizio e quelli di emergenza sono esclusi da questa verifica.

Il numero rimane nel browser. Non viene inviata alcuna chiamata o messaggio. Una corrispondenza non dimostra che qualcuno sia titolare del numero né che questo possa ricevere chiamate o SMS.
