## Jak przekształcić oś czasu Map Google w GPX

Użyj eksportu osi czasu w telefonie. W Androidzie szukaj osi czasu w lokalizacji w Ustawieniach.

**iPhone** · Google Maps → Ustawienia → Lokalizacja i prywatność / Twoje treści

Nazwy menu różnią się zależnie od wersji. Otwórz tutaj otrzymany plik `Timeline.json` lub `location-history.json`. Konwerter czyta go lokalnie bez pobierania mapy.

Pozostaw daty puste dla całego pliku albo wybierz datę początkową lub końcową i zastosuj zakres. Obie daty są włączne i używają UTC. Sprawdź zakres czasu i pobierz ślad GPX 1.1. Możesz sprawdzić go w [przeglądarce GPX](/pl/tools/gpx-viewer/) lub [przekształcić w CSV](/pl/tools/gpx-to-csv-converter/) do arkusza.

## Jakie pozycje i czasy są uwzględnione?

Konwerter czyta próbki `timelinePath` z `semanticSegments` lub listy wpisów najwyższego poziomu. Niektóre eksporty zapisują punkt taki jak `35.68°, 139.76°` z własnym czasem. Inne używają `geo:35.68,139.76` i przesunięcia w minutach od początku segmentu.

Na przykład segment zaczynający się o `2024-03-01T00:55:00+01:00` zaczyna się o 23:55 UTC 29 lutego. Punkt dziesięć minut później przypada 1 marca o 00:05 UTC. Filtr na 1 marca obejmuje tylko późniejszy punkt.

## Dlaczego w śladzie są luki?

Każda trasa pozostaje osobna. Nieprawidłowy lub odfiltrowany punkt również rozpoczyna przerwę. Wizyty, podsumowania aktywności i starsze dane Takeout `Records.json` są pomijane. Konwerter nie zgaduje brakujących pozycji ani nie odtwarza dróg między próbkami.

Pobrany plik może ujawnić dom lub miejsce pracy. Przed udostępnieniem użyj [przycinania śladu GPX](/pl/tools/gpx-track-trimmer/), aby usunąć wrażliwe punkty końcowe.
