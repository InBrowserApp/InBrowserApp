## Come trovare frasi ripetute

Incolla una bozza o le risposte di un sondaggio. Inizia con due parole per frase per trovare coppie ricorrenti come **consegna rapida**. Seleziona una parola per un elenco delle frequenze o da tre a cinque per espressioni più lunghe. Usa il filtro per trovare frasi contenenti una parola o parte di essa. Scarica le righe corrispondenti come CSV UTF-8. Il limite è di 50.000 unità di codice UTF-16; alcuni caratteri, come le emoji, contano come due.

## Come sono calcolati conteggi e percentuali?

Una sequenza di parole consecutive è detta **n-gramma**. Una coppia è un bigramma e un gruppo di tre è un trigramma. La finestra di conteggio avanza di una parola alla volta, quindi le occorrenze possono sovrapporsi.

Per esempio, **rosso blu rosso blu** contiene tre coppie. **rosso blu** compare due volte e **blu rosso** una. Le percentuali sono **66,67%** e **33,33%**. Il denominatore è il numero totale di occorrenze della lunghezza selezionata, anche dopo il filtraggio. In caso di parità si segue l’ordine della prima apparizione.

## Cosa conta come parola?

Il browser identifica le parole in base alla lingua della pagina. Anche i numeri contano. Un’interruzione di riga o un segno di punteggiatura separato termina una sequenza, quindi due risposte su righe diverse non formano mai una frase insieme. Il browser può mantenere la punteggiatura interna, come un apostrofo, all’interno di una parola.

Maiuscole e minuscole sono raggruppate salvo attivare la distinzione. Le terminazioni diverse rimangono separate. Per tempo di lettura e conteggio complessivo usa [Statistiche del testo](/it/tools/text-statistics/). Per visualizzare singole parole prova il [generatore di nuvole di parole](/it/tools/word-cloud-generator/).
