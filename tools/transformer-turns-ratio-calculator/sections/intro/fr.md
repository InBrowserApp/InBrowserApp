## Comment calculer le rapport de spires ?

Dans un transformateur idéal, le rapport des nombres de spires est égal à celui des tensions alternatives. Utilisez les tensions efficaces aux bornes de chaque enroulement. Le calculateur indique toujours **le primaire en premier, puis le secondaire**.

**Np / Ns = Vp / Vs**

N désigne le nombre de spires et V la tension. Les indices p et s correspondent au primaire et au secondaire. Avec un rapport de **4:1**, la tension est divisée par quatre. Avec **1:4**, elle est multipliée par quatre. Un rapport de **1:1** conserve la même tension dans le modèle idéal.

## Déterminer la tension ou le nombre de spires au secondaire

- Avec **200 spires au primaire** et **50 au secondaire**, le rapport vaut **4:1**. Pour **24 V** au primaire, la tension secondaire vaut 24 × 50 / 200 = **6 V**.
- Pour obtenir **5 V** à partir de **24 V** avec **200 spires au primaire**, il faudrait 200 × 5 / 24 ≈ **41,67 spires** au secondaire. En arrondissant à **42 spires**, on obtient 24 × 42 / 200 = **5,04 V**.

Si seul le rapport vous intéresse, laissez le champ facultatif vide. Le nombre de spires est arrondi à l’entier strictement positif le plus proche, à l’entier supérieur en cas d’égalité.

## Pourquoi la tension mesurée peut-elle être différente ?

La résistance des enroulements et la réactance de fuite influencent la tension en charge. Ce calcul ne détermine ni la tension de fonctionnement sûre, ni le courant nominal, ni les dimensions du noyau ou l’isolation requise. Pour un circuit résistif en courant continu, utilisez le [calculateur de pont diviseur de tension](/fr/tools/voltage-divider-calculator/).
