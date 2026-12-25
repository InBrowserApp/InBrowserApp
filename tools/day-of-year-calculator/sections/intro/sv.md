## Vilken dag på året är det?

Kalkylatorn öppnas med dagens datum i din lokala tidszon. Den 1 januari är dag **1**. Den valda dagen räknas inte med bland de återstående dagarna, så den 31 december återstår alltid **0** dagar. Beräkningen räknar datum i den gregorianska kalendern, även när klockan ställs om.

## Så läser du ett ordinaldatum

Ett ISO 8601-ordinaldatum består av ett fyrsiffrigt år och ett tresiffrigt dagnummer (DOY). I en daglig väderfil betyder `2024-060` den 29 februari 2024. Ange `2024060` för samma resultat. Välj ett kalenderdatum för att få koden till ett filnamn eller en dataexport. [NOAA:s dagnummerkalender](https://gml.noaa.gov/grad/neubrew/Calendar.jsp) visar hur dagnumren fortsätter över månadsgränser.

## Varför ändras dag 060?

År 2025 är dag 060 den 1 mars. Skottår lägger till den 29 februari och förskjuter dagnumren från mars och framåt. År som är delbara med 4 är skottår, utom sekelskiftesår som inte är delbara med 400. Därför är 2000 ett skottår och 1900 ett normalår. Bara skottår har dag 366.

Vissa system kallar detta ett julianskt datum. Ett astronomiskt julianskt datum räknar dagar löpande över flera år. Kontrollera formatet innan du läser en kod. För veckobeteckningar som `2025-W01`, använd [ISO-veckokalkylatorn](/sv/tools/iso-week-number-calculator/). Använd [datumkalkylatorn](/sv/tools/date-age-calculator/) för att räkna dagar mellan två datum.
