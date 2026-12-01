## Een bestand in age-formaat versleutelen

Open **Versleutelen** en kies een bestand. Kies **Wachtzin** om het met een te onthouden wachtzin te beschermen, of gebruik **Publieke sleutels van ontvangers** om het voor iemand met een age-sleutel te versleutelen. Voer één ontvanger per regel in of kies een ontvangersbestand. Elke vermelde ontvanger kan het resulterende `.age`-bestand met een eigen geheime sleutel ontsleutelen. Kies daarna **Bestand downloaden**.

## Een age-bestand in je browser ontsleutelen

Open **Ontsleutelen** en kies een binair of ASCII-armored age-bestand. Voer de oorspronkelijke wachtzin in, of kies **Geheime sleutel** en voer de sleutel in of selecteer het identiteitsbestand. De browser controleert het versleutelde bestand voordat het resultaat beschikbaar komt. Omdat age de bestandsinhoud opslaat, wordt de ontsleutelde bestandsnaam op basis van de gekozen naam voorgesteld.

## Dezelfde bestanden met de age-opdrachtregel gebruiken

De tool ondersteunt eigen publieke `age1`- en hybride `age1pq1`-sleutels en de bijbehorende geheime sleutels. Zo maakt `age -p -o report.pdf.age report.pdf` een met een wachtzin versleuteld bestand en opent `age -d -i key.txt -o report.pdf report.pdf.age` een voor ontvangers versleuteld bestand. Voor bestanden met een wachtzinwerkfactor boven 18 is de age-opdrachtregel nodig. De browser verwerkt het bestand en de gegevens lokaal.
