## Narysuj drzewo zależności składniowych zdania

Zacznij od przykładu lub wpisz zdanie ze spacjami między tokenami, także wokół znaków interpunkcyjnych. Wybierz **Użyj tokenów**, aby rozpocząć nową anotację. Każdy wiersz reprezentuje jeden token. Strzałka prowadzi od nadrzędnika do podrzędnika, a jej etykieta określa relację między nimi. Drzewo aktualizuje się podczas edycji wierszy.

## Wybierz nadrzędnik i relację zależnościową

W przykładzie `She reads books .` korzeniem jest `reads`. Wybierz `reads` jako nadrzędnik tokenu `She` i wpisz `nsubj`, aby oznaczyć podmiot. Wybierz `reads` również jako nadrzędnik tokenu `books` i wpisz `obj`, aby oznaczyć dopełnienie bliższe. Dla znaków interpunkcyjnych użyj `punct`. Kompletne drzewo podstawowe ma jeden korzeń. Od każdego innego tokenu można do niego dotrzeć, podążając za kolejnymi nadrzędnikami.

## Użyj drzewa zależności w formacie CoNLL-U lub SVG

Wybierz **Importuj CoNLL-U**, aby wkleić jedno zdanie z anotacją. Edytor aktualizuje kolumny `HEAD` i `DEPREL` w wierszach odpowiadających wyrazom, a w pobranym pliku zachowuje pozostałe pola i komentarze. Wybierz **Pobierz CoNLL-U**, aby ponownie wykorzystać gotową anotację, lub **Pobierz SVG**, aby dodać diagram do karty pracy, prezentacji lub dokumentu. [Przewodnik po formacie Universal Dependencies](https://universaldependencies.org/format.html) opisuje znaczenie wszystkich dziesięciu kolumn.
