## Otwórz obraz FITS

Wybierz **Otwórz plik FITS** lub upuść plik `.fits`, `.fit` albo `.fts` na przeglądarkę. FITS to standardowy format zapisu obserwacji astronomicznych. Jeden plik może zawierać kilka jednostek nagłówka i danych (HDU), na przykład obraz naukowy, obraz niepewności lub tabelę. Wybierz **Wypróbuj przykład**, aby otworzyć obserwację z Kosmicznego Teleskopu Hubble’a. Twój plik pozostaje w przeglądarce. [Przykład Hubble NICMOS z NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Dostosuj zakres skali szarości

**Zakres automatyczny** szacuje punkty czerni i bieli na podstawie 1. i 99. percentyla wyświetlanych pikseli. Aby użyć szerszego zakresu, wybierz **Pełny zakres**. Wprowadź własne wartości **Punktu czerni** i **Punktu bieli**, aby uwidocznić szczegóły w węższym zakresie. Wartości te korzystają ze skali pikseli określonej przez `BSCALE` i `BZERO`, jeśli występują. Przy skalowaniu **Liniowym** równym zmianom wartości pikseli odpowiadają równe zmiany jasności. **Asinh** zapewnia więcej miejsca słabszym strukturom, jednocześnie kompresując jaśniejsze wartości.

## Sprawdź nagłówek FITS lub kostkę danych

Wybierz **HDU**, aby przełączać się między danymi głównymi a rozszerzeniami. Otwórz **Nagłówek FITS**, aby znaleźć informacje o obserwacji i metadane, takie jak `OBJECT`, `EXPTIME`, `BUNIT` lub słowa kluczowe WCS. Użyj opcji **Płaszczyzna obrazu**, aby przeglądać trójwymiarową kostkę. Podgląd obsługuje nieskompresowane dwu- i trójwymiarowe dane obrazowe FITS. Duże obrazy są próbkowane, aby zmieściły się w podglądzie. HDU zawierające tabele i HDU skompresowane kafelkowo można sprawdzić przez ich nagłówki. [Standard formatu FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
