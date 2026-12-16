## Come estrarre indirizzi email dal testo

Incolla la riga dei destinatari di un messaggio, appunti di una riunione o celle di un foglio di calcolo. L’elenco si aggiorna mentre digiti. Nomi, parentesi angolari e punteggiatura circostante vengono esclusi. Copia gli indirizzi o scarica un file di testo semplice con un indirizzo per riga.

Per esempio, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` contiene tre corrispondenze. Con **Rimuovi duplicati** attivo, l’elenco contiene due indirizzi nell’ordine originale.

- `Ana@example.org`
- `sam+team@events.example.com`

## Quali indirizzi sono considerati duplicati?

I nomi di dominio non distinguono maiuscole e minuscole, quindi viene mantenuta la prima forma di `Ana@example.org`. La parte prima del segno @ può invece distinguerle. L’estrattore mantiene separati `Ana@example.org`, `ana@example.org` e `Ana+work@example.org`. Non applica regole specifiche dei provider per punti o etichette con il segno più. Disattiva la rimozione dei duplicati per conservare tutte le occorrenze.

## Cosa riconosce l’estrattore?

Cerca indirizzi email ASCII comuni con un dominio contenente un punto, inclusi sottodomini ed etichette con il segno più. Parti locali tra virgolette, indirizzi non ASCII e forme mascherate come `name [at] example.com` non sono supportati. Controlla l’elenco prima di usarlo, soprattutto se la fonte contiene codice o URL.

Il testo rimane nel browser. Lo strumento non apre link né contatta server di posta. Trovare un indirizzo non dimostra che la casella esista. Usa il [validatore di email](/it/tools/email-validator/) per controllare la sintassi di un indirizzo.
