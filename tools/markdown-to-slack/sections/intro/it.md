## Formattare una notifica di un’app Slack

Incolla il Markdown di una nota di rilascio, un’issue o un rapporto. Copia il testo mrkdwn per un campo dell’API Slack che lo accetta, oppure scegli **Sezione JSON** per una singola sezione Block Kit. Aggiungi l’oggetto all’array `blocks` del payload. Il convertitore funziona in locale. Non pubblica messaggi né apre link.

Slack usa formati diversi a seconda del contesto. Il compositore di messaggi può mostrare letteralmente la sintassi dell’API. Se la tua app usa già un [blocco Markdown](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), può accettare direttamente Markdown standard.

## Cosa cambia in mrkdwn?

- `**Ready**` diventa `*Ready*`. I titoli diventano righe in grassetto, il corsivo usa trattini bassi e il barrato usa una tilde su ciascun lato.
- `[Docs](https://example.org/guide)` diventa `<https://example.org/guide|Docs>`. I link HTTP, HTTPS e mailto usano la sintassi di Slack. I link relativi richiedono un URL assoluto per essere cliccabili.
- Gli elenchi usano punti, numeri o simboli di attività. Le tabelle diventano testo semplice in un blocco di codice. Le immagini usano il testo alternativo e il link. L’HTML non elaborato viene mostrato come testo.

Il convertitore esegue l’escape dei caratteri letterali `&`, `<` e `>` affinché un testo come `<@U123>` non diventi una menzione manuale. Slack non ha un equivalente esatto per ogni funzione Markdown. Controlla le enfasi annidate, i caratteri di formattazione letterali e il codice contenente backtick prima dell’invio.

## Quanto può essere lunga una sezione?

Un [blocco section](https://docs.slack.dev/reference/block-kit/blocks/section-block/) accetta fino a 3.000 caratteri di testo. Il contatore misura il mrkdwn convertito, incluse le sequenze di escape, prima della codifica JSON. L’opzione JSON imposta `verbatim` su `true` per limitare l’analisi automatica. Consulta la [formattazione del testo Slack](https://docs.slack.dev/messaging/formatting-message-text/) per i dettagli.

Per un messaggio più lungo, dividi il Markdown tra i paragrafi. Usa il [convertitore da Markdown a testo](/it/tools/markdown-to-text-converter/) per ottenere testo semplice oppure esamina la sorgente nell’[anteprima Markdown](/it/tools/markdown-previewer/).
