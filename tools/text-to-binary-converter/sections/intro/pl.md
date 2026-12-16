## Konwertuj tekst na kod binarny i z powrotem

Pisz w dowolnym polu. Tekst staje się ciągiem bajtów UTF-8 zapisanych jako zera i jedynki. Wklej ciąg binarny, aby zdekodować go w drugą stronę. Użyj **Usuń spacje** dla ciągłego zapisu lub **Grupuj bajty** dla bloków po osiem bitów. Konwersja odbywa się w przeglądarce.

Na przykład `Hi` zmienia się w `01001000 01101001`. Pierwszy bajt to dziesiętnie 72, kod ASCII dla `H`. Drugi to 105, kod dla `i`. Zachowaj zera początkowe, aby każdy bajt miał osiem bitów.

## Ile bitów ma znak?

Każdy znak ASCII zajmuje jeden bajt w UTF-8. Inne znaki Unicode mogą wymagać więcej. Na przykład `é` staje się `11000011 10101001`, a `😀` zajmuje cztery bajty, czyli 32 bity. Widoczny symbol może też zawierać kilka punktów kodowych Unicode.

Spacja w tekście jest daną i staje się `00100000`. Spacje, tabulatory i znaki nowego wiersza w polu binarnym są separatorami i są pomijane podczas dekodowania. Podczas edycji tekstu znaki końca wiersza CRLF i CR są normalizowane do LF.

## Dlaczego nie można zdekodować ciągu binarnego?

Sprawdź, czy liczba bitów jest wielokrotnością ośmiu i czy bajty tworzą poprawny UTF-8. Na przykład `11111111` to pełny bajt, ale nie może wystąpić w tekście UTF-8. Konwerter przetwarza maksymalnie 65 536 bajtów naraz.

Aby zamienić liczbę taką jak `72` na system dwójkowy, użyj [konwertera systemów liczbowych](/pl/tools/number-base-converter/). Tutaj tekst `72` to dwa znaki, więc daje `00110111 00110010`. Aby uzyskać bardziej zwarty tekstowy zapis bajtów, wypróbuj [Base64](/pl/tools/base64-encoder-decoder/).
