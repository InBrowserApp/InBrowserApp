## Hoeveel druk verliest een leiding?

Vul een bekend volumedebiet, de werkelijke binnendiameter en de rechte lengte in. Gebruik absolute ruwheid in lengte-eenheden. Een nominale leidingmaat kan afwijken van de binnendiameter en corrosie of afzetting kan een oude leiding ruwer maken. Vul nul ruwheid in voor een hydraulisch gladde wand.

Zo geeft 60 L/min water bij 20 °C door 10 m leiding met een binnendiameter van 25 mm en ruwheid van 0,0015 mm een gemiddelde snelheid van ongeveer 2,04 m/s. Het drukverlies is **17,43 kPa**, gelijk aan **1,78 m** water. Verdubbeling van de lengte verdubbelt het verlies bij hetzelfde debiet.

## Darcy–Weisbachvergelijking

Deel het debiet door de doorsnede voor snelheid v. Het drukverlies in pascal is `Δp = f × (L/D) × ρv²/2`, met lengte L en diameter D in meters, dichtheid ρ in kg/m³ en snelheid in m/s. Deel door ρ en door 9,80665 m/s² voor het hoogteverlies in meters van de stromende vloeistof.

Het [Reynoldsgetal](/nl/tools/reynolds-number-calculator/) is `Re = ρvD/μ`. Reken dynamische viscositeit μ van mPa·s naar Pa·s om door te delen door 1.000. Het watervoorbeeld gebruikt 998,2 kg/m³ en 1,002 mPa·s. Wijzig beide eigenschappen voor andere vloeistoffen of temperaturen.

- Onder 2.300 is de Darcy-wrijvingsfactor `64/Re`.
- Van 2.300 tot en met 4.000 kunnen verstoringen het stromingsregime veranderen; daarom toont de calculator geen verliesschatting.
- Boven 4.000 lost de calculator de Colebrookvergelijking op met Re en de verhouding van ruwheid tot diameter. De Darcy-factor is viermaal de Fanning-factor.

## Zijn bochten of hoogteverschillen inbegrepen?

De schatting geldt voor stationaire, volledig ontwikkelde stroming van een Newtonse vloeistof in een volle ronde leiding met constante diameter. De relatieve ruwheid is beperkt tot 5%. Tel verliezen van kleppen en hulpstukken afzonderlijk op. Houd rekening met hoogte via de [hydrostatische-drukcalculator](/nl/tools/hydrostatic-pressure-calculator/). Ken je snelheid in plaats van debiet, gebruik dan de [leidingdebietcalculator](/nl/tools/pipe-flow-rate-calculator/).
