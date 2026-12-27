## Så mäter du filamentmatningen

Efter byte av drivhjul eller extruder, kontrollera hur långt skrivaren drar filament när du begär en känd längd. Läs nuvarande E-steps per mm i Marlin eller `rotation_distance` i Klippers extruderkonfiguration. Behåll utväxling och mikrosteg oförändrade under testet.

Följ skrivarens anvisningar för långsam matning. Markera filamentet tillräckligt långt från extruderns inlopp så att märket förblir synligt. Mät från inloppet till märket före och efter matning. Om du redan vet hur långt filamentet flyttades väljer du faktisk längd. Mät inkommande filament och inte strängen som lämnar munstycket.

Begär till exempel 100 mm. Om märket går från 120 mm till 24 mm är faktisk matning `120 − 24 = 96 mm`. Det är 4 mm eller 4 % mindre än begärt.

## Varför Marlin och Klipper korrigerar åt motsatt håll

- **Marlin** lagrar antalet steg per millimeter. Multiplicera nuvarande värde med begärd matning delad med faktisk matning. I exemplet ger `93 × 100 / 96 = 96.875` steg per mm.
- **Klipper** använder förflyttning per varv. Multiplicera nuvarande värde med faktisk matning delad med begärd matning. Här ger `22.68 × 96 / 100 = 21.7728`. Avrundat till tre decimaler är det nya värdet `21.773`.

Kalkylatorn kopierar bara talet med decimalpunkt och ansluter aldrig till skrivaren. Följ programvarans dokumentation för att tillämpa inställningen och testa igen. Se [Klippers guide till rotationsavstånd](https://www.klipper3d.org/Rotation_Distance.html).

## När mätningen bör upprepas

Om mätningarna varierar, kontrollera slirande kugghjul, motstånd från spolen eller en delvis tilltäppning före justering. Jämn matning kan ändå ge dåliga utskrifter om slicerns flödesmultiplikator är fel eller hotenden inte smälter filamentet snabbt nog. Kontrollera [volymflödet](/sv/tools/3d-printing-flow-rate-calculator/) separat. Inför nästa utskrift kan du [uppskatta återstående filament](/sv/tools/remaining-filament-calculator/).
