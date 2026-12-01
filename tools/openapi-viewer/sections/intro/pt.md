## Consulte a documentação OpenAPI a partir de um arquivo local

Abra um arquivo OpenAPI em YAML ou JSON, ou cole seu conteúdo e selecione **Ver documentação**. O visualizador transforma documentos OpenAPI 3.0 e 3.1 em uma referência com busca. Use a ferramenta para conferir um contrato de API durante o desenvolvimento, revisar uma especificação que você recebeu ou descobrir quais campos um endpoint aceita. O documento permanece no navegador.

## Veja o que um endpoint aceita e retorna

Escolha **Usar exemplo** e selecione `GET /books/{id}`. A seção **Parâmetros** indica que `id` é obrigatório no caminho. Em **Respostas**, expanda a resposta `200` e selecione `Book` para consultar o esquema reutilizável. Para ver uma operação de escrita, selecione `POST /books`. A seção **Corpo da requisição** mostra o tipo de conteúdo, o esquema e os exemplos incluídos na especificação.

## Abra uma especificação dividida em vários arquivos

O visualizador segue referências internas, como `#/components/schemas/Book`. Se uma referência apontar para outro arquivo ou uma URL, reúna os arquivos em um único documento OpenAPI e abra essa versão. As partes da especificação já presentes no documento continuam disponíveis.
