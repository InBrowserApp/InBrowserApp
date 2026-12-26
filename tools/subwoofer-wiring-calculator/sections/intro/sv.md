## Vilken impedans ska jag ange?

Ange den nominella impedansen för **en talspole**. En bas med dubbla talspolar märkt 2 × 4 Ω har två spolar på 4 Ω vardera. Välj hur många likadana basar du ska ansluta till en och samma utgång på slutsteget. Välj SVC för en talspole per bas eller DVC för två. Kalkylatorn använder alla spolar och kopplar dem på samma sätt i varje bas.

## Hur kopplar jag två basar med dubbla talspolar på 4 Ω?

Välj ett kopplingsalternativ för att visa schemat. Vid seriekoppling ansluter du minuspolen på den ena spolen till pluspolen på nästa. Vid parallellkoppling kopplar du ihop pluspolerna för sig och minuspolerna för sig.

- Seriekopplar du spolarna i varje bas får du 8 Ω per bas. Parallellkopplar du sedan de två basarna blir belastningen på slutsteget **4 Ω**.
- Parallellkopplar du spolarna i varje bas får du 2 Ω per bas. Seriekopplar du sedan de två basarna får du också **4 Ω**.
- Alla fyra spolar parallellt ger **1 Ω**. Alla fyra i serie ger **16 Ω**.

Vid seriekoppling summerar du impedanserna. Vid parallellkoppling delar du impedansen i en gren med antalet likadana grenar. Med fyra basar kan du även seriekoppla två basar i varje gren och sedan parallellkoppla de båda grenarna.

## Vad betyder lägsta tillåtna impedans?

Kontrollera i slutstegets manual vilken gräns som gäller för utgången du ska använda. En belastning på 1 Ω understiger en gräns på 2 Ω och kan få slutsteget att överhettas. Kalkylatorn jämför den nominella impedansen med gränsen före avrundning. Två bryggkopplade kanaler kan kräva högre lägsta impedans än en enskild kanal.

Även om impedansen klarar gränsen behöver du kontrollera effekten. Jämför den kontinuerliga effekt som slutsteget ger vid den belastningen med den effekt som basarna tål kontinuerligt. Kopplingsschemana utgår från likadana baselement utan delningsfilter. Den faktiska impedansen varierar med frekvensen.
