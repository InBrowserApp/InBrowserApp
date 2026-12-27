## Hur mycket bullerexponering ger 100 %?

Fyra timmar vid **85 dBA** bidrar med **50 %** av den rekommenderade dagliga dosen. En timme vid **91 dBA** ger ytterligare **50 %**. Tillsammans når de fem timmarna **100 %**, vilket motsvarar **85 dBA under åtta timmar** enligt NIOSH:s 3 dB-regel.

Ange representativ A-vägd ljudnivå och tid för varje arbetsmoment i följd. För 90 minuter anger du 1 timme och 30 minuter. Lämna ett oanvänt tidsfält tomt. Lägg till högst 20 perioder med sammanlagt högst 24 timmar. Om maskiner arbetar samtidigt använder du den sammanlagda nivån vid arbetstagarens position under perioden. [Decibelkalkylatorn](../decibel-calculator/) kan kombinera oberoende samtidiga källor.

## Så beräknas den dagliga bullerdosen

[NIOSH:s rekommenderade exponeringsgräns](https://www.cdc.gov/niosh/noise/about/index.html) är 85 dBA under åtta timmar. Varje ökning med 3 dB halverar den tid som ger samma dos. Till exempel bidrar två timmar vid 88 dBA lika mycket som fyra timmar vid 85 dBA.

För en nivå L i dBA är referenstiden i timmar `T = 8 × 2^((85 − L) / 3)`. Dela varje tidslängd i timmar med dess referenstid och summera bråken till D. Den dagliga dosen är `100 × D` procent. Det tidsvägda medelvärdet för åtta timmar i dBA är `85 + 3 × log₂(D)`. Endast visade resultat avrundas.

## Vilka mätningar ska jag använda?

Använd kalibrerade mätningar vid örats position. [NIOSH:s dosimeterinställningar](https://www.cdc.gov/niosh/noise/prevent/understand.html) anger en tröskel på 80 dBA. Utelämna perioder med konstant nivå under 80 dBA. Använd en personlig dosimeter vid varierande buller, särskilt kring denna tröskel. En enstaka punktmätning kan missa bullriga intervall.

Uppskattningen omfattar endast de perioder som angetts. Den kan inte bedöma impulsbuller, ta hänsyn till hörselskyddets passform eller intyga att arbetsmiljöregler följs. En dos under 100 % garanterar inte skydd mot hörselnedsättning. Andra standarder kan använda en annan tröskel eller utbytesfaktor.
