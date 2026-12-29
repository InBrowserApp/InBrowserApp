## Quel flux utiliser pour une valorisation DCF ?

Partez d’un flux de trésorerie disponible pour l’entreprise (FCFF) représentatif. Une estimation courante prend le résultat d’exploitation après impôt, ajoute les dotations aux amortissements et déduit les investissements ainsi que l’augmentation du besoin en fonds de roulement d’exploitation. Ce flux revient aux prêteurs et aux actionnaires. Un flux après intérêts ou remboursement de dette doit être ajusté avant son actualisation au [coût moyen pondéré du capital](../wacc-calculator/).

Utilisez une seule devise et la même échelle. Si les flux et la dette nette sont en millions, saisissez aussi le nombre d’actions en millions. Une trésorerie supérieure à la dette donne une dette nette négative.

## Comment les deux phases s’articulent-elles ?

Partez du FCFF de l’année de référence. Pour chaque année de prévision, multipliez le FCFF de l’année précédente par `1 + taux de croissance annuel`. Divisez chaque flux de fin d’année par `(1 + WACC)^année`. Pour les années suivantes, multipliez le dernier flux prévu par `1 + g` et divisez par `WACC − g`, où g est la croissance perpétuelle. La valeur terminale obtenue à la fin des prévisions est actualisée à aujourd’hui puis ajoutée à la valeur actualisée des prévisions.

Avec un FCFF annuel de 100, une croissance nulle et un taux de 10 %, les cinq premières années valent aujourd’hui 379,08 et les suivantes 620,92. La valeur d’entreprise est de 1 000. Après déduction d’une dette nette de 200, les 800 restants divisés par 40 actions donnent **20 par action**.

## Quelle est la sensibilité de l’estimation ?

Si seule la croissance perpétuelle passe à 2 %, l’estimation atteint environ **24,27 par action**. Quand la croissance se rapproche du WACC, une petite variation peut dominer le résultat. Testez plusieurs hypothèses. Ce modèle simplifié omet notamment les actions privilégiées et les participations minoritaires. Pour des flux de montants variables à intervalles réguliers, utilisez le [calculateur de VAN](../npv-calculator/).
