## Podziel plik VCF na osobne kontakty

Aplikacja telefonu lub poczty może wyeksportować całą książkę adresową jako jeden plik VCF. Jeśli inna aplikacja importuje tylko pierwszą osobę, podziel plik przed importem. Wybierz plik, pozostaw **Kontakty na plik** na 1 i wybierz **Podziel VCF**. Pobierz ponumerowany plik wybranego kontaktu lub rozpakuj ZIP, aby otrzymać wszystkie.

## Tworzenie mniejszych partii do importu

Dostosuj liczbę kontaktów w pliku do limitu importu aplikacji docelowej. Przy **105 kontaktach** i grupach po **50** pliki zawierają kontakty 1–50, 51–100 i 101–105 w pierwotnej kolejności. Numery plików odnoszą się do kolejności eksportu, która może różnić się od kolejności w aplikacji kontaktów.

## Co dzieje się ze zdjęciami i numerami telefonów?

Narzędzie zachowuje kompletne rekordy vCard, w tym wiele numerów telefonów, osadzone zdjęcia i pola własne. Powtarzające się kontakty zostają zachowane. Aby usunąć identyczne kopie lub ponownie połączyć pliki, użyj [łączenia VCF](/pl/tools/vcf-merger/). Aby przejrzeć dane w arkuszu, użyj [konwertera vCard na CSV](/pl/tools/vcard-csv-converter/).

Plik musi zawierać kompletne wizytówki vCard w wersji 2.1, 3.0 lub 4.0. Każda zaczyna się od `BEGIN:VCARD` i kończy na `END:VCARD`. Jeśli eksport kończy się w środku wizytówki, wyeksportuj książkę adresową ponownie. Przetwarzanie odbywa się w przeglądarce. Pobrane pliki zawierają dane osobowe, więc udostępniaj tylko wybrane wizytówki.
