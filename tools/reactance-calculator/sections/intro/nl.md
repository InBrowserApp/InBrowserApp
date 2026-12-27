## Capacitieve en inductieve reactantie berekenen

Kies **Condensator** of **Spoel**, selecteer de gezochte grootheid en voer de twee bekende waarden in. Bij een sinusvormig signaal beschrijft reactantie hoe een component wisselstroom tegenwerkt door energie op te slaan en terug te geven. De grootte wordt gemeten in ohm (Ω).

- **Condensator** — `X_C = 1 / (2πfC)`. Een condensator van 100 nF heeft bij 1 kHz ongeveer 1.591,55 Ω reactantie en bij 10 kHz slechts 159,15 Ω. Gebruik de [condensatorcodecalculator](../capacitor-code-calculator/) om een markering zoals 104 te lezen.
- **Spoel** — `X_L = 2πfL`. Een spoel van 10 mH heeft bij 1 kHz ongeveer 62,83 Ω reactantie. Bij 10 kHz stijgt dat tot 628,32 Ω.

De formules gebruiken frequentie `f` in hertz, capaciteit `C` in farad en inductantie `L` in henry. Controleer de eenheid naast elke waarde. Eén microfarad (µF) is 1.000 nanofarad (nF).

## Een componentwaarde of frequentie vinden

Kies bijvoorbeeld **Capaciteit** en voer 100 Ω en 1 kHz in voor een capacitieve reactantie van 100 Ω bij 1 kHz. De benodigde capaciteit is ongeveer 1,592 µF. Een spoel met dezelfde grootte van reactantie bij die frequentie heeft ongeveer 15,92 mH nodig.

Gebruik voor de frequentie `f = 1 / (2πCX_C)` voor een condensator of `f = X_L / (2πL)` voor een spoel.

## Waarom heeft de impedantie van een condensator een minteken?

De calculator gebruikt positieve grootten. In de gebruikelijke fasorconventie heeft een condensator impedantie `Z = −jX_C` en een spoel `Z = +jX_L`. De imaginaire eenheid `j` beschrijft de faseverschuiving van een kwart periode. In een serieschakeling kunnen deze tegengestelde reactanties elkaar opheffen. Onderzoek resonantie met de [RC- en RLC-bodediagramcalculator](../rc-rlc-bode-plot/).

Bij gelijkstroom in stationaire toestand werkt een ideale condensator als een open schakeling en een ideale spoel als een kortsluiting. Gebruik hier een positieve frequentie. Echte componenten hebben weerstand en parasitaire effecten, vooral nabij hun eigenresonantie. Controleer de impedantiecurve van de fabrikant bij het kiezen van een fysieke component.
