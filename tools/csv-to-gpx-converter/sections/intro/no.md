## Konverter koordinater fra regneark til GPX

Åpne en UTF-8-kodet CSV- eller TSV-fil, eller kopier celler fra Excel eller Google Sheets og lim dem inn her. Kontroller skilletegnet, alternativet for overskriftsrad og de valgte kolonnene. Hver ikke-tomme post blir et punkt i samme rekkefølge. Forhåndsvisningen viser opptil fem punkter. Last ned hele GPX 1.1-filen for å importere den til en kompatibel GPS-enhet eller kartapp.

Bruk for eksempel overskriften `name,lat,lon,ele` etterfulgt av `Start,48.8583,2.2945,35`. Dette oppretter et punkt kalt Start ved 48.8583° nord og 2.2945° øst, 35 meter over havet.

## Veipunkter, rute eller spor?

- **Veipunkter** er uavhengige steder, som campingplasser eller oppmålingspunkter.
- En **rute** gir en navigasjonsapp en ordnet liste over stopp. Appen bestemmer hvordan man reiser mellom dem.
- Et **spor** lagrer ett segment av påfølgende posisjoner. Bruk det for en registrert strekning. Omformeren legger ikke til veier eller mellomliggende punkter.

## Hvilket koordinatformat fungerer?

Bruk WGS 84 i desimalgrader. Sør og vest er negative. Med desimalkomma skiller du kolonnene med tabulatorer eller semikolon. Den valgfrie tidsstempelkolonnen godtar verdier som `2026-05-01T09:30:00Z`, der Z betyr UTC. Ta med en tidsforskyvning hvis du kjenner den lokale tidssonen. Tomme celler for høyde, navn og tid utelates.

Kontroller den første rapporterte feilen før eksport. En overskriftsrad teller som rad 1. Åpne den lagrede filen i [GPX-viseren](/no/tools/gpx-viewer/) for å se på den. Bruk [GPX til CSV](/no/tools/gpx-to-csv-converter/) for å hente en tabell fra et eksisterende opptak.
