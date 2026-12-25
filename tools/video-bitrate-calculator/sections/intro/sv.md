## Vilken videobithastighet ryms inom en filstorleksgräns?

Välj **Videobithastighet**, ange längd och målfilstorlek och ställ in den sammanlagda bithastigheten för alla ljudspår. Kopiera resultatet i kbps till kodarens inställning för genomsnittlig bithastighet. Ange 0 för ljud om videon saknar ljud.

En video på 10 minuter är 600 sekunder. Ett mål på 150 MB tillåter totalt 2000 kbps. Med 128 kbps ljud återstår **1872 kbps** för video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Kalkylatorn avrundar tillgänglig videobithastighet nedåt till hela kbps. En byte innehåller åtta bitar. Enheterna är decimala: 1 MB är 8000 kilobit, 1 GB är 1000 MB och 1 Mbps är 1000 kbps.

## Uppskatta filstorlek före inspelning

Välj **Filstorlek** och ange genomsnittlig bithastighet för video och ljud. En timme med 8 Mbps video och 128 kbps ljud ger en uppskattad storlek på **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Använd genomsnittliga värden för video med variabel bithastighet. Enbart topphastighet eller upplösning kan inte förutsäga slutstorleken. Containermetadata, undertexter och variationer i kodaren kan göra filen större än gränsen. Lämna marginal och kontrollera den färdiga filen.

Granska en befintlig inspelning med [Visare för medieinformation](/sv/tools/media-info-viewer/). För att minska en färdig fil, använd [Videokomprimering](/sv/tools/video-compressor/).
