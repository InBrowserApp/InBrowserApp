## Generar un struct de Go desde JSON

Pega un objeto o matriz JSON, o abre un archivo local. Elige un nombre de tipo exportado como `User`. Copia la declaración en tu paquete o descarga un archivo fuente Go completo y ajusta el nombre del paquete. El procesamiento permanece en tu navegador.

Por ejemplo, `{"user_id":42,"active":true}` genera estos campos. Las etiquetas conservan las claves JSON originales cuando Go lee los datos.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## ¿Cómo se gestionan matrices y campos ausentes?

El generador examina todos los elementos de matriz y combina los campos de objeto. Los objetos anidados usan structs en línea. Un campo ausente o a veces null recibe un puntero si se conoce su tipo. Los campos ausentes también reciben `omitempty`. Al decodificar en un struct nuevo, tanto los valores ausentes como null pueden convertirse en nil.

Los números usan `json.Number` para conservar la precisión de identificadores grandes. Importa `encoding/json` y llama a `Int64()` o `Float64()` según sea necesario, comprobando el error. Las cadenas, incluidas las fechas, siguen siendo cadenas.

## ¿Qué debo revisar?

Las matrices vacías, tipos mixtos y muestras solo con null dejan algunos tipos desconocidos, por lo que el código usa `any` (Go 1.18 o posterior). Los objetos con claves que no pueden representarse como etiquetas, por ejemplo con comas, usan `map[string]any`. Para números dentro de `any`, usa `Decoder.UseNumber()` para evitar el redondeo.

Revisa los tipos inferidos frente al contrato de tu API. Una muestra no garantiza qué campos son obligatorios. Usa el [generador de JSON Schema](/es/tools/json-schema-generator/) para explorar un esquema.
