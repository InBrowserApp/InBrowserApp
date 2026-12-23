## Addera decibel

Två oberoende fläktar som vardera ger 60 dB vid skrivbordet ger tillsammans cirka **63,01 dB**. Tio sådana fläktar ger 70 dB. Decibel använder en logaritmisk skala, så en fördubbling av ljudenergin lägger till cirka 3 dB. Det betyder inte att ljudet upplevs dubbelt så starkt.

Ange nivån från varje källa ensam på samma lyssningsplats. Lägg till rader för fler källor. Kalkylatorn omvandlar varje nivå till ett linjärt förhållande, summerar och räknar tillbaka till decibel.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

En svagare källa kan göra liten skillnad. 70 dB och 60 dB ger tillsammans cirka 70,41 dB, bara 0,41 dB över den starkare källan.

## Subtrahera bakgrundsljud

Mät totalen med utrustningen på, stäng av den och mät bakgrunden utan att flytta mätaren. Vid 65 dB totalt och 60 dB bakgrund är skillnaden 5 dB, men utrustningen ensam bidrar med cirka **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Totalen måste överstiga bakgrunden. En skillnad under 3 dB gör uppskattningen känslig för mätfel. Försök igen när rummet är tystare.

## Vilka mätvärden kan kombineras?

Använd oberoende, samtidiga källor med samma referens, frekvensvägning och medelvärdesbildningstid. Använd exempelvis dB(A) för alla mätvärden och tolka resultatet i dB(A). Blanda inte A-vägda och C-vägda värden.

Faslåsta signaler kan förstärka eller släcka ut varandra. Mätningar under efterföljande perioder kräver tidsmedelvärdesbildning för exponeringsberäkningar. För rumsmätningar, se [efterklangstidskalkylatorn](/sv/tools/reverberation-time-calculator/) och [rumsmodskalkylatorn](/sv/tools/room-mode-calculator/).
