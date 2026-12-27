## Come convertire 4–20 mA in un valore di processo?

Inserisci i valori configurati a 4 mA e 20 mA su un trasmettitore lineare. Seleziona la grandezza nota e inserisci la lettura. Gli altri due valori si aggiornano subito. L’unità facoltativa etichetta la lettura e i cinque punti di calibrazione. Cambiare etichetta non converte le unità.

Per un trasmettitore di temperatura impostato a −50 °C a 4 mA e 150 °C a 20 mA, 12 mA misurati sono a metà span. La temperatura è 50 °C. Qui 4 mA rappresenta l’inizio dell’intervallo anche se la temperatura è sotto zero.

## Come trovare la corrente prevista?

Lo span di corrente è 16 mA. Con `A` e `B` come valori a 4 e 20 mA, la frazione di span è `f = (I − 4) / 16` per corrente in mA. Il valore di processo è `A + f × (B − A)`. Per risalire da una lettura `x`, usa `f = (x − A) / (B − A)` e `I = 4 + 16 × f`.

Nell’esempio, 100 °C è il 75% dello span e quindi si attendono 16 mA. Funzionano anche intervalli discendenti. Con 10 bar a 4 mA e 0 bar a 20 mA, 8 mA danno 7,5 bar.

## Verificare un trasmettitore o ingresso PLC

Copia la tabella per confrontare le letture previste a 4, 8, 12, 16 e 20 mA con il display o il PLC. Se misuri la tensione su una resistenza nota, usa prima la [legge di Ohm](/it/tools/ohms-law-calculator/). Per esempio, 3 V su 250 Ω danno 12 mA.

I valori fuori intervallo sono estrapolati. Un dispositivo può limitare l’uscita o segnalare un guasto. Controlla la documentazione prima di interpretarli. Il calcolo presume un segnale lineare. Per una pressione differenziale che richiede ancora l’estrazione della radice quadrata, la percentuale di pressione non è quella della portata. Per altri intervalli lineari usa l’[interpolazione lineare](/it/tools/linear-interpolation-calculator/).
