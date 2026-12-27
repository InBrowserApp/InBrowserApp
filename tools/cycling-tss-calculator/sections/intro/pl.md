## Jak obliczyć kolarski TSS

Wpisz funkcjonalną moc progową (FTP) aktualną w dniu jazdy oraz moc znormalizowaną (NP) z licznika rowerowego lub aplikacji treningowej. Użyj czasu działania stopera aktywności, bez przerw. Możesz wpisać 90 minut albo 1 godzinę i 30 minut. Puste pola czasu są traktowane jako zero.

Aby zaimportować jazdę, otwórz aktywność FIT z jedną sesją kolarską. Kalkulator odczyta zapisane pola sesji `normalized_power` i `total_timer_time`. FTP podajesz osobno. Niektóre urządzenia zapisują próbki mocy, ale nie zapisują NP. Kalkulator nie odtwarza NP z próbek ani nie zastępuje jej średnią mocą.

## Wskaźnik obciążenia treningowego i współczynnik intensywności

Współczynnik intensywności (IF) to moc znormalizowana podzielona przez FTP. Aby uzyskać wskaźnik obciążenia treningowego (TSS) na podstawie mocy, pomnóż czas jazdy w godzinach przez kwadrat IF, a następnie przez 100.

Dla 90-minutowej jazdy z NP 200 W i FTP 250 W współczynnik IF wynosi `200 ÷ 250 = 0.8`. Jazda daje `1.5 × 0.8² × 100 = 96` TSS, czyli 64 punkty na godzinę. Godzina na poziomie FTP daje 100 TSS. Przy krótkich, ciężkich wysiłkach IF może przekroczyć 1. Obliczenie używa nezaokrąglonego stosunku.

## Dlaczego mój wynik może różnić się od wyniku aplikacji?

Moc znormalizowana nadaje ciężkim wysiłkom większą wagę niż zwykła średnia. Różnica może być duża na pagórkowatej trasie lub podczas interwałów. Sprawdź FTP obowiązujące w dniu jazdy, sposób uwzględniania przerw i to, czy aplikacja przelicza NP. Wyniki oparte na tętnie i wyniki biegowe używają innych metod. Dwie jazdy o tym samym TSS mogą mieć bardzo różny rozkład intensywności.

Zobacz [wzór TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Użyj [kalkulatora kolarskich stref mocy](/pl/tools/cycling-power-zone-calculator/), aby przeliczyć FTP na zakresy treningowe, lub [wyeksportuj próbki FIT do CSV](/pl/tools/fit-to-csv-converter/), aby sprawdzić zapisaną moc.
