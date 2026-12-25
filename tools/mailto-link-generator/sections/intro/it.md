## Come creare un link per inviare email

Inserisci l’indirizzo del destinatario, ad esempio `hello@example.com`. Aggiungi un oggetto o un messaggio in testo semplice se vuoi preparare una bozza per il mittente. Separa più indirizzi con virgole. Per creare un modello riutilizzabile puoi lasciare vuoto il destinatario.

- Incolla il **link mailto** nel campo URL dell’editor del sito, di un pulsante o della firma. Ad esempio, `mailto:hello@example.com?subject=Stato%20ordine` precompila il destinatario e l’oggetto “Stato ordine”.
- Inserisci il **codice HTML** nel sorgente della pagina. Scegli il testo visibile del link, ad esempio “Chiedi informazioni su un ordine”. Questo testo non compare nell’email.

## Spazi, caratteri speciali e interruzioni di riga

In un URL mailto uno spazio diventa `%20`, il segno più diventa `%2B` e un ritorno a capo diventa `%0D%0A`. Inserisci il testo originale una sola volta. Ad esempio, `A & B` diventa `A%20%26%20B`. La versione HTML separa i campi con `&amp;` per consentire al browser di leggere correttamente l’URL. Per controllare un singolo valore codificato, usa il [codificatore e decodificatore di componenti URL](/it/tools/url-component-encoder-decoder/).

## Cosa succede quando si apre il link?

Un’app di posta configurata può aprire una bozza modificabile. Il mittente la controlla e decide se inviarla. Alcune app ignorano i campi Cc o Ccn, troncano le bozze lunghe o richiedono un’app di posta predefinita. Scrivi un messaggio breve e prova il link sui dispositivi di destinazione. Un normale link mailto non consente di allegare file.

Tutti i campi sono visibili nel link, anche gli indirizzi in Ccn. Evita di includere indirizzi privati o informazioni riservate nei link pubblici. Lo strumento accetta indirizzi email comuni in caratteri ASCII senza nomi visualizzati. Il [validatore email](/it/tools/email-validator/) può controllare la struttura di un indirizzo, ma non confermare l’esistenza della casella di posta.
