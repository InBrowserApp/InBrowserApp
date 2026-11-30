## Öppna ett punktmoln eller nät i PLY-format

Öppna eller släpp en `.ply`-fil för att granska den i 3D. Visaren läser textbaserad ASCII-PLY och binär PLY med båda byteordningarna (little-endian och big-endian). Du kan öppna punktmoln från skanningar och polygonnät från 3D-program. Filen stannar på din enhet. Prova det inbyggda terrängexemplet för att utforska ett punktmoln med färger.

## Granska punkter, ytor och färger

Dra för att rotera. Rulla med mushjulet eller nyp med två fingrar för att zooma. I ett punktmoln kan du justera **Punktstorlek** för att göra glest placerade punkter lättare att se eller skilja åt punkter som ligger tätt. Punktstorleken gäller bara förhandsvisningen på skärmen. För nät kan du växla till trådram eller mäta avståndet mellan två punkter på ytan.

PLY-filer kan lagra en egen RGB-färg för varje punkt eller hörnpunkt i nätet. Visaren använder färgerna när de finns i filen. Geometri i PLY lagrar koordinater och kan beskriva polygonytor som förbinder hörnpunkterna. Visaren delar upp polygonerna i trianglar för visning.

## Läs av antal och mått

**Punkter** visar antalet positioner i ett punktmoln. För nät visar **Hörnpunkter** antalet hörnpunkter i filen och **Trianglar** antalet trianglar i nätet som visas. Yttermåtten baseras på koordinaterna i filen. PLY har ingen fast längdenhet. Använd måttenheten från skannern eller exportinställningarna för att tolka måtten.

Om nätet är sparat som STL kan du öppna det i [STL-visare](../stl-viewer/).
