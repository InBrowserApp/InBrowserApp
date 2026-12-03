## Kontrollera en DCP-mapp före leverans eller import till biografservern

Klicka på **Välj DCP-mapp** och ange mappen som innehåller `ASSETMAP` eller `ASSETMAP.xml`. Verktyget använder AssetMap för att koppla resurs-ID:n till sökvägar, läser packlistor (PKL) och kompositionsspellistor (CPL) och visar vilka filer som saknas eller har fel storlek. XML-filerna och filstorlekarna läses på din enhet.

Öppna en komposition i listan för att se programmets titel, speltid, antal rullar och vilka ljudspråk som anges i CPL-filen. Speltiden beräknas utifrån redigeringsfrekvensen (edit rate) och den spelbara tiden för varje rulle. Om språk för ljudspåren saknas i spellistan visas ”Ej angivet”.

## Öppna en CPL-fil separat

Välj **Öppna CPL XML** om du har fått enbart kompositionsspellistan eller bara behöver se programinformationen. Öppna hela DCP-mappen för att följa hänvisningarna till resurserna och jämföra filstorlekarna. Verktyget stöder både SMPTE- och Interop-manifest.

## Varför kan resurser saknas i ett kompletterande DCP-paket?

En versionsfil (VF) kan hänvisa till bild-, ljud- eller undertextresurser i originalversionen (OV). Om leveransen är en VF behöver du ta reda på vilken OV som krävs och se till att båda finns inför importen. Om paketet ska fungera på egen hand kan du meddela avsändaren vilken sökväg eller vilket resurs-ID som saknas så att filen kan skickas på nytt.

Mappkontrollen omfattar hänvisningarna i manifesten, filernas närvaro och angivna filstorlekar. För att verifiera hashvärden, kontrollera KDM-filer och testa uppspelningskompatibilitet behövs ett fullständigt DCP-verifieringsverktyg eller ett importtest.
