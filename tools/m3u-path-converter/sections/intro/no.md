## Rett opp spillelistestier etter flytting av biblioteket

En M3U-spilleliste inneholder filplasseringer. Når spillelisten og mediefilene kopieres til en annen enhet, kan den peke på en stasjon eller mappe som ikke lenger finnes. Åpne spillelisten her, velg skilletegnet den nye spilleren bruker, og kontroller de endrede stiene før du lagrer `.m3u8`-filen i UTF-8. Behold originalen til du har testet den nye kopien.

En Windows-spilleliste inneholder for eksempel `D:\Audio\Field\Rain.flac`. Sett opprinnelig mappe til `D:\Audio`, ny mappe til `/mnt/audio` og skilletegn til `/`. Den nye oppføringen blir `/mnt/audio/Field/Rain.flac`. En oppføring under `D:\AudioBooks` forblir uendret fordi mappenavnet må samsvare fullstendig.

## Gjør en M3U-spilleliste flyttbar

For å lagre spillelisten i bibliotekets øverste mappe skriver du bare inn den opprinnelige mappen. Eksempelet blir `./Field/Rain.flac` med skråstreker. Lagre spillelisten ved siden av mappen `Field`. Nå kan du flytte hele mappetreet sammen hvis spilleren løser relative stier fra spillelistens plassering.

Når begge mappefeltene er tomme, endrer konvertereren skilletegn i alle lokale stier. Å bytte skråstreker alene kobler ikke en Windows-stasjonsbokstav til et monteringspunkt i Linux. Mappesammenligningen skiller mellom store og små bokstaver og regner begge typer skråstrek som skilletegn. Den løser ikke `..` og sjekker ikke om filene finnes.

## Hva beholdes i filen?

Konvertereren beholder kommentarer, `#EXTINF`-sporinformasjon, tomme linjer, duplikater og rekkefølgen på oppføringene. URL-er, inkludert `file://`-adresser, forblir uendret. HLS-strømmemanifester er utelatt. Ingen spor kopieres, spilles av eller hentes.

Hvis en eldre M3U-fil bruker et gammelt tegnsett, lagrer du den først som UTF-8 med [tegnkodingskonvertereren](/no/tools/text-encoding-converter/). Kontroller den nye strukturen ved å sammenligne resultatet med relative stier fra [fillistegeneratoren](/no/tools/file-list-generator/).
