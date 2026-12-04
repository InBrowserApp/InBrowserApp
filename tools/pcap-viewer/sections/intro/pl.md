## Otwórz przechwycone dane PCAP lub PCAPNG

Wybierz **Otwórz przechwytywanie** lub upuść plik `.pcap` albo `.pcapng` w przeglądarce. Użyj istniejącego pliku z Wireshark, tcpdump lub innego narzędzia do przechwytywania pakietów. Przykład pokazuje konwersacje UDP i TCP. Pliki są odczytywane na Twoim urządzeniu przez worker przeglądarki.

## Odczytaj czasy, adresy i długości pakietów

Sekcja **Pakiety** zawiera ramki w kolejności przechwycenia. Czas jest mierzony w sekundach od pierwszego znacznika czasu widocznego nad tabelą. Długości pakietów to pierwotne długości zapisane w przechwyconych danych. W zależności od ustawień przechwytywania mogło zostać zapisanych mniej bajtów. Filtruj według protokołu, adresu IP lub portu, aby szybko znaleźć ruch.

## Porównaj konwersacje i sprawdź obsługiwane formaty

Sekcja **Konwersacje** grupuje ruch między dwoma punktami końcowymi w obu kierunkach i sumuje liczbę pakietów oraz ich pierwotną liczbę bajtów. Przeglądarka rozpoznaje przechwycone dane Ethernet, raw IP, loopback i Linux cooked oraz odczytuje nagłówki IPv4, IPv6, TCP, UDP, ICMP i ARP. W przypadku innych typów łącza nadal wyświetla czasy i długości pakietów, jeśli plik je zawiera. Podgląd odczytuje i podsumowuje maksymalnie 200 000 pakietów. Zawartość pakietów nie jest wyświetlana w podglądzie.
