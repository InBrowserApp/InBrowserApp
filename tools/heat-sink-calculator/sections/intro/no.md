## Hvilken kjøleribbe trenger jeg?

Bruk høyeste tillatte termiske motstand til å velge ut aktuelle kjøleribber for én effekthalvleder ved konstant belastning. En lavere verdi i °C/W gir mindre temperaturøkning ved samme varmestrøm. Tallverdien er den samme i K/W. Sammenlign verdier for den luftstrømmen og monteringsretningen du forventer i kabinettet.

Oppgi **effekttapet som blir til varme**. Effekten som leveres til lasten, skal ikke regnes med. En lineær spenningsregulator med et spenningsfall på 5 V ved 2 A avgir omtrent 10 W som varme hvis du ser bort fra regulatorens eget strømforbruk. Ved resistiv last kan du finne effekten med [kalkulatoren for Ohms lov](../ohms-law-calculator/).

Bruk den høyeste lufttemperaturen du forventer i nærheten av kjøleribben. Velg en grense under komponentens absolutt høyeste tillatte overgangstemperatur. Finn **RθJC** i databladet for flaten på kapslingen som vender mot kjøleribben. Bruk **RθCS** for den varmeledende puten eller pastaen og kontakten mellom flatene etter montering. Ikke bruk den termiske motstanden fra halvlederovergangen til omgivelsene i stedet for noen av disse verdiene.

## Hvordan beregnes den termiske motstanden til kjøleribben?

Den største tillatte termiske motstanden fra kjøleribben til omgivelsene er `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Anta et effekttap på 10 W, en omgivelsestemperatur på 40 °C og en grense på 100 °C for halvlederovergangen. Med 1,5 °C/W fra overgang til kapsling og 0,5 °C/W mellom kapsling og kjøleribbe må kjøleribben ha en termisk motstand på **høyst 4 °C/W**. Maksimumsverdien på skjermen rundes ned ved behov.

Oppgi 3 °C/W for en aktuell kjøleribbe for å sjekke temperaturene. Start ved 40 °C og legg til 30 °C over kjøleribben, 5 °C over kontaktflaten og 15 °C inne i komponenten. Kjøleribbens bunnplate når 70 °C, kapslingen 75 °C og overgangen 90 °C. Da har du en margin på 10 °C.

## Når gjelder anslaget?

Modellen med termiske motstander i serie forutsetter at nesten all varme går gjennom kapslingen og kjøleribben. Den tar ikke hensyn til betydelig varmeavledning gjennom kretskortet, kjøleribber som deles av flere komponenter, eller korte effektpulser. Luftstrøm, kontakttrykk og effekttap kan endre seg under drift. Kontroller temperaturene under de mest ugunstige driftsforholdene før du stoler på anslaget.
