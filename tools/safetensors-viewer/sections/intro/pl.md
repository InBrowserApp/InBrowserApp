## Sprawdzanie pliku modelu Safetensors

Otwórz lub upuść lokalny plik `.safetensors`, aby zobaczyć zawarte w nim tensory. Możesz sprawdzić punkt kontrolny modelu, adapter LoRA lub jedną część modelu zapisanego w kilku plikach. Jeśli chcesz najpierw poznać narzędzie, użyj pliku przykładowego. Przeglądarka odczytuje pole określające długość nagłówka oraz nagłówek JSON. Dzięki temu możesz sprawdzać nawet wielogigabajtowe pliki bez wczytywania wag modelu do pamięci ani przesyłania ich na serwer.

## Wyszukiwanie nazw, kształtów i typów danych tensorów

Wyszukaj nazwę warstwy lub parametru, na przykład `encoder` albo `weight`. W każdym wierszu widać zadeklarowany kształt, typ danych i liczbę bajtów zajmowanych przez tensor. Na przykład `[768, 768]` opisuje macierz, `F16` oznacza 16-bitowy format zmiennoprzecinkowy, a `BF16` oznacza bfloat16. Użyj tych informacji, aby porównać warstwy lub sprawdzić nazwy i wymiary tensorów w punkcie kontrolnym.

## Odczytywanie metadanych z punktów kontrolnych i adapterów LoRA

Safetensors może przechowywać dodatkowe pola tekstowe w nagłówku pliku. W zależności od narzędzia użytego do eksportu mogą one zawierać ustawienia treningu, nazwę biblioteki, która zapisała plik, lub format wag. Skopiuj metadane jako JSON i zachowaj je razem z notatkami. Każdą część modelu otwórz osobno, aby zobaczyć jej tensory i pola.
