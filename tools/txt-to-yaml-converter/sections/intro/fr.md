## Transformer une colonne de texte en liste YAML

Collez une colonne de noms, de codes produit ou de données de test, ou ouvrez un fichier TXT UTF-8. Le mode par défaut crée une séquence YAML avec une chaîne par ligne non vide. Il conserve l’ordre, les doublons et les espaces de chaque ligne, y compris à ses extrémités.

Par exemple, collez ces trois lignes.

```text
001
true
North: blue
```

Un lecteur YAML verra trois chaînes, équivalentes à `["001", "true", "North: blue"]`. Le convertisseur ajoute des guillemets si nécessaire pour conserver les zéros initiaux, garder `true` sous forme de texte et empêcher les deux-points de créer une clé. Vous pouvez copier le résultat dans un fichier de configuration ou le télécharger au format `.yaml`.

## Garder un message ou un modèle en un seul bloc

Choisissez l’option de chaîne unique pour un modèle d’e-mail, des notes de version ou un paragraphe. Toute l’entrée devient une seule valeur YAML. Les lignes vides et le saut de ligne final sont significatifs. Dans les deux modes, les fins de ligne Windows et celles des anciens Mac sont normalisées en LF.

## Que faire si mon texte contient déjà des clés ?

Cet outil traite chaque ligne comme une donnée. Il ne déduit pas de structure de configuration à partir de la ponctuation. Pour conserver les clés et valeurs existantes, utilisez le [convertisseur JSON en YAML](/fr/tools/json-to-yaml-converter/), le [convertisseur TOML en YAML](/fr/tools/toml-to-yaml-converter/) ou le [convertisseur .env](/fr/tools/env-converter/).
