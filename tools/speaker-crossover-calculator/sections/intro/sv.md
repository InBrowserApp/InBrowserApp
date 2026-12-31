## Så beräknar du ett passivt delningsfilter för en tvåvägshögtalare

Ange delningsfrekvensen i hertz och impedansen för varje högtalarelement i ohm. Har du impedanskurvor kan du använda impedansens belopp nära delningsfrekvensen som närmevärde. Den nominella impedansen är en grov uppskattning. Likströmsresistansen du mäter med en multimeter kan skilja sig avsevärt från den.

Båda grenarna ansluts till samma förstärkarutgång. De två cirklarna till vänster i varje schema är ingångsanslutningarna. Rektangeln till höger visar högtalarelementet som ett motstånd. En spole (L) i serie med baselementet dämpar höga frekvenser. En kondensator (C) i serie med diskantelementet dämpar låga frekvenser. I andra ordningens filter kopplas dessutom en komponent parallellt med varje element.

## Vilket filter ska du välja?

Första ordningens filter har en branthet på 6 dB per oktav. Båda filtren av andra ordningen har en branthet på 12 dB per oktav. Värdena gäller långt in i spärrbandet. Vid delningsfrekvensen ligger nivån i varje gren cirka 3 dB under nivån i passbandet för både första ordningens filter och andra ordningens Butterworthfilter. För andra ordningens Linkwitz–Riley-filter är skillnaden cirka 6 dB per gren.

Ta till exempel ett Butterworthfilter av andra ordningen vid 2 500 Hz med ett baselement på 8 Ω och ett diskantelement på 6 Ω. Till basen behövs **0,7203 mH i serie och 5,627 µF parallellt**. Till diskanten behövs **7,503 µF i serie och 0,5402 mH parallellt**.

## Formler och praktiska begränsningar

Med vinkelfrekvensen `ω = 2πf` och belastningsresistansen `R` i respektive gren gäller för första ordningen `L = R/ω` för basen och `C = 1/(ωR)` för diskanten. För andra ordningen använder du `L = R/(ωQ)` och `C = Q/(ωR)` i varje gren. Använd `Q = 1/√2` för Butterworth och `Q = 0.5` för Linkwitz–Riley. Formlerna ger värden i henry och farad.

I ett idealt filter av andra ordningen är fasskillnaden mellan utgångarna 180° vid delningsfrekvensen. Med ett Linkwitz–Riley-filter av andra ordningen och tidsjusterade element är det vanligt att vända polariteten på ett av elementen. Rätt polaritet beror på elementens respons och placering. Kontrollera den rekommenderade lägsta delningsfrekvensen och brantheten för diskanten, komponenternas märkdata och belastningen på förstärkaren. Mät den färdiga högtalaren eftersom impedans, känslighet och spolresistans påverkar resultatet.

Använd [reaktanskalkylatorn](../reactance-calculator/) för att kontrollera en komponent vid en viss frekvens och [SPL-kalkylatorn för högtalare](../speaker-spl-calculator/) för att uppskatta ljudtrycksnivån på lyssningsplatsen.
