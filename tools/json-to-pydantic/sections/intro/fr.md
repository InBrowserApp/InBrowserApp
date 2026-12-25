## Générer des modèles Pydantic depuis une réponse JSON

Collez un objet ou tableau JSON, ou ouvrez un fichier local. Nommez le modèle racine, puis copiez le code ou téléchargez `models.py`. Le générateur fonctionne dans votre navigateur et inclut les imports pour Python 3.10+ et Pydantic v2.

Par exemple, nommez le modèle `User` et saisissez `{"userId":42,"active":true}`. La classe générée utilise un attribut Python nommé `user_id` tout en acceptant la clé d’origine grâce à un alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Avec Pydantic v2 installé, appelez `User.model_validate_json(text)` sur la chaîne JSON. Utilisez `user.model_dump(by_alias=True, exclude_unset=True)` sur l’instance obtenue pour conserver les clés d’origine et omettre les champs absents.

## Comment sont traités tableaux, champs manquants et null ?

Un tableau racine utilise `RootModel`. Le générateur examine tous les éléments et combine les champs des objets. Les modèles imbriqués apparaissent avant les classes qui les utilisent.

Si tous les objets contiennent `name` mais que certaines valeurs sont null, un champ comme `name: str | None` reste obligatoire. Si certains objets l’omettent, `name: str | None = None` permet son absence. Ces règles comptent pour valider les requêtes API avec FastAPI.

## Que vérifier avant d’utiliser le code ?

Les tableaux vides, champs uniquement null et types incompatibles peuvent produire `Any`. Les dates et URL restent des chaînes. Un exemple ne précise pas les clés garanties par l’API, les valeurs autorisées ou les contraintes à appliquer. Vérifiez les types et valeurs par défaut selon le contrat API. Pour une description indépendante du langage, essayez le [générateur JSON Schema](../json-schema-generator/).
