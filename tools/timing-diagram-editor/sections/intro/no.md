## Lag et digitalt tidsdiagram

Velg **Legg til signal** for å legge til en rad. Gi signalet et kort navn og skriv inn signalforløpet. Hvert tegn tilsvarer ett tidsintervall, og alle intervallene er like lange. Bruk én rad per signal for å sammenligne overgangene langs den samme tidsaksen.

Velg **Last inn eksempel** for å se klokke-, data- og håndtrykksignaler sammen. Endre et navn eller et signalforløp for å se endringen med én gang i forhåndsvisningen. Bruk **Angre** for å gjenopprette de forrige signalene etter at du har fjernet en rad eller lastet inn eksempelet.

## Les og rediger signaltilstandene

- `0` betyr logisk lavt nivå, og `1` betyr logisk høyt nivå.
- `x` angir en ukjent tilstand. Diagrammet viser den som et skyggelagt område.
- `z` angir høy impedans. Diagrammet viser den som en stiplet linje.
- `.` forlenger forrige tilstand med ett tidsintervall. Et punktum først i forløpet betyr at signalet begynner i en ukjent tilstand. Bruk gjerne mellomrom for å dele opp signalforløpet og gjøre det lettere å lese.

I eksempelet bruker `DATA` tegnrekken `x.0.1...z.`. Signalet er ukjent i to intervaller, holder seg lavt i to intervaller og høyt i fire intervaller, og ender med høy impedans i to intervaller. Sammenlign overgangene med `CLK`, som veksler mellom lavt og høyt nivå for hvert intervall. Endre ett tegn for å se hvordan en forskjøvet overgang påvirker tidsdiagrammet.

## Eksporter et tidsdiagram til dokumentasjon

Velg **Last ned SVG** for å lagre et vektordiagram til et dokument, et lysbilde eller et designnotat. Velg **Last ned WaveJSON** for å lagre signalnavnene og tegnrekkene for tilstandene som JSON til bruk i WaveDrom. Begge eksportene inneholder signaler med gyldige, utfylte signalforløp og bruker de samme tidsintervallene som forhåndsvisningen.
