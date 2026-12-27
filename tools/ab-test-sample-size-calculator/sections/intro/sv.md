## Hur många besökare behövs för ett A/B-test?

Använd en aktuell konverteringsgrad för A. Ange för B den grad som motsvarar den minsta förändring som är värd att upptäcka. Om 10 % av besökarna registrerar sig och en relativ ökning på 20 % skulle motivera en lansering, ange 10 och 12. Den minsta upptäckbara effekten (MDE) är **2 procentenheter**. Ett lägre målvärde fungerar också.

Med 5 % signifikans och 80 % styrka behöver exemplet cirka **3 841 besökare per variant**, eller 7 682 totalt. Med 1 000 nya kvalificerade besökare per dag för båda varianterna, räkna med minst 8 dagar för att inkludera dem. Räkna varje besökare en gång. Lämna daglig trafik tom om du bara behöver stickprovsstorleken.

## Vad styrka och signifikans betyder

Med 80 % styrka skulle cirka 80 av 100 jämförbara tester upptäcka en skillnad om de verkliga graderna motsvarade de två angivna värdena. En signifikansnivå på 5 % innebär cirka 5 falskt positiva resultat per 100 tester när graderna är lika. Högre styrka, lägre signifikansnivå eller en mindre förändring att upptäcka kräver mer trafik.

Uppskattningen förutsätter ett binärt utfall per oberoende besökare, slumpmässig fördelning i lika stora grupper och en fast stickprovsstorlek. Ge besökarna tid att konvertera efter inkluderingen och ta hänsyn till trafikmönster under veckan. Att kontrollera resultaten upprepade gånger och avbryta vid det första låga p-värdet ökar andelen falskt positiva resultat. Använd [signifikansräknaren för A/B-tester](../ab-test-significance-calculator/) efter att de planerade observationerna har samlats in.

## Formel för stickprovsstorlek för två proportioner

Låt `a` och `b` vara de två graderna uttryckta som proportioner och `m = (a + b) / 2`. Avrunda följande uttryck uppåt till ett helt antal besökare för varje variant.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Standardnormalfördelningens kvantiler tas vid `1 − α/2` för z₁ och vid önskad styrka för z₂. Denna tvåsidiga normalapproximation använder ingen kontinuitetskorrektion. Om färre än 10 konverteringar eller uteblivna konverteringar förväntas i någon grupp visas ingen uppskattning. För precisionen hos en enskild andel i en undersökning, använd [stickprovsräknaren för undersökningar](../survey-sample-size-calculator/).
