## Dela en STL-modell för 3D-utskrift

Öppna eller släpp en `.stl`-fil i ASCII- eller binärformat. Välj X-, Y- eller Z-axeln under **Dela**. Snittplanet är vinkelrätt mot den valda axeln. Flytta reglaget eller ange en position i modellens ursprungliga koordinater och välj **Dela modellen**. Förhandsvisningen visar delarna med avstånd mellan dem så att du kan granska de nya snittytorna. Ladda ner den positiva eller negativa sidan som STL, eller spara båda och importera dem i ditt slicerprogram.

Det är praktiskt om modellen är för hög för skrivaren, om du vill skriva ut delarna i olika orienteringar eller om du bara behöver en del av modellen. Snittet skapar nya ytor där planet skär genom den slutna volymen. Delarna behåller sina ursprungliga positioner när de exporteras. Du kan därför sätta ihop dem igen i ett program som bevarar STL-koordinaterna vid import.

## Ändra storleken på en STL-modell i procent

Ange ett procentvärde under **Skala** och jämför måtten längs X, Y och Z med originalmåtten. Använd 50 % för att halvera varje mått eller 200 % för att fördubbla måtten. Skalningen bevarar modellens proportioner och utgår från filens origo. STL lagrar koordinater utan angiven måttenhet. Använd samma längdenhet som i den ursprungliga modellen eller i ditt slicerprogram.

## Arbeta med ett slutet nät

Ett snittplan kräver en sluten volym med konsekvent orienterade ytor för att de nya snittytorna ska kunna fyllas. Om nätet har hål eller oväntat orienterade ytor kan du prova [Reparera STL-nät](/tools/stl-mesh-repair/) och kontrollera resultatet innan du delar modellen igen. Även öppna ytnät går att skala. All bearbetning sker i webbläsaren.
