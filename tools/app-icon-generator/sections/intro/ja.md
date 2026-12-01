## 1 枚の画像からアプリアイコンを作る

PNG、JPG、WebP の静止画を開きます。1024 × 1024 ピクセル程度の正方形の画像を使うと、iOS アイコンの細部まできれいに仕上がります。絵柄の周囲に透過部分のある PNG を使うと、背景を調整しやすくなります。iOS と Android のプレビューを見比べながら、背景色と絵柄の大きさを調整できます。画像全体は、縦横比を維持したまま中央に配置されます。プレビューの角丸や円形は、各プラットフォームがマスクを適用したときの見え方の目安です。

## iOS アイコンを Xcode に追加する

ZIP 内の `ios/AppIcon.appiconset` フォルダには、不透明な 1024 × 1024 の PNG と `Contents.json` が入っています。フォルダをターゲットの `Assets.xcassets` にコピーし、アプリのアイコンセットとして AppIcon を選択します。Xcode はこの 1 枚の画像からデバイスごとのサイズを生成します。ダウンロードには、アセットカタログ用のデフォルトアイコンが含まれます。レイヤーを持つ Liquid Glass アイコンを別途作る場合は、Icon Composer を使用します。[Apple の Xcode アセットカタログガイド](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## ランチャー アイコンを Android Studio に追加する

対応するフォルダ内に同じリソース名のランチャー アイコン ファイルがある場合は、WebP など拡張子が異なるものも削除します。`android/res` の内容をアプリモジュールの `src/main/res` フォルダにコピーします。ZIP には、5 種類の画面密度に対応するリソース、以前のデバイス向けの正方形と円形のランチャー アイコン、Android 8 以降のアダプティブ アイコン用の前景と背景のリソースが入っています。絵柄は中央のセーフゾーンに収まるため、ランチャーごとにマスクの形が違っても表示されます。元画像に透過部分があれば、アダプティブ アイコンの前景を通して選んだ背景が見えます。アプリのマニフェストには `@mipmap/ic_launcher` を指定し、プロジェクトで円形アイコンを指定する場合は `@mipmap/ic_launcher_round` を使います。[Android のアダプティブ アイコンガイド](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Google Play ストア掲載用のアイコンをアップロードする

Play Console のストア掲載情報には `google-play/icon-512.png` を使用します。選んだ背景を含む 512 × 512 の PNG で、マスクは適用されていません。角丸は Google Play が適用します。ZIP はブラウザー内で作成され、そのままダウンロードできます。[Google Play のアイコン仕様](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
