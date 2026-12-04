## 如何在線上開啟 NPY 或 NPZ 檔案

選擇或拖放 NumPy `.npy` 或 `.npz` 檔案。NPY 檔案儲存一個陣列，NPZ 檔案則是包含 NPY 陣列的 ZIP 壓縮檔。使用陣列選單可切換 NPZ 檔案中具名的陣列，包括由 `numpy.savez_compressed` 建立的壓縮檔。

## 檢查陣列形狀、資料型別和數值

形狀列出每個軸的長度。例如，`[6, 4]` 表示六列四欄。資料型別（dtype）會依檔案中儲存的內容顯示。使用數值預覽抽查資料，索引從零開始，範例依指定的 C 或 Fortran 儲存順序排列。

## 支援的格式和資料型別

檢視器可讀取 NPY 格式版本 1、2 和 3，並預覽標準整數、浮點數、複數、布林值和固定長度文字。陣列標頭也提供結構化陣列和 Python 物件陣列的中繼資料。數值預覽在本機執行，僅使用所選陣列中受限的一部分。經 pickle 序列化的 Python 物件不會開啟。

[NumPy NPY 格式規格](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [NumPy NPZ 壓縮檔說明](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
