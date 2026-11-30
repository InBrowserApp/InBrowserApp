## Åpne en PLY-punktsky eller et PLY-nett

Åpne eller slipp en `.ply`-fil for å se på den i 3D. Viseren leser tekstbasert ASCII-PLY og binær PLY med begge byterekkefølger (little-endian og big-endian). Du kan åpne punktskyer fra skanninger og polygonnett eksportert fra 3D-programmer. Filen blir på enheten din. Prøv det innebygde terrengeksempelet for å utforske en punktsky med farger.

## Se på punkter, flater og farger

Dra for å rotere. Rull med musehjulet eller knip med to fingre for å zoome. For en punktsky kan du justere **Punktstørrelse** for å gjøre spredte punkter lettere å se, eller for å skille punkter som ligger tett. Punktstørrelsen gjelder visningen på skjermen. For nett kan du bytte til trådmodell eller måle avstanden mellom to punkter på overflaten.

PLY-filer kan lagre en egen RGB-farge for hvert punkt eller hjørnepunkt i nettet. Viseren bruker fargene hvis de finnes i filen. Standard PLY-geometri lagrer koordinater og kan beskrive polygonflater som forbinder hjørnepunktene. Viseren deler disse polygonene inn i trekanter for visning.

## Les av antall og mål

**Punkter** viser antallet posisjoner i en punktsky. For nett viser **Hjørnepunkter** antallet hjørnepunkter i filen, og **Trekanter** viser antallet trekanter i nettet på skjermen. Yttermålene er basert på koordinatene i filen. PLY har ingen fast lengdeenhet. Bruk enheten fra skanneren eller eksportinnstillingene for å tolke målene.

Hvis nettet er lagret som STL, kan du åpne det i [STL-viser](../stl-viewer/).
