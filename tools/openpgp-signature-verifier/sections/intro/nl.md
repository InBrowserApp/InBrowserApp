## Een PGP- of GPG-bestandshandtekening controleren

Kies het gedownloade bestand en vervolgens de bijbehorende **Losse handtekening**. Handtekeningbestanden eindigen vaak op `.asc`, `.sig` of `.gpg`. Kies bij **Publieke sleutel** het publieke sleutelbestand van de uitgever of plak de ASCII-armored tekst. Kies **Handtekening controleren**. De browser verwerkt alle drie de invoeren lokaal.

## De handtekening bij het bestand vinden

Een losse handtekening is een apart OpenPGP-bestand, zoals `release.tar.gz.asc` naast `release.tar.gz`. Kies voor beide bestanden dezelfde versie en hetzelfde platform. De bijbehorende GnuPG-opdracht is `gpg --verify release.tar.gz.asc release.tar.gz`. Handtekeningen in tekstmodus normaliseren regeleinden bij de controle. Gebruik de oorspronkelijke download zoals aangeboden.

## Ondertekenaar en vingerafdruk van de publieke sleutel controleren

Een geldige handtekening komt overeen met het bestand en een opgegeven publieke sleutel. Vergelijk de vingerafdruk van de publieke sleutel met een vingerafdruk uit een betrouwbare bron. Ontbreekt een bijpassende publieke sleutel, verkrijg dan de sleutel waarmee die versie is ondertekend. Mislukt de controle met de verwachte sleutel, controleer dan of de download en losse handtekening bij elkaar horen.
