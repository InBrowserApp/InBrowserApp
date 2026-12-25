## A versão atende aos requisitos de uma dependência do npm?

Informe o intervalo de uma dependência ou de uma dependência par (peer dependency) do arquivo `package.json`, sem as aspas. Cole uma versão completa por linha. Por exemplo, `^1.2.3` aceita `1.2.3` e `1.10.0`, mas exclui `2.0.0`. Entre essas três versões, a maior que atende ao intervalo é `1.10.0`.

O verificador usa a biblioteca node-semver do npm no navegador. Ele analisa apenas as versões que você informa, inclusive builds privados. Não consulta o registro do npm nem prevê qual versão será instalada com base no arquivo de bloqueio (lockfile). Ao copiar as versões aceitas, você mantém a ordem de entrada e os metadados de build. Se duas versões tiverem a mesma precedência, o verificador dá preferência à primeira da lista.

## Como interpretar o circunflexo, o til e os intervalos compostos

- **Circunflexo** permite alterações à direita do primeiro componente diferente de zero. Por exemplo, `^0.2.3` aceita `0.2.9`, mas exclui `0.3.0`.
- **Til** permite atualizações de correção quando a versão menor está especificada. O intervalo `~1.2.3` termina antes de `1.3.0`.
- **Espaços** combinam condições. Para atender ao intervalo `>=1.2.0 <2.0.0`, a versão precisa satisfazer as duas comparações. Para indicar alternativas, use `||`, como em `1.x || 3.x`.
- **Hífen** define um intervalo que inclui os dois limites quando ambos são versões completas, como em `1.2.3 - 2.0.0`. Use `*` para verificar todas as versões estáveis.

## Por que um pré-lançamento fica fora do intervalo?

O npm normalmente ignora pré-lançamentos. O intervalo `>=1.2.3-beta.1 <2.0.0` aceita `1.2.3-beta.2`, mas exclui `1.3.0-beta.1` porque a versão base é diferente. No intervalo expandido, um limite superior como `<2.0.0-0` exclui até o primeiro pré-lançamento da próxima versão maior.

Metadados de build como `+build.7` não afetam a precedência. Uma tag como `latest` não é uma versão. Para examinar um manifesto, abra o [Formatador JSON](/pt/tools/json-formatter/). Para comparar as dependências de dois inventários de software, use o [Comparador de SBOM](/pt/tools/sbom-diff/).
