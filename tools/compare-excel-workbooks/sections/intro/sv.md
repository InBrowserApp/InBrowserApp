## Jämför två Excel-arbetsböcker

Välj den äldre filen under **Ursprunglig arbetsbok** och den nyare versionen under **Uppdaterad arbetsbok**. Jämförelsen startar automatiskt. Den kontrollerar kalkylblad med samma namn, även dolda blad, och jämför celler med samma adress. Du kan använda XLSX- och XLSM-filer utan att ladda upp dem.

Filtrera rapporten efter kalkylblad eller ändringstyp. Välj **Ladda ned fullständig CSV-rapport** för att exportera alla skillnader, även de som inte visas med aktuella filter. CSV-filen skiljer formler från sparade värden och lägger en apostrof framför formeltext så att kalkylprogram läser den som text.

## Hitta en formeländring även när summan är densamma

Prova budgetexemplet. I `Budget!B4` är den ursprungliga formeln `=SUM(B2:B3)` och den uppdaterade `=B2+B3`. Båda ger `1500`, men formeln har ändrats. Om en formel är oförändrad men dess sparade resultat ändras, visar rapporten en värdeändring. En cell med båda ändringarna räknas en gång, som en formeländring.

Excel-filer kan innehålla ett sparat resultat från den senaste beräkningen. Verktyget läser resultatet utan att beräkna om formler. Om ett resultat saknas eller är inaktuellt, beräkna om och spara arbetsböckerna i Excel innan du jämför igen. När Excel lagrar en formel en gång för ett cellområde kan text som `"Q1"` i formeln misstas för en cellreferens. Kontrollera oväntade ändringar i sådana delade formler i Excel.

## Vad händer när rader eller kalkylblad flyttas?

Kalkylbladens ordning spelar ingen roll. Ett namnändrat kalkylblad visas som ett borttaget och ett tillagt blad. Varje blad listas en gång. Verktyget jämför bara celler på blad som finns i båda filerna. Om du infogar en rad kan många adresser ändras. För tabeller som sorterats olika i filerna, använd [Jämför Excel- och CSV-filer](../compare-excel-csv/) för att i stället matcha poster efter ID.

## Vad omfattar jämförelsen?

Rapporten jämför lagrade värden och deras typer, inklusive tal och text, samt formeluttryck. Citattecken skiljer text från tal i förhandsvisningen. Datum visas som sina underliggande Excel-serienummer. Formatering, diagram, kommentarer, makron, bladens synlighet och layoutändringar ingår inte. Lösenordsskyddade filer måste först låsas upp. Öppna någon av versionerna i [XLSX-visaren](../xlsx-viewer/) för att granska layouten.
