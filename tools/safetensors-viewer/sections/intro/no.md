## Undersøk en Safetensors-modellfil

Åpne eller slipp en lokal `.safetensors`-fil for å se hvilke tensorer den inneholder. Du kan undersøke et sjekkpunkt, en LoRA-adapter eller én del av en oppdelt modell. Bruk eksempelfilen hvis du vil prøve viseren først. Nettleseren leser lengdeprefikset og JSON-hodet. Dermed kan den undersøke filer på flere gigabyte uten å laste inn modellvektene eller sende dem til en server.

## Finn tensornavn, former og datatyper

Søk etter navnet på et lag eller en parameter, for eksempel `encoder` eller `weight`. Hver rad viser den angitte tensorformen, datatypen og antall byte tensoren opptar. `[768, 768]` beskriver for eksempel en matrise. `F16` betyr 16-biters flyttall, og `BF16` betyr bfloat16. Bruk opplysningene til å sammenligne lag eller sjekke at tensornavnene og dimensjonene i et sjekkpunkt er som forventet.

## Les metadata fra sjekkpunkter og LoRA-adaptere

Safetensors kan lagre egendefinerte tekstfelt i filhodet. Avhengig av eksportverktøyet kan feltene inneholde treningsinnstillinger, navnet på biblioteket som skrev filen, eller vektenes format. Kopier metadataene som JSON hvis du vil lagre dem sammen med notatene dine. Åpne hver del av modellen separat for å se dens tensorer og felter.
