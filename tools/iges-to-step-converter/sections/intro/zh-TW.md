## 將 IGES 模型轉換為 STEP

開啟 `.igs` 或 `.iges` 檔案，也可以選擇**試用 IGES 範例**。轉換開始時，轉換器會載入 Open CASCADE CAD 引擎並產生 `.step` 檔案，也稱為 STP。選擇**下載 STEP**，即可將檔案匯入 CAD 應用程式或傳送給使用 STEP 的人。模型會留在您的裝置上。

IGES 和 STEP 是用於在應用程式之間共用模型的中性 CAD 交換格式。STEP 以 CAD 幾何圖形儲存可傳輸的曲線、曲面、殼和實體。匯出主要保留幾何形狀和拓撲關係。原生 CAD 特徵歷程和 IGES 圖面標註仍保留在來源檔案中。

## 保留實際尺寸

轉換器會讀取 IGES 檔案宣告的長度單位，並以公釐寫入 STEP 座標。例如，寬 2 英吋的零件在匯出檔案中仍為 50.8 mm。包含開放曲面的 IGES 檔案可以匯出為曲面。成功傳輸的實體本體仍會保持為實體幾何圖形。

## 檢查轉換後的 STEP

使用 [STEP 檢視器](../step-viewer/)開啟下載的檔案，檢查形狀和整體尺寸。轉換前可使用 [IGES 檢視器](../iges-viewer/)檢查來源檔案。若需要用於網頁顯示的輕量模型，[STEP 轉 GLB 轉換器](../step-to-glb-converter/)可以將 STEP 轉換為網格。[Open CASCADE 資料交換文件](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
