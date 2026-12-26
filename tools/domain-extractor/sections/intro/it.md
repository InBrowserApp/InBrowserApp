## Estrarre domini da una colonna di URL

Incolla un indirizzo web per riga da un foglio di calcolo, un elenco di preferiti o un report. Lo strumento rimuove protocollo, credenziali, porta, percorso, query e frammento. Conserva la prima occorrenza di ogni dominio nell’ordine originale. Copia i risultati in una nuova colonna o scarica un file di testo semplice.

Per esempio, `https://shop.example.co.uk/cart?id=42` e `www.example.co.uk` producono un risultato: `example.co.uk`. Mantenendo i sottodomini ottieni invece due nomi host: `shop.example.co.uk` e `www.example.co.uk`. Disattiva la rimozione dei duplicati per conservare le occorrenze ripetute.

## Cosa si intende per dominio?

Il risultato predefinito è il dominio registrabile, talvolta detto dominio radice. Comprende il suffisso pubblico e l’etichetta immediatamente alla sua sinistra. Prendere solo le ultime due parti di un nome host darebbe `co.uk` per tutti i siti sotto quel suffisso.

La Public Suffix List inclusa contiene anche suffissi privati. Per esempio, `alice.github.io` e `bob.github.io` restano siti distinti. L’output è in minuscolo. I nomi internazionali usano il [Punycode](/it/tools/unicode-punycode-converter/) ASCII: `bücher.de` diventa `xn--bcher-kva.de`.

## Perché ci sono meno risultati delle righe inserite?

Lo strumento accetta link HTTP e HTTPS, indirizzi che iniziano con `//` e nomi host senza protocollo, con percorsi facoltativi. Ignora righe vuote, indirizzi email e IP, nomi host non validi, suffissi senza nome del sito e suffissi assenti dalla lista inclusa. Le righe ignorate non lasciano segnaposto, anche se la rimozione dei duplicati è disattivata. L’elaborazione avviene nel browser e non verifica l’esistenza del sito.

Per i link presenti nei paragrafi, prima [estrai gli URL dal testo](/it/tools/url-extractor/). Per il codice sorgente di una pagina, usa l’[estrattore di link HTML](/it/tools/html-link-extractor/).
