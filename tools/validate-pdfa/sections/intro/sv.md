## Så validerar du en PDF/A-fil

Välj eller släpp en PDF för att påbörja kontrollen. **Automatiskt** använder den PDF/A-profil som anges i filen, eller **PDF/A-2b** om ingen profil hittas. Om arkivet, ärendesystemet eller portalen kräver en viss profil väljer du den under **Valideringsprofil**. Verktyget kontrollerar originaldokumentet lokalt med veraPDF.

## Vad kontrollerar en PDF/A-validering?

PDF/A är en familj av standarder enligt ISO 19005 för långtidsbevarande av PDF-dokument. Reglerna beror på profilen och omfattar till exempel inbäddade teckensnitt, färghantering, metadata, kryptering och vilka bilagor som är tillåtna. Resultatet visar vilken profil filen deklarerar och vilken profil den validerades mot. En PDF/A-märkning i filen är ett påstående om dess profil. Valideringen kontrollerar det påståendet mot reglerna.

## Läs resultatet och ladda ner en rapport

Ett godkänt resultat innebär att filen klarade de regler som veraPDF kunde kontrollera för den valda profilen. Börja med att läsa de angivna avsnitten i ISO-standarden om något underkändes. Fäll ut en regel för att se exempel på underkända kontroller och var problemen finns. En regel kan fallera på flera ställen, exempelvis på olika sidor eller för olika teckensnitt. Öppna meddelandena från PDF-tolkaren för att se vilka problem som uppstod när filen lästes. Ladda ner JSON-rapporten för att bevara profilen, antalen och tillgänglig diagnostik tillsammans med dina övriga uppgifter.

## Vilka PDF/A-profiler kan jag validera?

Du kan kontrollera **PDF/A-1a och 1b**, **PDF/A-2a, 2b och 2u**, **PDF/A-3a, 3b och 3u** samt **PDF/A-4, 4e och 4f**. Använd exakt den profil som mottagaren godtar. Om du skapar en ny arkivkopia med PDF/A-konverteraren kan du validera kopian innan du skickar in den.
