## Jak zastosować filtry CSS do obrazu

Dostosuj suwaki na przykładzie lub wybierz nieruchomy obraz PNG, JPEG albo WebP z urządzenia. Obraz pozostaje w przeglądarce. Przełącz na oryginał, aby porównać efekt, a następnie skopiuj deklarację do reguły CSS obrazu. Plik źródłowy pozostaje bez zmian.

Aby uzyskać żywszą miniaturę produktu, wypróbuj `filter: contrast(110%) saturate(125%);`. Aby pokazać obraz monochromatyczny do czasu najechania kursorem, zastosuj `filter: grayscale(100%);` do obrazu i `filter: none;` przy najechaniu. Na ekranach dotykowych ważne informacje powinny być widoczne bez najechania.

## Dlaczego kolejność filtrów ma znaczenie

Przeglądarka stosuje funkcje od lewej do prawej. Na przykład `grayscale(100%) sepia(100%)` daje ciepły brązowy odcień. Odwrotna kolejność kończy się obrazem w skali szarości. Generator używa kolejności kontrolek i pomija ustawienia neutralne. Reset przywraca `filter: none;`.

Jasność, kontrast i nasycenie pozostają bez zmian przy 100%. Wyższe wartości zwiększają efekt. Obrót barwy przesuwa kolory o kąt, a rozmycie używa pikseli CSS. Rozmyte krawędzie mogą wykraczać poza obraz. Podgląd przycina je na ramce.

## Na co wpływa filtr CSS?

Filtr kontenera wpływa także na jego tekst i elementy potomne. Wybierz sam obraz, aby podpisy pozostały ostre. Aby rozmyć obszar za półprzezroczystym panelem, zastosuj do niego `backdrop-filter`. Efekty CSS są odwracalne, więc nigdy nie używaj rozmycia do ukrywania prywatnych informacji.

Aby zapisać zmienione piksele jako PNG, użyj [regulacji jasności i kontrastu obrazu](/pl/tools/image-brightness-contrast/). Aby zmienić widoczny obrys, wypróbuj [generator CSS clip-path](/pl/tools/css-clip-path-generator/).
