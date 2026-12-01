## 如何檢查 Dockerfile

貼上 Dockerfile 或選擇 **開啟檔案**，再選擇 **檢查 Dockerfile**。選取一筆結果即可跳到對應的行與欄。按 **載入範例** 可開啟含有一個錯誤和一則警告的 Dockerfile，試用檢查流程。檢查會在你的瀏覽器中執行。

## 解讀錯誤和警告

錯誤會指出缺少 `FROM`、無法辨識指令或引數無效等問題。例如，`COPY` 需要來源和目的地。警告會指出 `MAINTAINER` 這類已棄用的指令，以及重複出現的 `CMD` 等指令。請在每個建置階段保留合適的 `CMD`，並用 `LABEL` 設定映像的中繼資料。如果收到選項警告，請確認哪個 Dockerfile 語法版本支援該選項。結果會同時顯示解析器的原始診斷訊息和本地化說明。

## 檢查多階段 Dockerfile

每個 `FROM` 都會開始一個建置階段。使用 `AS` 時，請為每個階段指定不同的名稱，讓 `COPY --from=build` 之類的參照能指向正確階段。工具會檢查你提供的文字中的指令和引數。Docker 還能解析這些指令所參照的具名建置上下文、基底映像與檔案。[Dockerfile 參考文件](https://docs.docker.com/reference/dockerfile/)

## 使用 Docker 檢查專案

在專案目錄執行 `docker build --check .`，即可讓 BuildKit 使用該專案的建置上下文與 Dockerfile 語法版本進行檢查。若 Dockerfile 使用其他檔名，請執行 `docker build --check -f Dockerfile.dev .`。這可以找出與建置上下文有關的問題，例如來源檔案遭 `.dockerignore` 排除。[Docker 建置檢查](https://docs.docker.com/build/checks/)
