## Hur ska en rektangulär balk stå?

En massiv rektangel som är 50 mm bred och 100 mm hög har arean 5 000 mm². Yttröghetsmomentet kring den horisontella axeln är ungefär 4 166 667 mm⁴. Läggs den på sidan är arean densamma, men värdet kring den horisontella axeln sjunker till cirka 1 041 667 mm⁴. Med samma material har den stående balken fyra gånger så stor böjstyvhet kring den axeln.

Välj ett tvärsnitt och ange dess **yttermått** i samma enhet. För ett rör anger du tjockleken på en vägg. För en I-balk använder du hela flänsbredden och totalhöjden inklusive båda flänsarna. Bilden visar den horisontella x-axeln och den vertikala y-axeln genom tyngdpunkten.

## Så beräknas Ix och Iy

Yttröghetsmomentet viktar varje liten del av arean med kvadraten på dess avstånd till axeln. Material långt från axeln bidrar mer. Det förklarar varför I-balkar har breda flänsar. Resultatet har enheten längd upphöjd till fyra. Masströghetsmoment beskriver motståndet mot vinkelacceleration och kräver uppgifter om massa.

- För bredd b och höjd h har en rektangel `Ix = b h³ / 12` och `Iy = h b³ / 12`.
- För diameter D har en massiv cirkel `Ix = Iy = π D⁴ / 64`.
- För ett rör subtraheras den centrerade öppningen från ytterformen. Dra av två gånger väggtjockleken från varje yttermått för att få öppningens mått.
- För ett symmetriskt I-tvärsnitt subtraheras de två sidoöppningarna från den omslutande rektangeln med hänsyn till deras avstånd från y-axeln.

## Vad visar böjmotståndet?

Dividera yttröghetsmomentet med avståndet till den yttersta fibern. För dessa symmetriska tvärsnitt gäller `Sx = 2 Ix / h` och `Sy = 2 Iy / b`. För en cirkel används diametern för båda måtten. Vid enkel elastisk böjning kring en huvudaxel är beloppet av den maximala böjspänningen `|M| / S`. Ett moment i N·mm dividerat med ett böjmotstånd i mm³ ger N/mm², vilket motsvarar MPa.

Använd [beräknaren för balkreaktioner](../beam-reaction-calculator/) för att hitta stödreaktionerna innan du beräknar böjmomenten. Kontrollera hörnradier och avrundningar i tillverkarens tabeller för verkliga valsade profiler. Geometrin ensam räcker inte för att fastställa en säker last.
