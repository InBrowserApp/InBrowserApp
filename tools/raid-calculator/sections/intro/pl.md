## Ile miejsca będzie mieć mój NAS?

Podaj liczbę aktywnych dysków i pojemność podaną na każdym z nich. Na przykład cztery dyski po 8 TB dają **32 TB** pojemności surowej. RAID 5 pozostawia **24 TB** (około **21,83 TiB**) i toleruje awarię jednego dysku. RAID 6 i RAID 10 pozostawiają po **16 TB**, ale spośród tych dwóch poziomów tylko RAID 6 gwarantuje przetrwanie awarii dowolnych dwóch dysków.

## Jak poziomy RAID wykorzystują pojemność

Dla **N** dysków o jednakowej pojemności **S** efektywność to pojemność użytkowa podzielona przez pojemność surową **N × S**.

- **RAID 0** rozkłada dane między dyski. Dostępne jest całe **N × S**, ale awaria jednego dysku może zniszczyć macierz.
- **RAID 1** zapisuje te same dane na każdym dysku. Kalkulator zakłada jedno wielodyskowe lustro, więc dostępne jest **S**, a awarii może ulec do **N − 1** dysków. Niektóre kontrolery obsługują tylko lustra dwudyskowe.
- **RAID 5** używa rozproszonej parzystości odpowiadającej jednemu dyskowi, pozostawiając **(N − 1) × S**. **RAID 6** stosuje podwójną parzystość i pozostawia **(N − 2) × S**.
- **RAID 10** rozkłada dane między parami lustrzanymi, pozostawiając **N × S ÷ 2**. Awaria obu dysków jednej pary może zniszczyć macierz.

## Dlaczego system pokazuje mniej miejsca?

Producenci dysków liczą **1 TB** jako bilion bajtów. **TiB** zawiera **1 099 511 627 776 bajtów**. Ta sama pojemność ma więc mniejszą wartość liczbową w TiB. Metadane systemu plików, partycje systemowe i migawki mogą dodatkowo zmniejszyć dostępne miejsce.

Przed zakupem dysków sprawdź układy obsługiwane przez urządzenie. Dyski o różnych pojemnościach i własne macierze hybrydowe producentów mogą dawać inne wyniki. RAID nie zastępuje osobnej kopii zapasowej chroniącej przed usunięciem danych lub ransomware. Użyj [kalkulatora czasu transferu](/tools/download-time-calculator/), aby oszacować czas sieciowej kopii zapasowej.
