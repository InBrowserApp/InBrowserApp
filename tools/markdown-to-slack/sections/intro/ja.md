## Slack アプリの通知を書式設定する

リリースノート、課題、レポートの Markdown を貼り付けます。対応する Slack API フィールドに使う mrkdwn テキストをコピーするか、**Section JSON** を選んで単一の Block Kit section を取得します。そのオブジェクトをペイロードの `blocks` 配列に追加してください。変換はローカルで実行され、メッセージの投稿やリンクの表示は行いません。

Slack では場所によって異なる形式が使われます。メッセージ入力欄では API の構文がそのまま表示されることがあります。アプリがすでに [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/) を使っている場合は、標準の Markdown を直接受け付けます。

## mrkdwn では何が変わりますか？

- `**Ready**` は `*Ready*` になります。見出しは太字の行になり、斜体はアンダースコア、取り消し線は両側のチルダ 1 文字で表されます。
- `[Docs](https://example.org/guide)` は `<https://example.org/guide|Docs>` になります。HTTP、HTTPS、mailto リンクは Slack の構文を使います。相対リンクをクリック可能にするには絶対 URL が必要です。
- リストには箇条書き、数字、タスク記号を使います。表はコードブロック内のプレーンテキストになります。画像には代替テキストとリンクを使います。生の HTML はテキストとして表示されます。

`<@U123>` のようなテキストが手動のメンションにならないよう、変換器は文字どおりの `&`、`<`、`>` をエスケープします。Slack には Markdown のすべての機能に完全に対応するものはありません。送信前に、入れ子の強調、文字どおりの書式文字、バッククォートを含むコードを確認してください。

## section の長さの上限は？

[section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) が受け付けるテキストは最大 3,000 文字です。カウンターは JSON エンコード前の変換済み mrkdwn を、エスケープシーケンスも含めて数えます。JSON オプションは自動解析を制限するため `verbatim` を `true` に設定します。詳しくは [Slack のテキスト書式](https://docs.slack.dev/messaging/formatting-message-text/)を参照してください。

長いメッセージは段落の境界で Markdown を分割してください。プレーンテキストが必要なら [Markdown テキスト変換](/ja/tools/markdown-to-text-converter/)を使うか、[Markdown プレビュー](/ja/tools/markdown-previewer/)でソースを確認できます。
