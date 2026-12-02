## Eksport tabeli atrybutów GeoJSON do CSV

Otwórz plik `.geojson` lub `.json` albo wklej obiekt Feature lub kolekcję FeatureCollection w formacie GeoJSON. Sprawdź podgląd tabeli i pobierz plik CSV w kodowaniu UTF-8, z jednym wierszem na obiekt. Konwerter tworzy kolumny z kluczy w `properties`. Geometria i identyfikatory z najwyższego poziomu obiektów trafiają do tabeli tylko wtedy, gdy te same dane są również zapisane w `properties`.

## Zachowanie kolumn i wartości ze wszystkich obiektów

Konwerter uwzględnia kolumnę, nawet jeśli dany atrybut występuje tylko w niektórych obiektach. Brakujące wartości i wartości null są zapisywane jako puste komórki. Tablice i obiekty są zapisywane jako tekst JSON w jednej komórce. Tekst zawierający przecinki, cudzysłowy lub znaki końca wiersza jest ujmowany w cudzysłowy, dzięki czemu plik CSV można otworzyć jako tabelę. Długie identyfikatory liczbowe zachowują wszystkie cyfry w pliku CSV.

## Otwieranie pliku CSV w arkuszu kalkulacyjnym lub GIS

Użyj pliku CSV w Excelu, LibreOffice, QGIS lub skrypcie przetwarzającym dane. Podczas importowania do arkusza kalkulacyjnego ustaw typ tekstowy dla kolumn z identyfikatorami, jeśli chcesz zachować każdą cyfrę. Podgląd pokazuje pierwsze wiersze do szybkiego sprawdzenia. Plik zawiera wszystkie wiersze i jest tworzony w przeglądarce.

Jeśli nazwa atrybutu lub wartość tekstowa wygląda jak formuła arkusza, konwerter domyślnie dodaje na jej początku apostrof w pobieranym pliku. Wyłącz opcję **Zapisuj formuły jako tekst**, aby wyeksportować oryginalny tekst.
