## Komprimer en GLB-modell i nettleseren

Åpne eller slipp en selvstendig `.glb`-fil med alle ressursene inkludert. Velg hva som skal komprimeres, og klikk på **Komprimer GLB**. Sammenlign filstørrelsene før og etter komprimering, og last ned den minste versjonen. Behold originalen hvis innstillingene ikke gir en mindre fil. Modellen blir på enheten din.

**Komprimer geometri** bruker Meshopt på hjørnepunkt- og indeksdata som støttes. Komprimeringen endrer hvordan dataene lagres og bevarer de opprinnelige verdiene, antallet trekanter, materialene og animasjonsdataene. Hvis geometrien allerede er komprimert, er det ofte lite å spare.

## Reduser størrelsen på innebygde teksturer

**Konverter fargeteksturer til WebP** kan redusere størrelsen på innebygde fargeteksturer i PNG- og JPEG-format. Senk **Teksturkvalitet** for å få en mindre fil, eller angi **Maksimal teksturstørrelse** for å redusere den lengste siden med samme proporsjoner. Store teksturer står ofte for mye av filstørrelsen til en detaljert modell.

Omkoding til WebP kan gi tap av bildedetaljer. Normalkart, andre datateksturer og fargeteksturer med alfamaske beholdes i de opprinnelige formatene. Sjekk resultatet med den avstanden og belysningen du planlegger å bruke.

## Sjekk om viseren støtter filen

Resultatet viser hvilke komprimeringsutvidelser som ble lagt til. For glTF 2.0 må viseren støtte utvidelsene filen bruker, for eksempel `EXT_meshopt_compression` eller `EXT_texture_webp`. Åpne filen i [GLB- og glTF-viser](/tools/gltf-viewer/) for å sjekke modellen og materialene før du deler den.
