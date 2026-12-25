## Generar modelos Pydantic desde una respuesta JSON

Pega un objeto o matriz JSON, o abre un archivo local. Nombra el modelo raíz y copia el código o descarga `models.py`. El generador funciona en el navegador e incluye las importaciones para Python 3.10+ y Pydantic v2.

Por ejemplo, llama al modelo `User` e introduce `{"userId":42,"active":true}`. La clase generada usa un atributo Python llamado `user_id` y acepta la clave original mediante un alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Con Pydantic v2 instalado, llama a `User.model_validate_json(text)` sobre la cadena JSON. Usa `user.model_dump(by_alias=True, exclude_unset=True)` en la instancia resultante para conservar las claves originales y omitir campos ausentes.

## ¿Cómo se gestionan matrices, campos ausentes y null?

Una matriz raíz usa `RootModel`. El generador examina todos los elementos y combina campos de los objetos. Los modelos anidados aparecen antes de las clases que los usan.

Si todos los objetos contienen `name` pero algunos valores son null, un campo como `name: str | None` sigue siendo obligatorio. Si algunos objetos lo omiten, `name: str | None = None` permite dejarlo fuera. Estas reglas importan al validar solicitudes API con FastAPI.

## ¿Qué debo revisar antes de usar el código?

Las matrices vacías, campos solo con null y tipos incompatibles pueden producir `Any`. Las fechas y URL siguen siendo cadenas. Una muestra no indica qué claves garantiza la API, qué valores se permiten ni qué restricciones aplicar. Revisa tipos y valores predeterminados frente al contrato de la API. Para una descripción independiente del lenguaje, prueba el [generador de JSON Schema](../json-schema-generator/).
