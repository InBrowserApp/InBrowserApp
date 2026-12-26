## Mät fälgen och navet

Använd millimeter för alla mått. Den **effektiva fälgdiametern (ERD)** är diametern mellan de avsedda spetsarna på två motstående ekrar. Kontrollera om fälgtillverkarens värde tar hänsyn till de nipplar och brickor du tänker använda. För att mäta den, sätt två ekrar med känd längd i motstående fälghål, skruva på nipplarna till avsett djup, dra ekrarna mot varandra och lägg avståndet mellan insidorna av deras böjar till de båda längderna.

Mät **flänsens hålcirkeldiameter (PCD)** mellan mittpunkterna på motstående ekerhål på samma fläns. Håldiametern är bredden på ett borrat hål. Mät för varje sida längs axeln från mittpunkten mellan navets kontaktytor mot gaffeländarna till flänsens mittplan. På bakhjulet lämnar kassetten ofta mindre plats till höger.

## Ett hjul med 32 ekrar och tre korsningar

Med 600 mm ERD och 2,6 mm navhål anger du 32 ekrar och 3 korsningar per sida. En vänsterfläns med 58 mm PCD och 35 mm avstånd till mitten ger **290,9 mm**. Till höger ger 52 mm PCD och 18 mm avstånd **290,3 mm**. Varje sida har 16 ekrar.

Låt för varje sida `R = ERD / 2`, `r = PCD / 2`, `d` vara avståndet till mitten och `h` navhålets diameter. Vinkeln i grader är `a = 360 × korsningar / ekrar per sida`. [Cosinussatsen](/sv/tools/triangle-calculator/) ger avståndet i planet. Med avståndet i axiell riktning och hålets radie bortdragen blir resultatet `√(R² + r² − 2Rr cos(a) + d²) − h/2`.

## Välj längd att beställa

Beräkningen förutsätter jämnt fördelade hål och ett vanligt växlande mönster. Noll korsningar betyder radiell ekring. Även ett mönster inom beräkningsgränsen 90° kan störa intilliggande ekrars huvuden. Följ navtillverkarens begränsningar, särskilt för skivbromsar och drivna hjul.

Jämför resultatet med tillgängliga storlekar och kontrollera gängans ingrepp i nipplarna innan du avrundar. Nav för raka ekrar, asymmetriska fälgar och olika antal ekrar kräver en annan geometri. Jämför utväxlingar med [cykelväxelkalkylatorn](/sv/tools/bike-gear-calculator/).
