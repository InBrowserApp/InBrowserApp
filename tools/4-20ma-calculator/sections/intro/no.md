## Hvordan konverterer jeg 4–20 mA til en prosessverdi?

Oppgi verdiene som er konfigurert ved 4 mA og 20 mA på en lineær transmitter. Velg kjent størrelse og oppgi målingen. De to andre verdiene oppdateres straks. Den valgfrie enheten merker målingen og de fem kalibreringspunktene. Å endre etiketten konverterer ikke enheter.

For en temperaturtransmitter satt til −50 °C ved 4 mA og 150 °C ved 20 mA ligger målt 12 mA midt i målespennet. Temperaturen er 50 °C. Her er 4 mA starten på området selv om temperaturen er under null.

## Hvordan finner jeg forventet strøm?

Strømspennet er 16 mA. Med `A` og `B` som verdiene ved 4 og 20 mA er andelen av spennet `f = (I − 4) / 16` for strøm i mA. Prosessverdien er `A + f × (B − A)`. For å regne tilbake fra `x` bruker du `f = (x − A) / (B − A)` og `I = 4 + 16 × f`.

I temperatureksempelet er 100 °C 75 % av spennet, så forventet strøm er 16 mA. Synkende områder fungerer også. Med 10 bar ved 4 mA og 0 bar ved 20 mA gir 8 mA 7,5 bar.

## Kontroller en transmitter eller PLS-inngang

Kopier tabellen for å sammenligne forventede verdier ved 4, 8, 12, 16 og 20 mA med displayet eller PLS-en. Måler du spenning over en kjent motstand, bruker du først [Ohms lov](/no/tools/ohms-law-calculator/). For eksempel gir 3 V over 250 Ω 12 mA.

Verdier utenfor området ekstrapoleres. En enhet kan begrense utgangen eller signalisere feil. Sjekk dokumentasjonen før du tolker slike målinger. Beregningen forutsetter et lineært signal. For et differansetrykksignal som fortsatt trenger kvadratrotuttrekk, er ikke prosent av trykkspennet det samme som prosent av gjennomstrømningen. For andre lineære signalområder bruker du [lineær interpolasjon](/no/tools/linear-interpolation-calculator/).
