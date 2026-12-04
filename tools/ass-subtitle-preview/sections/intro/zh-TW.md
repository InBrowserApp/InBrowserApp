## 開啟影片與樣式字幕

選擇影片和相符的 `.ass` 或 `.ssa` 檔案，或將它們拖入檢視器。影片使用瀏覽器內建的播放功能，因此支援的格式與編解碼器取決於瀏覽器。**試用範例**會開啟 Big Buck Bunny 預告片的一小段片段及範例字幕軌。你的檔案會保留在瀏覽器中。

## 檢查時間、位置與效果

播放影片或在時間軸上跳轉，查看特定時間的字幕。預覽使用 libass 呈現 Advanced SubStation Alpha 和 SubStation Alpha 樣式，包括對齊、位置、外框、陰影、移動及淡入淡出。請在畫面明亮和昏暗的部分都檢查字幕文字。[ASS 格式指南](https://github.com/libass/libass/wiki/ASS-File-Format-Guide)

## 配合字幕檔案使用的字型

選擇**新增字型**，開啟字幕使用的本機 `.ttf`、`.otf`、`.woff` 或 `.woff2` 檔案。呈現器也可使用內嵌於字幕檔案的字型。如果所需字型無法使用，呈現器會使用替代字型，這可能改變換行和位置。如果較舊的字幕顯示亂碼，請變更**字幕編碼**以符合原始檔案。[JASSUB 字型處理方式](https://github.com/ThaUnknown/jassub#understanding-font-management)
