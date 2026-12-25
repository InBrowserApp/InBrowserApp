## Znajdź formuły w skoroszycie Excel

Wybierz plik XLSX lub XLSM, aby wyświetlić formuły komórek, także w ukrytych arkuszach. Ogranicz listę do jednego arkusza lub wyszukaj tekst, np. `SUM(`, `#REF!` albo adres komórki. Wyszukiwanie dopasowuje fragmenty formuły lub adresu i nie śledzi zależności.

Jeśli budżet pokazuje `1500` w `B4`, możesz sprawdzić, czy komórka zawiera `=SUM(B2:B3)`. Ręcznie wpisana suma nie pojawi się na liście. Użyj [przeglądarki arkuszy](../xlsx-viewer/), aby sprawdzić sąsiednie komórki, lub [porównania skoroszytów Excel](../compare-excel-workbooks/), aby zobaczyć zmiany między wersjami.

## Kopiowanie formuły lub eksport wyników

Skopiuj pojedynczą formułę z początkowym `=`. Wklejenie do arkusza może ją uruchomić, więc najpierw ją sprawdź. CSV zawiera wszystkie wyniki, także poniżej widocznej listy. Przed tekstem formuły dodawany jest apostrof, aby można go było sprawdzić jako tekst.

## Jak czytać zapisane wyniki

Skoroszyt pozostaje w przeglądarce. Narzędzie nie uruchamia makr ani nie przelicza formuł. Zapisane wyniki mogą być brakujące lub nieaktualne. Aby je odświeżyć, przelicz i zapisz skoroszyt w Excelu.

Formuły używają nazw funkcji i separatorów z pliku, które mogą różnić się od ustawień Excela. Formuły współdzielone są odtwarzane, więc sprawdź tekst w cudzysłowie, np. `"Q1"`, przypominający adres komórki. Formuły tablicowe mogą pojawić się tylko w komórce początkowej. Lista nie obejmuje nazw zdefiniowanych ani reguł formatowania warunkowego.
