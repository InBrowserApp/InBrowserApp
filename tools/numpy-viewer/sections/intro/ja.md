## NPY・NPZ ファイルをオンラインで開く方法

NumPy の `.npy` または `.npz` ファイルを選択するかドロップします。NPY ファイルには 1 つの配列が保存され、NPZ ファイルは NPY 配列を含む ZIP アーカイブです。`numpy.savez_compressed` で作成されたアーカイブを含め、配列選択欄から NPZ 内の名前付き配列を切り替えられます。

## 配列の形状、データ型、値を確認

形状は各軸の長さを示します。例えば `[6, 4]` は 6 行 4 列を意味します。データ型（dtype）はファイルに保存された形式で表示されます。値のプレビューでデータを確認できます。インデックスは 0 から始まり、サンプルは指定された C または Fortran の保存順に表示されます。

## 対応する形式とデータ型

ビューアーは NPY 形式のバージョン 1、2、3 を読み込み、標準的な整数、浮動小数点数、複素数、真偽値、固定幅テキストをプレビューします。配列ヘッダーからは構造化配列や Python オブジェクト配列のメタデータも確認できます。値のプレビューはローカルで行われ、選択した配列の一部のみを使用します。pickle 化された Python オブジェクトは開きません。

[NumPy NPY 形式の仕様](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [NumPy NPZ アーカイブのドキュメント](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
