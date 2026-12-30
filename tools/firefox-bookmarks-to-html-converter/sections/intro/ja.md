## Firefoxのブックマークバックアップの場所

Firefoxで `about:support` を開き、プロファイルフォルダーを探します。`bookmarkbackups` を開き、ブックマークが消える前の日付の `.jsonlz4` ファイルをコピーします。ライブラリーから手動作成した `.json` バックアップも使えます。セッション復元ファイルにはタブが含まれ、ここでは使えません。

## バックアップ全体を復元せずにHTMLをインポート

バックアップを選択し、プレビューを確認してHTMLファイルをダウンロードします。Firefoxで「ブックマークを管理」を開き、「インポートとバックアップ」、続いて「HTML からインポート」を選びます。[HTMLのインポート](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file)はブックマークを追加し、重複が生じる場合があります。[バックアップの復元](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them)は既存のブックマークを置き換えます。

## HTMLに含まれるもの

プレビューには最大20件のブックマークが表示されます。HTMLファイルにはタイトルと有効な登録日時も保存されます。

変換ツールはHTTPとHTTPSのリンク、フォルダーの順序、重複を保持します。内部クエリーと認証情報を含むリンクはスキップします。タグ、アイコン、区切り線は移されません。変換はこのブラウザー内で行われます。URLには個人情報が含まれる場合があるため、両方のファイルを安全に保管してください。

書き出したリンクを表計算で確認するには[ブックマークをCSVに変換](../bookmarks-to-csv-converter/)を使えます。Chromiumプロファイルには [ChromeとEdgeの変換ツール](../chrome-bookmarks-to-html-converter/)を使ってください。
