## Twee .env-bestanden vergelijken

Kies lokale bestanden of plak hun inhoud in beide panelen. Gebruik `.env.example` als A en het te controleren bestand als B. **Alleen in A** toont variabelen die in B ontbreken. **Alleen in B** toont extra sleutels die je mogelijk wilt documenteren. Wissel de bestanden om de vergelijking om te keren.

Als A bijvoorbeeld `PORT=3000` en `LOG_LEVEL=info` bevat en B `PORT=8080` en `DEBUG=false`, toont het rapport `LOG_LEVEL` alleen in A, `DEBUG` alleen in B en `PORT` bij verschillende waarden. Een lege toekenning zoals `TOKEN=` telt als gedefinieerde variabele.

## Wat telt als verschil?

Namen zijn hoofdlettergevoelig. Volgorde, opmerkingen en gelijkwaardige aanhalingstekens beïnvloeden het resultaat niet. De parser accepteert een optioneel `export`-voorvoegsel en waarden tussen aanhalingstekens over meerdere regels. Gebruik letters (A–Z, a–z), cijfers (0–9) en onderstrepingstekens voor namen die beginnen met een letter of onderstrepingsteken. Zet een waarde met een letterlijke `#` tussen aanhalingstekens. Bij een dubbele naam geldt de laatste toekenning. Herstel ongeldige regels in je editor en laad het bestand opnieuw.

De vergelijking gebruikt tekenreeksen, dus `001` verschilt van `1`. Verwijzingen zoals `${HOST}` blijven letterlijk. Er worden geen shellopdrachten uitgevoerd. Controleer de uitbreidings- en escaperegels van je eigen loader. De [.env-converter](/nl/tools/env-converter/) gebruikt dezelfde parser voor JSON en YAML.

## Een configuratierapport delen

De tool leest beide invoeren in je browser. Waarden zijn verborgen en ontbreken in het gekopieerde rapport. Variabelenamen kunnen interne diensten onthullen, dus controleer het rapport vóór delen. Wis de invoer na afloop. Gebruik [tekst vergelijken](/nl/tools/text-diff/) voor een regelgewijze controle van niet-gevoelige bestanden als opmerkingen en opmaak belangrijk zijn.
