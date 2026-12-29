## Hur stor skillnad gör tjockare isolering?

Ange tjockleken i millimeter och värmeledningsförmågan **λ** i W/(m·K) för varje sammanhängande skikt i en yttervägg. Använd dimensionerande värde för produkten och dina förhållanden från ett tekniskt datablad. Isoleringsprodukter kan ha liknande tjocklek men olika värmeledningsförmåga. Ett lägre λ ger större motstånd vid samma tjocklek.

Prova exemplet med **100 mm** isolering med λ = 0,040 och **200 mm** murverk med λ = 1,0. Ändra bara isoleringens tjocklek till **150 mm**. Väggens U-värde sjunker från cirka **0,348** till **0,243 W/(m²·K)**. Vid samma area och temperaturskillnad innebär det att ungefär 30 % mindre värme passerar genom den här delen av väggen.

## Från skiktens värmemotstånd till väggens U-värde

Dela tjockleken i meter med värmeledningsförmågan för att få varje skikts värmemotstånd: **R = (mm ÷ 1000) ÷ λ**. De två ursprungliga skikten bidrar med 2,5 respektive 0,2 m²·K/W. För horisontellt värmeflöde lägger kalkylatorn till konventionella ytmotstånd en gång per vägg: 0,13 invändigt och 0,04 utvändigt.

- Totalt R = 0,13 + 2,5 + 0,2 + 0,04 = **2,87 m²·K/W**.
- Värmegenomgångskoefficient U = 1 ÷ 2,87 ≈ **0,34843 W/(m²·K)**.

Ett högre R och ett lägre U visar båda på bättre isolering. Detta är metriska R-värden. Ange inte ett amerikanskt R-värde för isolering i fältet för värmeledningsförmåga.

Multiplicera U-värdet med väggytan utan fönster och dörrar och med temperaturskillnaden. Vid 20 m² och 20 °C skillnad blir värmeförlusten cirka 139 W respektive 97 W.

## När är uppskattningen användbar?

Använd den för att jämföra sammanhängande, homogena skikt under stationära förhållanden. Reglar, fästdon och anslutningar skapar andra vägar för värmen. Luftspalter kräver separata motståndsvärden och fukt kan ändra värmeledningsförmågan. Modellen visar inte om byggkrav uppfylls och förutsäger inte kondens.

För materialmängder kan du använda [tegelkalkylatorn](../brick-calculator/) eller [gipsskivekalkylatorn](../drywall-calculator/).
