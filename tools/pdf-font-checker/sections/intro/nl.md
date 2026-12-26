## Controleren of lettertypen in een PDF zijn ingesloten

Kies een PDF om de lettertypebronnen te bekijken. Controleer eerst de vermeldingen **Niet ingesloten**. Als je drukker ingesloten lettertypen nodig heeft, open dan het brondocument, kies een lettertype dat insluiten toestaat en exporteer de PDF opnieuw met insluiten ingeschakeld. Controleer het nieuwe bestand voordat je het verstuurt.

Zoek op lettertypenaam om het rapport te filteren. Bij het kopiëren worden alle resultaten meegenomen, ook buiten de zichtbare lijst. De paginanummering begint bij 1, inclusief de omslag. Verschillende lettertypebronnen kunnen dezelfde naam hebben maar een andere insluitstatus.

## Wat betekenen de lettertypegegevens?

- **Ingesloten** betekent dat de PDF een lettertypeprogrammastream bevat, of glyphdefinities bij een Type 3-lettertype. Dit garandeert niet dat elke glyph werkt. Zelfs een standaardlettertype als Helvetica kan worden vervangen als het niet is ingesloten.
- Een **subsetprefix** zoals `ABCDEF+` in `ABCDEF+MyFont` duidt erop dat bij het exporteren waarschijnlijk alleen geselecteerde glyphs zijn opgenomen. Een subset kan zijn ingesloten. De naam alleen bewijst niet welke glyphs aanwezig zijn.
- **ToUnicode** geeft een expliciete koppeling van tekencodes aan Unicode-tekst aan. Zonder deze tabel kan kopiëren via andere coderingen toch werken. Probeer [tekst te extraheren](../pdf-text-extractor/) om het resultaat te controleren.

## Waarom kan de lijst afwijken van de afgedrukte pagina?

De controle volgt paginabronnen en geneste Form XObjects. Een gedeelde bron kan vermeld staan op pagina’s waarop deze nooit wordt getekend. Weergaven van annotaties en patronen worden niet doorzocht. Gescande pagina’s en letters die naar contouren zijn omgezet, kunnen helemaal geen lettertypebronnen bevatten.

Gebruik de [PDF-afloopcontrole](../pdf-bleed-checker/) voor snijafmetingen of [valideer PDF/A](../validate-pdfa/) voor archiveringseisen. Een lettertypenlijst alleen bevestigt niet dat het bestand drukklaar of conform is.
