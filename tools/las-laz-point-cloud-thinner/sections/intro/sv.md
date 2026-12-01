## Öppna ett punktmoln i LAS- eller LAZ-format

Öppna en `.las`- eller `.laz`-fil från en LiDAR-mätning, en drönarflygning eller en 3D-skanning. LAZ är den komprimerade formen av LAS. Du ser det ursprungliga antalet punkter innan du börjar glesa ut punktmolnet. Prova båda metoderna på samma punktmoln med terrängexemplet.

## Välj hur antalet punkter ska minskas

**Behåll var N:e punkt** väljer punkter i den ordning som de lagras i filen. Med värdet 4 behålls den första punkten och därefter var fjärde punkt. Använd metoden för att minska antalet punkter på ett förutsägbart sätt inför analys eller visualisering.

**Behåll en punkt per voxel** delar in rymden i ett tredimensionellt rutnät. I varje kub med punkter behålls den punkt som ligger först i filen. Större voxlar tar bort fler punkter från områden med hög punkttäthet. Ange storleken i filens koordinatenheter. Om koordinaterna anges i meter innebär voxelstorlek 1 en kub med en meters sida.

## Exportera det utglesade punktmolnet som LAS

Jämför antalet behållna och borttagna punkter och ladda ned resultatet som en okomprimerad `.las`-fil. Exporten behåller de valda punkternas ursprungliga koordinater, klassificering, intensitet, tillgängliga färgvärden och övriga attribut. Källans koordinatreferenssystem behålls om det finns. Punktantalet och den geografiska utbredningen räknas om. LAS-filen kan bli större än en komprimerad LAZ-källfil.

## LAS- och LAZ-filer som stöds

Verktyget stöder LAS 1.0 till 1.4 med punktformat 0–3 och 6–8. För filer med vågformsdata krävs ett arbetsflöde som stöder de punktformaten. Om filen använder kompatibilitetsläget i LASzip exporterar du den först i dess ursprungliga LAS-punktformat. Utglesningen körs på din enhet. Stora punktmoln tar längre tid. Du kan när som helst avbryta och ändra inställningarna för punkturval.
