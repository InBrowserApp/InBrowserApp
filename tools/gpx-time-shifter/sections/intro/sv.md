## Förskjut tiderna i ett GPX-spår

Öppna en `.gpx`-fil och välj **Förskjut tiderna**. Ange ett positivt värde för att flytta tiderna till en senare tidpunkt eller ett negativt värde för att flytta dem till en tidigare. Välj sekunder, minuter, timmar eller dagar som enhet. Det är användbart om enhetens klocka har varit felinställd eller om du behöver korrigera en känd tidszonsförskjutning.

## Ange den första tidsstämpeln i spåret

Välj **Ange första tidsstämpeln** när du vet när aktiviteten faktiskt började. Ange nytt datum och klockslag i UTC för den första spårpunkten med tidsstämpel i filens ordning. Samma korrigering gäller för alla spårpunkter med tidsstämpel, så tidsintervallen mellan punkter och segment bevaras.

## Se ursprungliga och korrigerade tider

Förhandsvisningen visar den första och sista punkten med tidsstämpel i UTC. Tidsstämplar med UTC-förskjutning tolkas med den angivna förskjutningen. Tidsstämplar utan angiven tidszon tolkas som UTC. Den nedladdade GPX-filen sparar de korrigerade tiderna i UTC och behåller delar av en sekund.

## Ladda ned den korrigerade GPX-filen

Den nedladdade filen behåller koordinater, höjdvärden, spårstruktur och tilläggsfält. Verktyget uppdaterar tidsstämplarna för registrerade spårpunkter. Prova båda korrigeringsmetoderna med exemplet innan du öppnar din egen fil. Bearbetningen sker lokalt i webbläsaren.
