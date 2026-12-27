## Convertir JSON en dict ou liste Python

Collez un objet ou un tableau JSON, ou ouvrez un fichier JSON UTF-8. Le convertisseur fonctionne localement dans votre navigateur. Copiez l’expression dans un notebook, un jeu de données de test ou un script. Le téléchargement crée `data.py` avec la même valeur affectée à la variable `data`. Vérifiez le contenu avant de partager le fichier, car il contient les données d’origine.

Par exemple, `{"id":"007","active":true,"tags":[null,"false"]}` devient ce dictionnaire Python.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

Les objets JSON deviennent des dictionnaires et les tableaux deviennent des listes. Le convertisseur conserve l’ordre des clés, les objets vides et les listes vides. Il transforme `true`, `false` et `null` en `True`, `False` et `None` uniquement lorsqu’il s’agit de valeurs en dehors des chaînes. Une clé comme `"12"` reste une chaîne.

## Quand utiliser json.loads à la place

Pour une réponse d’API qui change à l’exécution, utilisez `json.loads(text)` après `import json`. Pour un fichier ouvert, utilisez `json.load(file)`. Un littéral Python est utile pour un exemple fixe que vous pouvez modifier sans analyser le JSON à chaque fois. Pour les modèles typés et la validation, utilisez [JSON vers Pydantic](../json-to-pydantic/).

## Grands nombres et entrées invalides

Les chiffres des entiers sont copiés directement. Un identifiant comme `9007199254740993` conserve sa valeur exacte. Le convertisseur limite les littéraux entiers à 4 300 chiffres, conformément à la limite par défaut de conversion décimale de Python. Les nombres avec un point décimal ou un exposant deviennent des float Python et peuvent être arrondis. Placez les identifiants avec des zéros initiaux entre guillemets.

Les clés d’objet en double sont refusées pour éviter de perdre une valeur. Supprimez les commentaires et les virgules finales, et entourez les clés de guillemets doubles. Vous pouvez examiner une entrée mal formée avec [JSON Repair](../json-repair/). Le convertisseur accepte jusqu’à 256 KiB, 32 conteneurs imbriqués et 20 000 membres d’objet et éléments de tableau au total.
