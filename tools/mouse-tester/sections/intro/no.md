## Slik tester du museknapper og dobbeltklikk

Flytt musepekeren inn i testområdet. Trykk på og slipp venstre, høyre og midtre knapp. Prøv deretter sideknappene Tilbake og Fremover hvis musen har dem. Hver knapp lyser mens den holdes nede og registrerer ett trykk når den trykkes ned. Dobbeltklikk med den primære museknappen for å sjekke om nettleseren gjenkjenner to trykk som et dobbeltklikk.

## Slik tester du rullehjulet

Rull opp og ned i testområdet. Bruk et vippehjul eller en tofingerbevegelse på styreputen for å teste vannrett rulling. Den siste rullingen viser begge aksene og enheten nettleseren rapporterer. Det kan være piksler, linjer eller sider, avhengig av enheten og innstillingene.

## Slik sjekker du draing og musepekerens bevegelse

Beveg pekeren i en sirkel eller tegn en langsom linje for å se det siste pekersporet. Hold en museknapp nede, beveg pekeren og slipp knappen for å teste draing. Avstanden viser hvor langt pekeren beveget seg fra startpunktet under draingen, målt i CSS-piksler. Bruk **Nullstill** for å fjerne sporet og tilbakestille tellerne før en ny sammenligning.

## Anslå musens pollingfrekvens

Velg **Start frekvenstest** og beveg musen uten avbrudd i testområdet i omtrent tre sekunder. Resultatet viser den observerte oppdateringsfrekvensen i hertz (Hz), altså oppdateringer per sekund. Lengre pauser mellom bevegelser regnes ikke med. **Nullstill** fjerner frekvensen sammen med de andre målingene.

Testen bruker rå pekeroppdateringer når de er tilgjengelige, ellers hendelser for pekerbevegelse. Hvis nettleseren gir tilgang til enkeltmålinger i sammenslåtte hendelser, teller testen dem hver for seg. Målingen gjelder oppdateringer som når denne siden. Nettleserens sammenslåing av hendelser, hvordan operativsystemet planlegger oppgaver, og skjermens oppdateringsfrekvens kan påvirke resultatet.

## Hvorfor blir ikke en knapp registrert?

Museprogramvare, tilgjengelighetsinnstillinger, operativsystemet eller nettleseren kan endre eller reservere enkelte knapper. Et dobbeltklikk avhenger av systemets innstilling for tiden mellom klikk. Testen viser hendelser som når denne siden, så sammenlign også resultatene med en annen mus eller nettleser hvis en kontroll oppfører seg uventet. Du kan teste andre inndata med [tastaturtesteren](../keyboard-tester/) og [spillkontrolltesteren](../gamepad-tester/).
