## Så testar du om två variabler har ett samband

Använd en rad för varje grupp och en kolumn för varje möjligt svar. Ange antal oberoende observationer. Varje person eller objekt ska bara förekomma i en cell. Utelämna procenttal, rubriker och summor. Du kan klistra in celler direkt från ett kalkylblad.

Anta att två butiker vardera frågar 60 olika kunder om deras föredragna leveransalternativ. Kolumnerna representerar hämtning, standardleverans och expressleverans i den ordningen.

```text
30  20  10
10  20  30
```

## Så beräknar du förväntade antal och χ²

Om butik och preferens är oberoende är varje förväntat antal lika med radsumman gånger kolumnsumman delat med stickprovsstorleken. Här är det förväntade antalet i varje cell 60 × 40 ÷ 120 = **20**. Tabellen med förväntade antal följer samma ordning som din inmatning.

För varje cell delar du kvadraten på skillnaden mellan observerat och förväntat antal med det förväntade antalet. Den första cellen bidrar med (30 − 20)² ÷ 20 = 5. Summan av alla sex bidrag ger **χ² = 20**. Antalet frihetsgrader är (rader − 1) × (kolumner − 1), vilket ger **2**.

## Vad betyder p-värdet?

Under antagandet om oberoende är den ungefärliga sannolikheten för en minst lika stor teststatistika **0,0000454**. Detta tyder på ett samband, men fastställer inte en orsak. Cramérs V beskriver sambandets styrka på en skala från 0 till 1. I detta exempel är det ungefär **0,408**.

Kalkylatorn använder Pearsons test utan Yates kontinuitetskorrektion, så resultaten för en 2 × 2-tabell kan skilja sig från program som använder korrektionen. Små förväntade antal gör approximationen mindre tillförlitlig. Överväg Fishers exakta test för en 2 × 2-tabell med låga antal. För att jämföra medelvärdena i två grupper i stället för antal, använd [t-testet för två stickprov](../two-sample-t-test-calculator/).
