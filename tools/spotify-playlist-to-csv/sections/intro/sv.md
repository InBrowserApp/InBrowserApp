## Så exporterar du Spotify-spellistor till CSV

Logga in på Spotify och begär **Kontodata** under **Ladda ned dina data** i integritetsinställningarna. Öppna ZIP-filen här när den är klar att ladda ned. Om du redan har packat upp den väljer du alla spellistefiler från samma nedladdning samtidigt, till exempel `Playlist1.json` och `Playlist2.json`. Varken en länk till en offentlig spellista eller en fil med strömningshistorik innehåller de exportdata som behövs.

Välj alla spellistor eller en enda lista och ladda ned CSV-filen. Den innehåller metadata från exporttillfället men inget ljud. Inget ändras i Spotify. Filerna bearbetas lokalt. Kontrollera spellistornas namn och titlarna innan du delar kalkylarket.

## Så bevaras ordningen i spellistorna

Varje post får en egen rad även om samma låt förekommer flera gånger. Om låten ligger på första och fjärde plats behålls båda positionerna i CSV-filen. För att återställa den ursprungliga ordningen efter en sortering sorterar du numeriskt efter `playlist_number` och sedan `position`. Spellistans nummer skiljer listor med samma namn åt i den här konverteringen.

Filen innehåller titlar, artister eller poddnamn, album, datum då posterna lades till och URI för varje post i Spotify när uppgifterna finns. Äldre exporter och lokala låtar kan ha färre uppgifter. Fält utan uppgifter lämnas tomma. En okänd post behåller sin position och får typen `unknown`. Tomma spellistor ger inga rader. Använd [Lyssningshistorik från Spotify till CSV](/sv/tools/spotify-history-to-csv/) för att se vad du faktiskt har spelat upp.

## Öppna filen i Excel eller Google Kalkylark

Om kolumnerna inte separeras automatiskt importerar du filen som UTF-8 med kommatecken som avgränsare. En apostrof skyddar text som kalkylarket annars skulle kunna köra som en formel. Gruppera efter `spotify_uri` och uteslut tomma värden för att räkna hur ofta en låt förekommer i alla spellistor tillsammans. Använd [CSV till XLSX](/sv/tools/csv-to-xlsx-converter/) för att spara en arbetsbok.
