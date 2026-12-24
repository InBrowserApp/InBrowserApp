## Spela en video baklänges

Välj eller släpp en kort MP4-, MOV-, WebM- eller MKV-fil. Den första förhandsvisningen spelar originalklippet. Låt ljudalternativet vara av för en ljudlös video eller välj **Vänd även ljudet** för att spela huvudljudspåret baklänges. Välj **Spela video baklänges**, kontrollera resultatet och ladda ner MP4.

Att vända videon ändrar bildrutornas ordning men spegelvänder inte bilden. En boll som faller i vatten kan till exempel se ut att hoppa upp. För en slinga framåt och bakåt, använd [sammanfoga videor](/sv/tools/video-merger/) för att förena originalet och det vända klippet.

## Varför en gräns på 15 sekunder?

Webbläsaren håller avkodade bildrutor i minnet för att läsa dem i omvänd ordning. Välj en fil på högst 100 MiB och 15 sekunder. För längre inspelningar, klipp först ut händelsen med [videoklipparen](/sv/tools/video-trimmer/). Om enheten får ont om minne, prova ett kortare klipp.

## Utmatningskvalitet och ljud

Verktyget kodar om videon till H.264 med 24 bildrutor per sekund och skalar vid behov ner längsta sidan till 960 pixlar. Längden kan variera något beroende på bildrutornas timing. Med ljud aktiverat vänds huvudljudspåret och sparas som AAC. Klipp utan ljud förblir tysta. Extra spår och undertexter utelämnas.

Bearbetningen sker på enheten. Webbläsaren laddar bearbetningsmotorn vid första användningen. Filändelser garanterar inte kodekstöd. Även om originalet inte kan förhandsvisas kan du prova att exportera.
