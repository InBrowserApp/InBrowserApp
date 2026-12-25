## Hvorfor ble Excel-datoen min til et tall?

Excel lagrer datoer som antall dager. En CSV-eksport eller en celle formatert som tall kan vise denne verdien. Lim inn en kolonne her for å konvertere hvert tall til en dato og hver dato til et serienummer. Kopier resultatene tilbake til regnearket. Tomme rader beholdes slik at kolonnen fortsatt er riktig justert, og dataene blir i nettleseren.

I **1900**-systemet betyr `40729` datoen `2011-07-05`. Desimaldelen angir klokkeslettet: `40729,5` betyr `2011-07-05 12:00:00`. Motsatt gir `2011-07-05 06:00` verdien `40729,25`. Klokkeslett avrundes til nærmeste sekund uten justering for tidssone.

## Hvilket datosystem bør jeg velge?

De fleste arbeidsbøker bruker **1900**, der `1` er `1900-01-01`. Noen eldre Mac-arbeidsbøker bruker **1904**, der `0` er `1904-01-01`. Serienumrene for samme dato skiller seg med **1 462 dager**. For eksempel er `2011-07-05` lik `39267` i 1904-systemet. Hvis datoene avviker med omtrent fire år, bør du sjekke innstillingen i arbeidsboken før du endrer dataene.

For kompatibilitet med tidlige regnearkprogrammer teller Excel en oppdiktet skuddag i 1900. Serienummer `59` er 28. februar og `61` er 1. mars. Denne konvertereren markerer dag `60` i stedet for å returnere en feil dato.

## Hvordan limer jeg datoene inn i Excel igjen?

Bruk rekkefølgen år-måned-dag for å unngå tvetydighet. Skriv inn tall uten tusenskilletegn; både punktum og komma godtas som desimaltegn. Formater målcellene som **Dato** eller **Klokkeslett** for å vise serienumre som datoer eller klokkeslett. Hvis du vil beholde de konverterte datostrengene nøyaktig som vist, formaterer du målcellene som **Tekst** før du limer inn.

For sekunder siden 1970 bruker du [Unix-tidsstempelkonvertereren](/tools/unix-timestamp-converter/). Åpne arbeidsboken i [Excel-viseren](/tools/xlsx-viewer/) for å undersøke den opprinnelige celleformateringen.
