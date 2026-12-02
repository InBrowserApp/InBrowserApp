## Calculer le gain d’un amplificateur opérationnel ou choisir la résistance de contre-réaction

Sélectionnez un amplificateur inverseur, un amplificateur non inverseur ou un suiveur de tension. Choisissez **Gain en boucle fermée** pour calculer le gain en tension à partir de deux résistances, ou **Résistance de contre-réaction** pour trouver la valeur qui donne le gain souhaité. Le schéma identifie la résistance d’entrée Rᵢₙ, la résistance de référence Rg et la résistance de contre-réaction Rf selon le montage. Le suiveur de tension relie directement la sortie à l’entrée inverseuse et a un gain unitaire.

L’amplificateur inverseur a un gain algébrique de −Rf/Rᵢₙ. Le gain de l’amplificateur non inverseur est de 1 + Rf/Rg. Par exemple, une résistance de référence de 10 kΩ et une résistance de contre-réaction de 90 kΩ donnent un gain non inverseur de 10 V/V. Avec une référence à 0 V, une entrée de 0,2 V donne alors une sortie idéale de 2 V.

## Régler la tension de référence et vérifier l’excursion de la sortie

Les montages à résistances utilisent la relation Vout = Vref + A × (Vin − Vref), où A désigne le gain algébrique. Dans le montage inverseur, Vref est reliée à l’entrée non inverseuse. Dans le montage non inverseur, Rg est reliée à Vref. Réglez la référence à 0 V pour un montage référencé à la masse, ou saisissez la tension de polarisation prévue.

Indiquez les limites inférieure et supérieure d’excursion de la sortie pour le composant et la charge prévus. Le calculateur affiche la tension de sortie idéale et applique la limite correspondante si cette tension sort de l’intervalle indiqué. Par exemple, si la sortie idéale est de 6 V et la limite supérieure de 4,5 V, la sortie limitée affiche 4,5 V. Consultez la fiche technique du composant pour connaître l’excursion de la sortie à votre tension d’alimentation et avec votre charge.

## Ce que couvre le modèle idéal

Le calculateur utilise une contre-réaction résistive idéale et les limites de sortie que vous fixez. La résistance de contre-réaction est calculée exactement à partir du gain souhaité avant l’arrondi à l’affichage. Si vous choisissez une résistance de valeur normalisée proche, saisissez-la dans le mode de calcul du gain pour vérifier le résultat. Vérifiez séparément la plage de tension d’entrée en mode commun, la tension de décalage, la bande passante, la vitesse maximale de variation de la sortie et le courant de sortie du composant réel.
