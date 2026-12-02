## Beräkna förstärkningen eller välj en återkopplingsresistor

Välj en inverterande förstärkare, en icke-inverterande förstärkare eller en spänningsföljare. Välj **Återkopplad förstärkning** för att beräkna förstärkningen med två resistorer, eller **Återkopplingsresistans** för att hitta resistansen som ger önskad förstärkning. Kretsschemat visar ingångsresistorn Rᵢₙ, referensresistorn Rg och återkopplingsresistorn Rf där de används. En spänningsföljare förbinder utgången direkt med den inverterande ingången och har förstärkningen 1.

En inverterande förstärkare har förstärkningen −Rf/Rᵢₙ, med negativt tecken. En icke-inverterande förstärkare har förstärkningen 1 + Rf/Rg. En referensresistor på 10 kΩ och en återkopplingsresistor på 90 kΩ ger till exempel en icke-inverterande förstärkning på 10 V/V. Med referensspänningen 0 V ger en inspänning på 0,2 V då en ideal utspänning på 2 V.

## Ange referensspänningen och kontrollera utspänningens gränser

För resistorkopplingarna gäller Vout = Vref + A × (Vin − Vref), där A är förstärkningen med tecken. I den inverterande kopplingen ansluts Vref till den icke-inverterande ingången. I den icke-inverterande kopplingen ansluts Rg till Vref. Sätt referensen till 0 V för en jordrefererad krets, eller ange önskad förspänning.

Ange nedre och övre gräns för utspänningen för den komponent och last du tänker använda. Verktyget visar den ideala utspänningen och begränsar den om den ligger utanför det angivna intervallet. Om den ideala utspänningen till exempel är 6 V och den övre gränsen är 4,5 V, blir den begränsade utspänningen 4,5 V. Se databladet för det utspänningsområde som gäller vid din matningsspänning och last.

## Vad omfattar den ideala modellen?

Verktyget utgår från ideal återkoppling med resistorer och de gränser för utspänningen som du anger. Återkopplingsresistansen beräknas exakt utifrån den önskade förstärkningen och avrundas först när den visas. Om du väljer en standardresistor med ett närliggande värde kan du ange det under **Återkopplad förstärkning** för att kontrollera resultatet. Kontrollera även den verkliga komponentens common mode-område på ingången, offset, bandbredd, maximala ändringshastighet (slew rate) och utgångsström.
