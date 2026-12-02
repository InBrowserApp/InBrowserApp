## Maak een digitaal timingdiagram

Kies **Signaal toevoegen** om een rij toe te voegen. Geef het signaal een korte naam en voer het verloop in. Elk teken staat voor één tijdsinterval en alle intervallen zijn even lang. Zet de signalen op aparte rijen om de overgangen op dezelfde tijdas te vergelijken.

Kies **Voorbeeld laden** om een kloksignaal, datasignaal en handshakesignaal samen te bekijken. Wijzig een naam of een signaalverloop en zie het verschil meteen in de voorvertoning. Met **Ongedaan maken** herstel je de vorige verzameling signalen nadat je een rij hebt verwijderd of het voorbeeld hebt geladen.

## Lees en bewerk de signaaltoestanden

- `0` staat voor logisch laag en `1` voor logisch hoog.
- `x` geeft een onbekende toestand aan. Die verschijnt als een ingekleurd gebied.
- `z` staat voor hoge impedantie. Die verschijnt als een streepjeslijn.
- `.` verlengt de vorige toestand met één tijdsinterval. Een punt aan het begin staat voor een onbekende toestand. Je kunt spaties gebruiken om delen van het signaalverloop van elkaar te scheiden.

In het voorbeeld gebruikt `DATA` de reeks `x.0.1...z.`. Het signaal is twee intervallen onbekend, daarna twee intervallen laag en vier intervallen hoog. Het eindigt met twee intervallen in hoge impedantie. Vergelijk de overgangen met `CLK`, dat ieder interval wisselt tussen laag en hoog. Verander één teken om te zien hoe een verschoven overgang het timingdiagram verandert.

## Exporteer een timingdiagram voor documentatie

Kies **SVG downloaden** om een vectordiagram op te slaan voor een document, dia of ontwerpnotitie. Kies **WaveJSON downloaden** om de signaalnamen en reeksen met toestanden als JSON op te slaan voor WaveDrom. Beide exports bevatten signalen met een geldig, niet-leeg verloop en gebruiken dezelfde tijdsintervallen als de voorvertoning.
