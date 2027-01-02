## Quale dissipatore di calore mi serve?

Usa la resistenza termica massima per individuare i dissipatori adatti a un singolo componente di potenza a carico costante. A parità di flusso termico, un valore più basso in °C/W comporta un aumento di temperatura minore. Il valore numerico in K/W è identico. Confronta i dati riferiti alla portata d’aria e all’orientamento di montaggio previsti all’interno del contenitore.

Inserisci la **potenza dissipata sotto forma di calore**. Fai attenzione a distinguerla dalla potenza erogata al carico. Ad esempio, un regolatore lineare con una caduta di 5 V a 2 A dissipa circa 10 W se si trascura la corrente assorbita dal regolatore stesso. Per un carico resistivo, puoi ricavare la potenza con il [calcolatore della legge di Ohm](../ohms-law-calculator/).

Usa la massima temperatura dell’aria prevista vicino al dissipatore. Scegli un limite di progetto inferiore alla temperatura massima assoluta di giunzione del componente. Cerca il valore di **RθJC** per la superficie dell’involucro a contatto con il dissipatore. Usa **RθCS** per il pad o la pasta termica e il contatto di montaggio. La resistenza giunzione-ambiente non può sostituire nessuno dei due valori.

## Come si calcola la resistenza termica del dissipatore?

La resistenza massima ammessa tra dissipatore e ambiente è `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Con 10 W, aria a 40 °C, limite di giunzione di 100 °C, resistenza giunzione-involucro di 1,5 °C/W e resistenza dell’interfaccia di 0,5 °C/W, il dissipatore deve avere una resistenza di **4 °C/W o meno**. Se necessario, il massimo visualizzato viene arrotondato per difetto.

Inserisci 3 °C/W per verificare le temperature con questo dissipatore. Partendo da 40 °C, aggiungi 30 °C per il dissipatore, 5 °C per l’interfaccia e 15 °C all’interno del componente. La base del dissipatore raggiunge 70 °C, l’involucro 75 °C e la giunzione 90 °C. Rimane un margine di 10 °C.

## Quando è valida la stima?

Questo modello in serie presuppone che quasi tutto il calore passi attraverso l’involucro e il dissipatore. Non considera flussi termici significativi attraverso il circuito stampato, dissipatori condivisi o impulsi brevi. Durante il funzionamento possono variare la portata d’aria, la pressione di contatto e le perdite di potenza. Verifica le temperature nelle condizioni più sfavorevoli prima di fare affidamento sulla stima.
