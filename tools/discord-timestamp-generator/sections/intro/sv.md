## Så lägger du till en tidsstämpel i ett Discord-meddelande

Välj händelsens tidszon och ange datum och tid där. Kopiera en tagg och klistra in den direkt i meddelandet, utan grav accent. Förhandsvisningen använder enhetens tidszon. Discord visar samma tidpunkt i varje läsares tidszon och språk, så datumet kan skilja en dag.

## Vilket Discord-format för tidsstämplar ska jag använda?

Kombinera fullständigt datum och tid med en nedräkning när du annonserar en händelse. Till exempel avser `<t:1767225600:F>` och `<t:1767225600:R>` båda den 1 januari 2026 klockan 00:00 UTC. Den första visar veckodag, datum och tid. Den andra ändras när händelsen närmar sig och visar därefter förfluten tid.

[Discords tidsstämpelformat](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) skiljer på stora och små bokstäver. Använd `t` eller `T` för tid, `d` eller `D` för datum, `f` eller `F` för datum med månadsnamn och tid och `s` eller `S` för numeriskt datum med tid. Förhandsvisningen är en ungefärlig återgivning av Discords formuleringar och avrundningar.

## Varför ser tiden fel ut?

Discord använder hela Unix-sekunder. Om du klistrar in millisekunder tillkommer tre siffror. Kontrollera ett tal med [Unix-tidsstämpelomvandlaren](/sv/tools/unix-timestamp-converter/). Den dag då klockan ställs tillbaka kan samma lokala tid inträffa två gånger. Välj önskad UTC-förskjutning innan du kopierar. Använd [mötesplaneraren](/sv/tools/meeting-time-planner/) för att hitta en tid som passar flera städer.
