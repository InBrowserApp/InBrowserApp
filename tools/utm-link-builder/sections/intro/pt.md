## Crie um link de campanha com parâmetros UTM

Cole a URL de destino e preencha os dados da campanha. Use **Copiar URL** para adicionar o link gerado a uma newsletter, um anúncio ou uma publicação em redes sociais. Escolha **Usar exemplo** para ver um link que já tem um parâmetro de consulta e um fragmento de página.

## Escolha os parâmetros da campanha

O Google Analytics recomenda `utm_source` para indicar a origem da visita, `utm_medium` para a mídia ou o canal e `utm_campaign` para o nome da campanha. Para uma newsletter, você pode usar `newsletter`, `email` e `spring_launch`. Adicione um ID da campanha ou uma plataforma de origem quando seus relatórios usarem esses dados. Use `utm_term` para uma palavra-chave paga e `utm_content` para distinguir links ou variações de um criativo. [Orientações do Google Analytics sobre URLs de campanha](https://support.google.com/analytics/answer/10917952)

## Mantenha os parâmetros de consulta e fragmentos existentes

O gerador substitui um parâmetro UTM quando você preenche o campo correspondente. Campos em branco preservam os parâmetros existentes. Por exemplo, em uma URL que termina em `?category=shoes#featured`, o gerador mantém a categoria e o fragmento ao adicionar os parâmetros de campanha. Espaços e caracteres fora do conjunto ASCII são codificados no link gerado.

## Mantenha a consistência dos nomes de campanha

O Analytics pode registrar `Newsletter` e `newsletter` como valores diferentes. Use a mesma grafia e capitalização em todos os links. Para comparar diferentes posições de um link na mesma campanha, mantenha o nome da campanha e varie o valor do conteúdo, como `header_button` e `footer_link`.
