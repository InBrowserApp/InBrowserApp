## Quale esposizione al rumore raggiunge il 100%?

Quattro ore a **85 dBA** contribuiscono per il **50%** alla dose giornaliera raccomandata. Un’ora a **91 dBA** aggiunge un altro **50%**. Insieme, queste cinque ore raggiungono il **100%**, equivalente a **85 dBA per otto ore** secondo la regola dei 3 dB del NIOSH.

Inserisci il livello sonoro rappresentativo ponderato A e la durata di ogni attività successiva. Per 90 minuti, inserisci 1 ora e 30 minuti. Lascia vuoto il campo del tempo non utilizzato. Aggiungi fino a 20 periodi per un totale massimo di 24 ore. Se più macchine funzionano contemporaneamente, usa il livello combinato alla posizione del lavoratore per quel periodo. Il [calcolatore di decibel](../decibel-calculator/) può combinare sorgenti indipendenti simultanee.

## Come si calcola la dose giornaliera di rumore

Il [limite di esposizione raccomandato dal NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) è 85 dBA per otto ore. Ogni aumento di 3 dB dimezza il tempo che produce la stessa dose. Per esempio, due ore a 88 dBA contribuiscono quanto quattro ore a 85 dBA.

Per un livello L in dBA, il tempo di riferimento in ore è `T = 8 × 2^((85 − L) / 3)`. Dividi ogni durata in ore per il rispettivo tempo di riferimento e somma le frazioni per ottenere D. La dose giornaliera è `100 × D` percento. La media ponderata su otto ore in dBA è `85 + 3 × log₂(D)`. Solo i risultati visualizzati vengono arrotondati.

## Quali misurazioni usare?

Usa misurazioni calibrate alla posizione dell’orecchio. Le [impostazioni del dosimetro NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) prevedono una soglia di 80 dBA. Escludi i periodi stabili sotto 80 dBA. Per rumori variabili, soprattutto intorno a questa soglia, usa un dosimetro personale. Una singola misura puntuale può non rilevare intervalli rumorosi.

Questa stima copre solo i periodi inseriti. Non può valutare il rumore impulsivo, tenere conto dell’aderenza dei protettori auricolari né certificare la conformità alle norme sul lavoro. Una dose inferiore al 100% non garantisce la protezione dalla perdita dell’udito. Altri standard possono usare una soglia o un tasso di scambio diversi.
