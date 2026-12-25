## ¿Cumple una versión los requisitos de una dependencia de npm?

Introduce el rango de una dependencia o de una dependencia de tipo _peer_ tal como aparece en `package.json`, sin las comillas que lo delimitan. Pega una versión completa por línea. Por ejemplo, `^1.2.3` admite `1.2.3` y `1.10.0`, pero excluye `2.0.0`. De esas tres versiones, la más alta que cumple el rango es `1.10.0`.

El comprobador usa la biblioteca node-semver de npm en tu navegador. Solo comprueba las versiones que introduces, incluidas las compilaciones privadas. No consulta el registro ni predice qué versión se instalará según el archivo de bloqueo. Al copiar las coincidencias, se conservan el orden original y los metadatos de compilación. Si dos versiones tienen la misma precedencia, se elige la primera.

## Cómo interpretar los rangos con acento circunflejo, virgulilla y operadores combinados

- **Acento circunflejo.** Permite cambios a la derecha del primer componente distinto de cero. Por ejemplo, `^0.2.3` admite `0.2.9`, pero excluye `0.3.0`.
- **Virgulilla.** Permite actualizaciones de parche cuando se especifica la versión menor. El rango `~1.2.3` termina justo antes de `1.3.0`.
- **Espacios.** Combinan condiciones. El rango `>=1.2.0 <2.0.0` exige que se cumplan ambas comparaciones. Para indicar alternativas, usa `||`, como en `1.x || 3.x`.
- **Guion.** Si se especifican dos versiones completas, el rango incluye ambos extremos, como en `1.2.3 - 2.0.0`. Usa `*` para comprobar todas las versiones estables.

## ¿Por qué se excluye un prelanzamiento?

Por lo general, npm omite los prelanzamientos. El rango `>=1.2.3-beta.1 <2.0.0` admite `1.2.3-beta.2`, pero excluye `1.3.0-beta.1` porque su versión base es distinta. Un límite superior como `<2.0.0-0` en el rango expandido excluye incluso el primer prelanzamiento de la siguiente versión mayor.

Los metadatos de compilación, como `+build.7`, no afectan a la precedencia. Una etiqueta como `latest` no es una versión. Para revisar un manifiesto, abre el [Formateador JSON](/es/tools/json-formatter/). Para comparar las dependencias de dos inventarios de software, usa el [Comparador de SBOM](/es/tools/sbom-diff/).
