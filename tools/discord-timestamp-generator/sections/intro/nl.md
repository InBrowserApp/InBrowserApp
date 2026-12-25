## Een tijdstempel aan een Discord-bericht toevoegen

Kies de tijdzone van het evenement en vul daarin de datum en tijd in. Kopieer een tag en plak die direct in je bericht, zonder backticks. Het voorbeeld gebruikt de tijdzone van je apparaat. Discord toont hetzelfde moment in de tijdzone en taal van iedere lezer, waardoor de datum een dag kan verschillen.

## Welk Discord-tijdstempelformaat gebruik ik?

Combineer voor een evenementaankondiging de volledige datum en tijd met een aftelling. Zo verwijzen `<t:1767225600:F>` en `<t:1767225600:R>` allebei naar 1 januari 2026 om 00:00 UTC. De eerste toont de weekdag, datum en tijd. De tweede verandert naarmate het evenement nadert en toont daarna de verstreken tijd.

De [Discord-tijdstempelformaten](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) zijn hoofdlettergevoelig. Gebruik `t` of `T` voor tijd, `d` of `D` voor een datum, `f` of `F` voor een datum met maandnaam en tijd en `s` of `S` voor een numerieke datum met tijd. Het voorbeeld benadert de formuleringen en afrondingen van Discord.

## Waarom lijkt de tijd niet te kloppen?

Discord gebruikt hele Unix-seconden. Als je milliseconden plakt, komen er drie cijfers bij. Controleer een bestaand getal met de [Unix-tijdstempelconverter](/nl/tools/unix-timestamp-converter/). Op de dag dat de klok teruggaat, kan dezelfde lokale tijd twee keer voorkomen. Selecteer de gewenste UTC-offset voordat je kopieert. Gebruik de [vergaderplanner](/nl/tools/meeting-time-planner/) om een geschikte tijd voor meerdere steden te vinden.
