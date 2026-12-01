## Validar um documento XML com um esquema XSD

Cole o documento XML e a definição principal do esquema XML (XSD) ou abra os arquivos em UTF-8 do seu dispositivo. Selecione **Validar XML** para verificar se os elementos, atributos, tipos de dados e espaços de nomes atendem ao esquema. A validação acontece no navegador.

## Ler os erros de validação

Os resultados distinguem um documento XML malformado, um esquema que não pode ser carregado e um documento que viola uma regra do esquema. Quando disponíveis, use o número da linha e o caminho XML para localizar o elemento afetado. Carregue o exemplo e troque `49.50` por `unknown` para ver o que acontece quando o esquema espera um número decimal.

## Incluir e importar outros esquemas

O validador aceita XSD 1.0. Se o esquema principal fizer referência a outro arquivo por meio de `xs:include` ou `xs:import`, expanda **Esquemas incluídos ou importados** e adicione os arquivos indicados. No esquema, use nomes de arquivo relativos, como `types.xsd`, para apontar para arquivos na mesma pasta. O validador resolve essas referências usando os arquivos que você adicionar.
