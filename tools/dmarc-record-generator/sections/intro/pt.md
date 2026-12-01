## Gere um registro TXT de DMARC

Digite o domínio usado nos endereços do campo From dos seus e-mails, escolha uma política e adicione as caixas de e-mail que devem receber os relatórios agregados. O gerador atualiza o registro DNS à medida que você preenche os campos. Copie o nome e o valor separadamente para um registro TXT no seu provedor de DNS. Para `example.com`, o nome completo é `_dmarc.example.com`. Se o provedor acrescentar o nome da zona, omita esse sufixo. Por exemplo, o nome relativo de `_dmarc.news.example.com` na zona `example.com` é `_dmarc.news`. Se já houver um registro DMARC publicado, atualize-o.

## Escolha uma política de DMARC

Comece com `p=none` quando precisar identificar quais remetentes passam na verificação do DMARC. Ao informar um endereço para relatórios agregados, o gerador inclui a tag `rua`. O exemplo pede o envio de relatórios sem solicitar quarentena ou rejeição.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Consulte seus relatórios e verifique se remetentes legítimos passam no DMARC com SPF ou DKIM alinhados. `p=quarantine` solicita aos servidores de destino que tratem como suspeitas as mensagens que falham na verificação. `p=reject` pede a rejeição dessas mensagens e costuma ser adequado para domínios com controle rigoroso dos envios. Use essa política somente quando as mensagens legítimas tiverem assinaturas DKIM alinhadas. Os servidores de destino aplicam suas próprias políticas de entrega. Use as configurações avançadas para definir outra política para subdomínios ou exigir uma correspondência exata de domínio no alinhamento DKIM ou SPF.

## Publique e verifique o registro

Salve o registro TXT no seu provedor de DNS e consulte o nome completo quando a alteração tiver se propagado. Se o provedor impuser um limite de 255 bytes por cadeia de caracteres, divida os valores mais longos em várias cadeias entre aspas no mesmo registro TXT. Se um endereço para relatórios agregados estiver no domínio de outra organização, talvez o domínio de destino precise autorizar o recebimento dos relatórios. O gerador cria o registro no navegador. A publicação, a verificação de DNS e o recebimento dos relatórios ocorrem pelos seus provedores de DNS e e-mail. Consulte a [RFC 9989 sobre a política DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) e a [RFC 9990 sobre relatórios agregados](https://www.rfc-editor.org/rfc/rfc9990.html).
