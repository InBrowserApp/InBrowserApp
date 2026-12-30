## Jak wyeksportować tablicę Trello do CSV

Otwórz menu tablicy w Trello, wybierz **Drukuj, eksportuj i udostępnij**, a następnie eksport JSON. Zapisz plik i otwórz go tutaj. Sprawdź podgląd i pobierz CSV. Jeśli masz ZIP obszaru roboczego, najpierw wypakuj JSON jednej tablicy.

[Przewodnik eksportu Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) wyjaśnia, że członkowie tablicy mogą eksportować JSON. Wbudowany eksport CSV wymaga obszaru roboczego Premium. Konwerter czyta plik lokalnie bez łączenia z kontem.

## Co zawiera każdy wiersz

Każdy wiersz to jedna karta w kolejności pliku. Na przykład karta z listy Review przypisana Anie i Samowi pozostaje jednym wierszem. Nazwy członków są w jednej komórce, oddzielone średnikami. Listy i członkowie są dopasowywani po ID. Niedopasowany ID pozostaje widoczny. Etykiety bez nazwy używają koloru, jeśli jest dostępny.

CSV używa angielskich nagłówków. Zawiera opisy, ID kart, linki, daty rozpoczęcia i terminy, status wykonania terminu oraz ostatnią aktywność. Daty zachowują pierwotną strefę czasową. Zarchiwizowane karty są uwzględnione. Filtruj `Card archived` i `List archived` osobno, aby wykluczyć zarchiwizowane karty i karty na zarchiwizowanych listach.

## Przed udostępnieniem arkusza

Karty bez użytecznej nazwy są pomijane. Komentarze, załączniki, pola niestandardowe i elementy list kontrolnych są wykluczone. CSV służy do raportowania i nie odtworzy tablicy. Tekst, który może zostać odczytany jako formuła arkusza, otrzymuje apostrof na początku.

Sprawdź prywatne opisy i nazwy członków w [edytorze CSV](../csv-editor/) lub [usuń poufne kolumny](../csv-column-redactor/) przed udostępnieniem. Aby utworzyć skoroszyt Excel, [przekonwertuj CSV do XLSX](../csv-to-xlsx-converter/).
