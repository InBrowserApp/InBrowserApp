## Så räknar du om bildrutor till SMPTE-tidskod

Välj samma bildfrekvens och räkneläge som i redigeringssekvensen. Välj **Bildrutor till tidskod**, ange antalet bildrutor och kopiera tidskoden till ett inspelningsprotokoll, en undertextlista eller en markör på tidslinjen. Välj **Tidskod till bildrutor** för att hitta bildrutans nummer vid en viss tidskod. Klistra in tidskodens fyra fält med skiljetecken eller skriv alla åtta siffror i följd.

Räkningen börjar på bildruta 0 vid början av tidskodsdygnet och omfattar en 24-timmarscykel. Om tidslinjen börjar på `01:00:00:00` använder du **Tidskod till bildrutor** för både startpunkten och målpunkten. Dra sedan av startpunktens bildrutenummer för att få avståndet från sekvensens början. Vid 25 bilder/s ligger till exempel `01:00:10:00` 250 bildrutor efter `01:00:00:00`.

## Drop-frame och non-drop-frame vid 29,97 bilder/s

SMPTE-tidskod anger en bildrutas position i timmar, minuter, sekunder och bildrutor. Non-drop-frame (NDF) använder alla bildrutenummer och sätter ett kolon före bildrutefältet (`HH:MM:SS:FF`). Vid 29,97 bilder/s räknar tidskoden fortfarande 30 bildrutenummer per tidskodsekund. Därför hamnar den gradvis efter den faktiska uppspelningstiden.

Drop-frame (DF) håller tidskoden närmare den faktiska uppspelningstiden. Vid 29,97 bilder/s hoppas numren `;00` och `;01` över i början av varje minut utom minut 00, 10, 20, 30, 40 och 50. Vid 59,94 bilder/s hoppas `;00` till `;03` över vid samma minutgränser. Alla bildrutor finns kvar i videon. Ett semikolon före bildrutefältet (`HH:MM:SS;FF`) markerar en drop-frame-tidskod. Numreringsregeln beskrivs i [Apples guide till tidskod](https://developer.apple.com/library/archive/technotes/tn2310/_index.html).

## Räkneexempel

| Antal bildrutor | Bildfrekvens och räkneläge | SMPTE-tidskod |
| --------------: | -------------------------- | ------------- |
|           1 799 | 29,97 bilder/s DF          | `00:00:59;29` |
|           1 800 | 29,97 bilder/s DF          | `00:01:00;02` |
|           1 800 | 29,97 bilder/s NDF         | `00:01:00:00` |
|          17 982 | 29,97 bilder/s DF          | `00:10:00;00` |
|           1 500 | 25 bilder/s                | `00:01:00:00` |

Använd den bildfrekvens och det räkneläge som anges i Premiere Pro, Final Cut Pro, DaVinci Resolve eller leveransspecifikationen. Vid 23,976 bilder/s används 24 bildrutenummer per tidskodsekund. En tidsstämpel för undertext som `00:01:00.500` anger förfluten tid med millisekunder. Kontrollera vilket format undertextredigeraren använder innan du klistrar in värdet.
