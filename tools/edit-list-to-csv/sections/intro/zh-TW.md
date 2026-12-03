## 製作後期剪輯清單

選擇 CMX 3600 EDL 或 Final Cut Pro FCPXML 檔案。如果使用 EDL，請選擇匯出該檔案時的專案影格率。確認預覽和略過的項目後，選擇 **下載 CSV**，即可將剪輯清單提供給調光、聲音後期或製片團隊。檔案會在瀏覽器中處理。

## 查看入點和出點

來源入點和出點標示素材中使用的範圍。時間軸入點和出點標示片段在剪輯中的位置。出點是最後一個影格結束的邊界，片段長度依時間軸計算。CSV 保留 EDL 的時間碼和捲軸名稱。對於 FCPXML，若檔案中的時間值依宣告的影格率可對齊至整個影格，CSV 會顯示影格時間碼，並在個別欄位保留精確的秒數。

## 支援哪些剪輯類型？

CMX 3600 的事件列會保留原本的剪輯代碼。Final Cut Pro 專案中直接參照素材的片段均可匯出，包括連接至支援的素材片段或空隙的片段。若無法辨識複合、多機位、同步或變速片段的素材與時間資訊，便會將這些片段列為略過項目。如果使用 FCPXML 套件，請開啟套件裡的 XML 檔案。交付時可用剪輯清單對照原專案核對。

[Adobe 的 EDL 匯出指南](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Apple 的 FCPXML 時間屬性參考](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
