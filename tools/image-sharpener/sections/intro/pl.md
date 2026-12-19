## Jak wyostrzyć obraz

Wybierz nieruchomy obraz PNG, JPEG lub WebP. Zacznij od 100% i porównaj oryginał z wyostrzonym widokiem. Wybierz **Rzeczywisty rozmiar**, aby obejrzeć drobne litery, włosy lub teksturę. Przewijaj duże zdjęcie, by sprawdzić różne fragmenty. Dopasowany podgląd może ukrywać niewielkie zmiany.

W przypadku lekko rozmytego skanu wypróbuj najpierw 50%. Zwiększaj siłę, aż linie będą wyraźne. Jeśli przy ciemnych literach pojawią się jasne obwódki, zmniejsz ją. Każda zmiana zaczyna się od oryginalnych pikseli. Pobrany obraz zawsze używa wybranej siły, także podczas porównywania oryginału.

## Jak działa maska wyostrzająca?

Maska wyostrzająca odejmuje rozmytą kopię od oryginału, a następnie dodaje część różnicy do każdego kanału koloru. Tutaj rozmyta kopia wykorzystuje ważone sąsiedztwo 3 × 3. Przy 100% wartość kanału 120 i lokalna średnia 110 dają 130. Przy 50% wynik to 125. Jednolite obszary pozostają bez zmian.

Wyostrzanie zwiększa lokalny kontrast. Może też wzmacniać szum i artefakty JPEG. Nie odzyska szczegółów utraconych przez silne rozmycie ruchu lub nietrafioną ostrość. Do zmiany ogólnej jasności lub kontrastu użyj [jasności i kontrastu](/pl/tools/image-brightness-contrast/).

## Co zostaje zapisane?

PNG zachowuje zdekodowane wymiary i przezroczystość. Przezroczyste sąsiednie piksele mają mniejszy wpływ na lokalną średnią, więc ukryte kolory nie przenikają do krawędzi. Przeglądarka tworzy nowy plik bez kopiowania metadanych źródła. Limit wynosi 12 megapikseli i 8192 piksele na bok. Aby uzyskać mniejszy wynik, [zmień rozmiar obrazu](/pl/tools/image-resizer/) przed wyostrzeniem.
