## Så läser du pitchade innings

Använd IP-kolumnen i matchprotokollet för baseboll eller softboll. Varje out räknas som en tredjedels inning. `5.2` betyder fem hela innings och två outs, alltså **17 outs**. Använd `0.1` för en out och `0.2` för två. Tre outs avslutar inningen, så efter nästa out vid `5.2` anger du `6.0`.

För att kombinera matcher adderar du först alla outs. Till exempel ger `5.2` och `1.2` totalt 22 outs, som skrivs `7.1`. Addera även övriga antal från samma matcher och beräkna statistiken från summorna. Ett medelvärde av matchernas ERA ger korta inhopp för stor vikt.

## Så beräknas ERA och WHIP

För **ERA** använder du earned runs (ER) från det officiella matchprotokollet. Totalt antal runs (R) kan innehålla unearned runs. Multiplicera ER med ligans inningsbas och dividera med pitchade innings. Med 2 earned runs på 17 outs blir ERA för nio innings `2 × 9 × 3 / 17 = 3.18`. Välj sju eller sex om ligan använder den basen, även om matchen var längre eller avslutades tidigt.

För **WHIP** adderar du walks (BB) och tillåtna hits (H) och dividerar med pitchade innings. Räkna med avsiktliga walks men inte träffade slagmän. Fyra hits och två walks på 17 outs ger `(4 + 2) × 3 / 17 = 1.059`. Båda antalen behövs. Ange noll när pitchern inte tillåtit några.

## Läs övrig pitchingstatistik

K/9, BB/9 och H/9 visar strikeouts, walks och tillåtna hits per nio innings oavsett ERA-inställning. Sju strikeouts på 17 outs ger **11.12 K/9**. K/BB dividerar strikeouts med walks, så sju strikeouts och två walks ger 3.50. Ett streck betyder att ett antal saknas eller att divisorn är noll.

Avrunda först i slutet. WHIP avrundas till tre decimaler och övriga värden till två. Vid exakt halva avrundas värdet uppåt, till exempel 1.125 till 1.13. K/BB kräver bara K och BB, även om IP är tomt eller noll.

Använd [kalkylatorn för slagstatistik](/sv/tools/baseball-batting-stats-calculator/) för slagmännen eller [resultattavlan online](/sv/tools/online-scoreboard/) för att hålla reda på poängen under matchen.
