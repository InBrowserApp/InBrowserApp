## Jak dodać biały kontur do PNG

Upuść nieruchomy plik PNG lub WebP z przezroczystym tłem. Wokół wyciętego obiektu pojawi się biały kontur. Ustaw szerokość od 1 do 64 pikseli i wybierz kolor lub wpisz sześciocyfrowy kod szesnastkowy. Pobierz wynik jako PNG. Szachownica oznacza przezroczystość i nie jest zapisywana.

Wypróbuj biały kontur wokół logo na ciemnej stronie albo ciemny kontur, by oddzielić jasny produkt od jasnego tła. Podgląd dopasowuje się do ekranu, a pobrany obraz zachowuje oryginalny rozmiar pikseli.

## Dlaczego obszar obrazu się powiększa?

Narzędzie dodaje z każdej strony miejsce równe szerokości konturu, aby zmieścił się on także wokół kształtu dotykającego krawędzi. Obraz 600 × 400 z konturem 12 px będzie miał **624 × 424 px**. Istniejące przezroczyste marginesy pozostają. Aby usunąć nadmiar miejsca, użyj najpierw narzędzia [przycinania przezroczystych krawędzi](../transparent-image-trimmer/).

## Co dzieje się z otworami i miękkimi krawędziami?

Kształt wyznaczają piksele o kryciu co najmniej 50%. Warstwa jednolitego koloru rozciąga się od niego we wszystkich kierunkach, z zaokrąglonymi narożnikami i zmiękczoną zewnętrzną krawędzią. Oryginalny obraz znajduje się na wierzchu, więc kolor konturu może prześwitywać przez półprzezroczyste obszary. Wąskie szczeliny i otwory mogą się zamknąć przy zwiększaniu szerokości. Użyj cieńszej linii, aby litery i drobne szczegóły pozostały oddzielone.

Białe tło nie jest przezroczyste. W przypadku zdjęcia bez przezroczystości zacznij od [usunięcia tła](../image-background-remover/). Aby dodać prostokątną ramkę wokół całego obrazu, użyj narzędzia [dodawania obramowania](../add-border-to-image/).

Narzędzie działa w przeglądarce dla nieruchomych obrazów do 6 megapikseli i 6000 pikseli na bok. Wynikiem jest rastrowy PNG do użytku cyfrowego lub druku, bez wektorowej ścieżki cięcia.
