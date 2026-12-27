## Jak obliczyć pojemność zastępczą

Wpisz wartość podaną na każdym kondensatorze i wybierz jej jednostkę. Dodaj wiersz dla każdego kolejnego elementu. Oba wyniki aktualizują się jednocześnie, więc możesz porównać dwa sposoby połączenia tych samych elementów. Jeśli kondensator ceramiczny ma oznaczenie `104`, [kalkulator kodów kondensatorów](../capacitor-code-calculator/) odczyta je jako 100 nF.

Na przykład 100 nF i 0,1 µF to ta sama wartość, ponieważ 1 µF to 1000 nF. Połączenie tych kondensatorów szeregowo daje **50 nF**, a równolegle **200 nF**. Jest to przydatne przy wyborze elementów do [układu czasowego RC](../rc-time-constant-calculator/).

## Którego wzoru użyć?

Przy obliczeniach ręcznych stosuj tę samą jednostkę dla wszystkich wartości.

- **Szeregowo** kondensatory tworzą jedną ścieżkę bez rozgałęzień między nimi. Dodaj odwrotności pojemności, a następnie oblicz odwrotność sumy. Dla dwóch kondensatorów `C = C1 × C2 / (C1 + C2)`. Wynik jest mniejszy od najmniejszej pojemności.
- **Równolegle** każdy kondensator jest podłączony do tych samych dwóch węzłów. Pojemności sumują się bezpośrednio, więc `C = C1 + C2 + …`. Wynik jest większy od największej pojemności.

W obwodzie mieszanym zastąp grupę połączoną w całości szeregowo lub równolegle jej pojemnością zastępczą. Następnie powtórz tę czynność dla pozostałych grup.

## Czy można dodać napięcia znamionowe?

Kalkulator używa pojemności idealnych i nie określa bezpiecznego napięcia pracy. Przy połączeniu równoległym na każdym elemencie występuje pełne przyłożone napięcie. Przy połączeniu szeregowym napięcie może rozłożyć się nierównomiernie z powodu różnic pojemności i prądów upływu. Przed zbudowaniem obwodu sprawdź karty katalogowe elementów.
