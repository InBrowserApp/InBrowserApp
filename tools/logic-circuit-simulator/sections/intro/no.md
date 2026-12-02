## Bygg og test en digital logisk krets

I denne simulatoren kan du bygge en kombinatorisk krets av inngangsbrytere, logiske porter og utgangsindikatorer. Simulatoren kjører i nettleseren og viser resultatet hver gang du endrer en inngang eller en kobling.

1. Åpne et eksempel eller velg **Tom krets**. Bruk komponentvelgeren for å legge til en inngangsbryter, en utgangsindikator eller en logisk port.
2. Velg en utgang på høyre side av en komponent, og deretter en inngang på venstre side av en annen komponent. En utgang kan kobles til flere innganger. Hvis du kobler en ny kilde til en inngang som allerede er i bruk, erstattes den gamle ledningen.
3. Still inngangsbryterne på `0` eller `1`. Verdiene på arbeidsflaten oppdateres med én gang. Velg den tilkoblede inngangen og deretter **Koble fra** for å fjerne en ledning. Bruk **Angre** for å gjenopprette en tidligere plassering eller kobling.

## Prøv en halvadder og en fulladder

En halvadder legger sammen to biter, `A` og `B`. En XOR-port gir sumbiten `S`, og en AND-port gir mente ut `C`. Standardeksempelet starter med `A = 0` og `B = 1`, slik at `S = 1` og `C = 0`. Sett begge inngangene til `1` for å få det binære resultatet `10`. Sumbiten blir `0`, og mente blir `1`.

En fulladder tar også med mente inn `Cin` som en tredje inngang. Velg **Fulladder** for å se hvordan to XOR-porter, to AND-porter og én OR-port kombinerer de tre inngangene til `S` og `Cout`. Sett alle tre inngangene til `1` for å få `1` både som sumbit og som mente ut.

## Hva betyr portene og signalene?

- **AND** gir `1` når begge inngangene er høye. **OR** gir `1` når minst én inngang er høy.
- **XOR** gir `1` når de to inngangene har ulike verdier. **XNOR** gir `1` når verdiene er like.
- **NOT** inverterer verdien på den ene inngangen. **NAND** inverterer AND, og **NOR** inverterer OR.

En strek (`–`) betyr at signalet er ukjent. Se etter en åpen inngang tidligere i kretsen. Noen porter kan likevel bestemme utgangsverdien ut fra én inngang, for eksempel AND med en inngang på `0`. Simulatoren beregner kombinatorisk logikk og sender signalendringene videre med én gang. Tilbakekoblinger blokkeres fordi resultatet kan avhenge av en tidligere tilstand.
