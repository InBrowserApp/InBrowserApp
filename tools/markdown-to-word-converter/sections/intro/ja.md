## MarkdownをWordに変換する方法

エディターにMarkdownを貼り付けるか、**Markdownファイルを開く**を選んでUTF-8の `.md`、`.markdown`、`.mdown`、`.txt` ファイルを読み込みます。**DOCXをダウンロード**を選ぶ前にソースを編集できます。生成されたファイルをMicrosoft Word、LibreOffice Writer、Google Docsで開き、編集を続けられます。**サンプルを試す**では、リストと表を含む短いプロジェクトメモのMarkdownを確認できます。

## DOCXに保持される内容

Markdownの見出しはWordの見出しになるため、セクションごとの移動やWordでの目次作成に利用できます。リスト、引用、リンク、太字、斜体、フェンス付きコードブロック、GitHub形式の表は引き続き編集できます。例えば、`## 会議メモ`はレベル2の見出しに、`**対応事項**`は太字になります。ページレイアウトと文字の体裁はWordによって設定されます。

Base64形式のPNG、JPEG、GIF、BMP画像はDOCXに直接埋め込めます。相対パスまたは外部URLの画像は、Markdownの代替テキストがあればそれに置き換えられます。生のHTMLはテキストのまま残ります。Mermaid図やLaTeX数式などの拡張機能はソーステキストとして保持されます。

## MarkdownとWordを使う

変換ツールはブラウザー内でDOCXを作成します。テキストはローカルで処理され、外部画像のURLにはアクセスしません。[Markdown プレビューアー](../markdown-previewer/)でソースを確認したり、[DOCXからMarkdownへの変換ツール](../docx-to-markdown-converter/)で既存のWord文書を変換したりできます。
