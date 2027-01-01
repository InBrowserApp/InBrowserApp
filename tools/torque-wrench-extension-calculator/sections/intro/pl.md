## Kiedy trzeba skorygować nastawę klucza dynamometrycznego?

Nasadka boczna typu crowfoot lub adapter z przesunięciem ułatwia dostęp do śruby lub nakrętki za rurą albo wspornikiem. Gdy element znajduje się dalej na przedłużeniu rękojeści, ta sama siła ciągnięcia daje większy moment. Trzeba wtedy **ustawić na kluczu niższy moment**. Zwykła przedłużka do nasadek wzdłuż osi napędu pozwala sięgnąć głębiej bez zmiany ramienia siły.

## Jak zmierzyć klucz i adapter?

- Zmierz **L** od miejsca chwytu oznaczonego przez producenta do środka kwadratu napędowego. Użyj długości efektywnej podanej dla danego klucza.
- Zmierz **A** od środka kwadratu napędowego do środka nakrętki lub śruby. Użyj tej samej jednostki dla obu długości, na przykład milimetrów lub cali.
- Mierz kąt od prostej stanowiącej przedłużenie klucza poza kwadrat napędowy. Wybierz 0°, gdy adapter jest skierowany prosto do przodu, 90°, gdy jest ustawiony prostopadle, i 180°, gdy jest skierowany z powrotem ku dłoni. Rysunek pokazuje tylko orientację adaptera.

## Wzór na korektę momentu przy użyciu nasadki crowfoot

Ramię siły zmienia tylko rzut długości adaptera na oś rękojeści. Długość efektywna wynosi `L + A × cos(θ)`. Pomnóż wymagany moment dokręcania przez `L ÷ (L + A × cos(θ))`, aby uzyskać nastawę w tej samej jednostce. [Kalkulator momentu siły](/pl/tools/torque-calculator/) pokazuje zależność między siłą a jej ramieniem.

Dla wymaganego momentu **120 N·m**, klucza o długości **400 mm** i adaptera o długości **100 mm** ustawionego na przedłużeniu klucza nastawa wynosi `120 × 400 ÷ 500 = 96 N·m`. Przy 90° rzut wynosi zero, więc nastawa pozostaje równa 120 N·m. Przy 180° ramię skraca się do 300 mm, a obliczona nastawa rośnie do 160 N·m.

## Przed dokręcaniem

Obliczenia dotyczą sztywnego adaptera w płaszczyźnie prostego klucza przy ciągnięciu prostopadle do rękojeści. Odchylona głowica przegubowa, przegub uniwersalny lub inne miejsce chwytu mogą zmienić wynik. Postępuj zgodnie z procedurą serwisową i instrukcją producenta narzędzia. Zmień konfigurację, jeśli kąt jest niedopuszczalny lub nastawa wykracza poza zakres kalibracji.
