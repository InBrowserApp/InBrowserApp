## Quelle est la chute de pression dans une conduite ?

Indiquez le débit volumique connu, le diamètre intérieur réel et la longueur du tronçon droit. La rugosité absolue s’exprime en unités de longueur. Le diamètre nominal peut différer du diamètre intérieur. La corrosion et les dépôts peuvent rendre la paroi plus rugueuse. Pour une paroi hydrauliquement lisse, saisissez zéro.

Par exemple, de l’eau à 20 °C circule à 60 L/min dans un tuyau de 10 m de long, de diamètre intérieur 25 mm et de rugosité 0,0015 mm. La vitesse moyenne atteint environ 2,04 m/s. La chute de pression de **17,43 kPa** correspond à **1,78 m** de colonne d’eau. À débit identique, doubler la longueur double la perte de charge.

## Formule de Darcy-Weisbach

Divisez le débit par la section de passage pour obtenir la vitesse v. La chute de pression en pascals vaut `Δp = f × (L/D) × ρv²/2`, avec la longueur L et le diamètre D en mètres, la masse volumique ρ en kg/m³ et la vitesse v en m/s. Divisez cette pression par ρ puis par 9,80665 m/s² pour obtenir la perte de charge en mètres de colonne du liquide considéré.

Le [nombre de Reynolds](/fr/tools/reynolds-number-calculator/) se calcule par `Re = ρvD/μ`. Divisez la viscosité dynamique μ en mPa·s par 1 000 pour la convertir en Pa·s. L’exemple utilise 998,2 kg/m³ et 1,002 mPa·s pour l’eau. Adaptez ces deux valeurs si vous changez de liquide ou de température.

- En dessous de 2 300, le coefficient de frottement de Darcy vaut `64/Re`.
- Entre 2 300 et 4 000 inclus, des perturbations peuvent modifier le régime. Le calculateur ne donne donc pas de perte de charge.
- Au-dessus de 4 000, le calculateur résout l’équation de Colebrook à partir de Re et du rapport entre rugosité et diamètre. Le coefficient de Darcy vaut quatre fois celui de Fanning.

## Les coudes et le dénivelé sont-ils inclus ?

Le calcul suppose un écoulement permanent et pleinement développé d’un liquide newtonien dans une conduite circulaire pleine de diamètre constant. La rugosité relative est ici limitée à 5 %. Ajoutez séparément les pertes singulières des vannes et raccords. Pour le dénivelé, utilisez le [calculateur de pression hydrostatique](/fr/tools/hydrostatic-pressure-calculator/). Si vous connaissez la vitesse, déterminez le débit avec le [calculateur de débit en conduite](/fr/tools/pipe-flow-rate-calculator/).
