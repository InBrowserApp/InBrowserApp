## Jämför behörigheterna i två APK-filer

Välj den tidigare versionen under **Äldre APK** och den senare under **Nyare APK**. Verktyget läser AndroidManifest.xml i båda APK-filerna och visar paketnamn och versioner. Granska tillagda och borttagna behörigheter, ändrade deklarationer och antalet oförändrade. Använd **Byt plats på APK-filerna** för att vända jämförelsen och **Kopiera skillnader** för att spara en textsammanfattning.

## Läs ändringar i Androids behörighetsdeklarationer

Rapporten jämför behörigheter som begärs med `<uses-permission>` och dess API-specifika varianter. En behörighet som `android.permission.CAMERA` visas som tillagd när bara den nyare APK-filen begär den. En behörighet kan behålla sitt namn men ändra deklaration, exempelvis genom en ändrad `maxSdkVersion`-gräns eller `usesPermissionFlags` satt till `neverForLocation`. Den SDK-specifika deklarationen `<uses-permission-sdk-23>` gäller från Android API-nivå 23.

## Granska en Android-uppdatering med jämförelsen

Använd APK-filer från samma app för att granska en versionsuppdatering. Paketnamn och versioner hjälper dig att bekräfta valet. Rapporten visar vad APK-manifesten deklarerar. Android avgör vilka behörigheter som faktiskt beviljas utifrån enhetens version, systempolicy och användarens val. Filerna läses i webbläsaren utan att apparna installeras.
