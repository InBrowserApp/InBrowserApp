## Hur mycket tråd behövs till en halvvågsdipol?

Ange målfrekvensen i MHz för en rak, mittmatad tråddipol. De två benen går från matningspunkten till varsin ände. Totallängden omfattar båda benen men inte matarledningen. Vid 7,2 MHz kan du börja med en uppskattning på totalt 65 ft (19,812 m), eller 32,5 ft (9,906 m) per ben. Lämna extra tråd för anslutning och avstämning.

Den vanliga tumregeln är `L = 468 / f`, med totallängd i fot och frekvens i MHz. Multiplicera med 0,3048 för meter. På grund av ändeffekter är tråden oftast kortare än en halv [våglängd i fritt rum](../wavelength-calculator/). Tråddiameter, isolering, höjd och närliggande föremål kan förskjuta resonansen.

## Justera en dipol efter mätning

Välj **Justera en befintlig dipol**. Ange nuvarande längd på ett ben och uppmätt grundresonansfrekvens nära målet. Låt installationen vara oförändrad. Varje ny benlängd är ungefär `L × f₁ / f₂`, där L är nuvarande benlängd, f₁ uppmätt frekvens och f₂ målfrekvensen.

Om varje ben exempelvis är 10 m och resonansen ligger på 7,1 MHz i stället för 7,2 MHz, korta varje sida med cirka 13,9 cm. Om resonansen är för hög, förläng båda sidorna. Vik tillbaka lite tråd i varje ände och mät igen innan du klipper permanent. Ett lågt stående vågförhållande (SWR) bevisar inte ensamt resonans.

Håll antenner långt från kraftledningar. Koppla bort sändaren innan du rör tråden.
