## Så hämtar du din aktivitetshistorik från Strava

Gå till **Inställningar → Mitt konto** på Stravas webbplats. Välj **Kom igång** under ”Ladda ner ditt konto” och begär en nedladdning av arkivet. Följ länken i mejlet, packa upp arkivet och välj `activities.csv` i huvudmappen. En enskild GPX-fil eller ett kalkylblad där kolumnerna har fått nya namn fungerar inte.

Filen bearbetas i den här webbläsaren. Du behöver varken logga in eller ansluta ditt konto här. Sammanställningen utelämnar aktiviteternas namn, beskrivningar och rutter. Kontrollera siffrorna och namnen på aktivitetstyperna innan du delar en kopia.

## Jämför år och idrotter

Välj ett år för att se hur dina aktiviteter fördelar sig mellan olika idrotter eller välj en idrott för att jämföra år. Kombinera filtren för att titta på en enskild löp- eller cykelsäsong. Årtalet hämtas från det exporterade datumet utan justering för tidszon. Varje rad räknas en gång, även om två rader beskriver samma träningspass.

En löprunda på 5 km och en cykeltur på 20 km blir tillsammans 25 km, ungefär 15,53 engelska mil. Väljer du bara löpning får du 5 km. För att granska en enskild registrerad rutt kan du öppna motsvarande fil i [FIT-visaren](../fit-viewer/).

## Vilka mätvärden ingår?

Standardexporten har två distanskolumner. Verktyget använder den andra kolumnen där distansen anges i meter för att undvika det avrundade visningsvärdet. Tiden i rörelse (`hh:mm:ss`) bygger på antalet sekunder i rörelse och utesluter stopp som Strava har registrerat. Stigningen är summan av alla höjdmeter uppför utan avdrag för nedförsbackar. Summorna räknas om till valda enheter före avrundning.

Rader utan numeriskt aktivitets-ID, fyrsiffrigt årtal eller aktivitetstyp hoppas över. Saknade eller ogiltiga mätvärden utelämnas bara från respektive summa. Ett träningspass på samma plats kan alltså räknas som en aktivitet utan registrerad distans. För en enskild löprunda kan du använda [tempokalkylatorn för löpning](../running-pace-calculator/) för att beräkna tempot utifrån tid och distans.
