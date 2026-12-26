## Jak usunąć znaki diakrytyczne z liter łacińskich

Wklej listę lub akapit i skopiuj wynik. Na przykład `Crème brûlée, São Paulo, Hà Nội` zmienia się w `Creme brulee, Sao Paulo, Ha Noi`. Wielkość liter, interpunkcja i podziały wierszy pozostają bez zmian. Konwersja odbywa się w przeglądarce.

Może to pomóc w dopasowaniu nazw między arkuszami lub przygotowaniu haseł do wyszukiwarki ignorującej znaki diakrytyczne. Zachowaj oryginalną pisownię do wyświetlania. Różne słowa, takie jak hiszpańskie `año` i `ano`, mogą stać się identyczne, dlatego sprawdź dopasowania przed scaleniem rekordów.

## Dlaczego niektóre litery pozostają bez zmian?

Litery takie jak `ø` i `ł` nie rozkładają się w Unicode na literę podstawową i znak diakrytyczny. Włącz dodatkowe zamiany, aby zmienić `Łódź` na `Lodz`, a `Straße` na `Strasse`. Ta opcja stosuje poniższe przybliżone zamienniki, w tym odpowiednie wielkie litery.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Te zamiany nie gwarantują wyniku w ASCII. Inne systemy pisma i emoji pozostają bez zmian. Aby utworzyć fragment adresu URL z małych liter i separatorów, użyj [generatora slugów](../slug-generator/).

## Dlaczego dwa identyczne znaki diakrytyczne mogą być zapisane inaczej

Litera `é` może być jednym znakiem albo literą `e`, po której następuje łączący znak akcentu ostrego. Narzędzie używa kanonicznej dekompozycji Unicode, aby oddzielić znaki diakrytyczne od liter łacińskich i usunąć je w obu postaciach zapisu. Aby porównać punkty kodowe bez utraty znaków diakrytycznych, wypróbuj [normalizator Unicode](../unicode-normalizer/).
