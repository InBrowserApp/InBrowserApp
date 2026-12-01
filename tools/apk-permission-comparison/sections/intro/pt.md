## Comparar permissões em dois ficheiros APK

Escolha a compilação anterior em **APK anterior** e a mais recente em **APK mais recente**. A ferramenta lê AndroidManifest.xml nos dois APKs e mostra os nomes dos pacotes e versões. Reveja permissões adicionadas e removidas, alterações às declarações existentes e o número das que não mudaram. Use **Trocar APKs** para inverter a comparação e **Copiar diferenças** para guardar um resumo em texto.

## Interpretar alterações às declarações de permissões Android

O relatório compara permissões pedidas com `<uses-permission>` e as suas variantes específicas de API. Uma permissão como `android.permission.CAMERA` surge como adicionada quando só o APK mais recente a pede. Uma permissão pode manter o nome mas alterar a declaração, por exemplo ao mudar o limite `maxSdkVersion` ou definir `usesPermissionFlags` como `neverForLocation`. A declaração específica `<uses-permission-sdk-23>` aplica-se a partir do nível de API 23 do Android.

## Usar a comparação para rever uma atualização Android

Use APKs da mesma aplicação para analisar uma atualização de versão. Os nomes dos pacotes e as versões ajudam a confirmar a seleção. O relatório mostra o que os manifestos dos APKs declaram. O Android determina as concessões efetivas consoante a versão do dispositivo, as políticas do sistema e as escolhas do utilizador. Os ficheiros são lidos no navegador sem instalar as aplicações.
