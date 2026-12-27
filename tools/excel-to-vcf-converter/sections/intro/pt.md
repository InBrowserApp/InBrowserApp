## Transformar uma lista do Excel em contactos telefónicos

Abra um livro XLSX ou XLS e escolha uma folha. Use uma linha por pessoa. O conversor lê as linhas não vazias da folha visível selecionada, incluindo linhas filtradas ou ocultas. Remova as linhas a excluir antes de abrir o ficheiro. O processamento decorre no navegador.

Se a primeira linha contiver etiquetas, mantenha a opção de cabeçalho ativa. Verifique as colunas sugeridas e associe os cabeçalhos personalizados. As letras das colunas distinguem etiquetas repetidas. Para uma lista sem cabeçalhos, desative a opção para incluir o primeiro contacto.

## Verificar nomes e números de telefone

Por exemplo, associe a coluna `Client` ao nome completo e `Mobile` ao telefone. Uma linha com `Alex Rivera` e `+1 202 555 0142` torna-se um contacto. Se o nome completo estiver vazio, o conversor usa o nome próprio e o apelido em conjunto e, na sua falta, a empresa, o telefone ou o email, por esta ordem. As linhas sem identificador são contadas como ignoradas.

Guarde os números como texto para preservar os indicativos de país e os zeros iniciais. O conversor pode manter zeros de um formato de apresentação guardado, mas não pode recuperar algarismos que o Excel já tenha removido ou arredondado. Recalcule as fórmulas e guarde o livro antes da conversão.

## Importar o ficheiro VCF

Transfira um ficheiro vCard 3.0 em UTF-8 para a folha selecionada. Abra o VCF na aplicação de contactos ou selecione-o em «Importar» no Contactos do Google. O conversor exporta um número de telefone e um endereço de email por contacto. Importar a mesma lista duas vezes pode criar duplicados.

Para uma lista CSV, use o [conversor de vCard e CSV](../vcard-csv-converter/). Para separar os cartões em ficheiros individuais, use o [divisor de VCF](../vcf-splitter/).
