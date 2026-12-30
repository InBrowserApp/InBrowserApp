## バックアップを探す

Firefox の `about:support` からプロファイルフォルダーを開き、`bookmarkbackups` 内の `bookmarks-2026-04-15_120_example.jsonlz4` のようなファイルを探します。作業前にコピーしてください。手動バックアップの `.json` も使用できます。`recovery.jsonlz4` はタブのセッションファイルなので使えません。

## 変換とインポート

バックアップを選択またはドロップし、件数とプレビューを確認して HTML をダウンロードします。プレビューは最大 20 件ですが、対応するリンクは重複も含め、フォルダー階層とともにすべて保持されます。Firefox の **ブックマークを管理 → インポートとバックアップ → HTML からブックマークをインポート**を選択します。[HTML のインポート](https://support.mozilla.org/ja/kb/import-bookmarks-html-file)は追加ですが、[復元](https://support.mozilla.org/ja/kb/restore-bookmarks-from-backup-or-move-them)は現在のブックマークを置き換えます。再インポートすると重複することがあります。Chrome や Edge にもインポートできます。

## 保持される内容

フォルダー順、タイトル、HTTP・HTTPS アドレス、有効な Firefox 作成日時を保持します。区切り、内部検索、他の URL スキーム、認証情報を含むリンクは除外し、タグ、キーワード、アイコンは省略します。処理はローカルで行われます。アドレスに個人情報やアクセストークンが含まれる場合があるため、両ファイルを安全に保管してください。

表計算で確認するにはダウンロードした HTML を[ブックマークから CSV](../bookmarks-to-csv-converter/)に渡します。Chromium の `Bookmarks` または `Bookmarks.bak` には [Chrome ブックマークから HTML](../chrome-bookmarks-to-html-converter/)を使います。
