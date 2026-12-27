## Välja ledarbredd på kretskort

Ange kontinuerlig ström, koppartjocklek och tillåten temperaturökning. Jämför yttre och inre lager innan du drar en matningsledare. För att kontrollera en befintlig ledare väljer du **Beräkna ström** och anger den minsta bredden i millimeter eller mil. En mil är 0,001 tum eller 0,0254 mm.

Dra av omgivningstemperaturen från önskad ledartemperatur. För ett kort vid 40 °C och en önskad ledartemperatur på 50 °C anger du 10 °C. Kopparvikt anges i uns per kvadratfot. Förvalen använder 35 µm per oz/ft². Välj en anpassad tjocklek om tillverkaren anger ett annat färdigt värde.

## Exempel för en ledare på 2 A

Med 35 µm koppar och 10 °C ökning är uppskattningen **0,78144 mm** på ett yttre lager och **2,0329 mm** på ett inre lager. Modellen antar att ytledare lättare avger värme. Avrunda bredden uppåt till ett praktiskt ledningsraster och kontrollera de smalaste delarna i [Gerber-visaren](../gerber-viewer/).

## Formel och gränser

Den vanliga IPC-2221-kurvanpassningen är `I = k × ΔT^0.44 × A^0.725`. Strömmen I anges i ampere, ΔT i grader Celsius och kopparens tvärsnittsarea A i kvadratmil. Koefficienten k är 0,048 för yttre lager och 0,024 för inre lager. För att hitta bredden beräknar du arean och delar med koppartjockleken i mil.

Kalkylatorn markerar extrapolering över 400 mil bredd, 35 A på yttre eller 17,5 A på inre lager, utanför 10–100 °C ökning eller 0,5–3 oz/ft² koppar. Även inom dessa intervall kan närliggande plan, luftflöde, vior och kortets uppbyggnad ändra temperaturen. Kontrollera kritiska konstruktioner mot IPC-2152 och testa det faktiska kortet.

Denna termiska uppskattning anger inte ett godtagbart spänningsfall. Långa ledare kan behöva mer koppar. Använd [Ohms lag](../ohms-law-calculator/) för att kontrollera spänningsfallet vid ett känt ledarmotstånd.
