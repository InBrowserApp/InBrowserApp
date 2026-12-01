## Prepare ícones de app a partir de uma imagem

Abra uma imagem estática em PNG, JPG ou WebP. Uma imagem quadrada de cerca de 1024 × 1024 pixels deixa o ícone do iOS mais detalhado. Um PNG com espaço transparente ao redor da arte dá mais controle sobre o fundo. Escolha a cor de fundo e ajuste o tamanho da arte ao comparar as prévias do iOS e do Android. A ferramenta centraliza a imagem inteira e mantém suas proporções. As formas arredondadas das prévias simulam as máscaras de ícones de cada plataforma.

## Adicione o ícone do iOS ao Xcode

O ZIP traz a pasta `ios/AppIcon.appiconset` com um PNG opaco de 1024 × 1024 e o arquivo `Contents.json`. Copie a pasta para `Assets.xcassets` do seu target e selecione AppIcon como conjunto de ícones do app. O Xcode gera os tamanhos dos dispositivos a partir dessa imagem. O pacote fornece o ícone padrão para um catálogo de recursos. Use o Icon Composer para criar à parte um ícone Liquid Glass com várias camadas. [Guia da Apple sobre ícones de apps no Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Adicione os ícones do iniciador ao Android Studio

Nas pastas correspondentes, remova os arquivos de ícones do iniciador que já tenham o mesmo nome base, mesmo que usem outra extensão, como WebP. Copie o conteúdo de `android/res` para a pasta `src/main/res` do módulo do app. O ZIP inclui cinco densidades, ícones quadrados e redondos para dispositivos mais antigos e recursos separados de primeiro plano e plano de fundo para ícones adaptáveis a partir do Android 8. A ferramenta ajusta a arte à área segura central para que ela apareça com diferentes máscaras do iniciador. As áreas transparentes da imagem de origem deixam aparecer o fundo escolhido por trás do primeiro plano adaptável. No manifesto do app, use `@mipmap/ic_launcher` e, se o projeto definir um ícone redondo, `@mipmap/ic_launcher_round`. [Guia do Android sobre ícones adaptáveis](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Envie o ícone para a ficha do Google Play

Use `google-play/icon-512.png` na ficha do app na Play Console. É um PNG de 512 × 512 com o fundo escolhido e os cantos preservados. O Google Play aplica seu próprio arredondamento. A ferramenta gera e baixa o ZIP no navegador. [Especificações de ícones do Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
