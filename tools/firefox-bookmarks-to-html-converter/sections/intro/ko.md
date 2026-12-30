## Firefox 북마크 백업 찾기

Firefox에서 `about:support`를 열어 프로필 폴더를 찾습니다. `bookmarkbackups`를 열고 북마크가 사라지기 전 날짜의 `.jsonlz4` 파일을 복사하세요. 라이브러리에서 수동으로 만든 `.json` 백업도 사용할 수 있습니다. 세션 복구 파일에는 탭이 들어 있어 여기서 사용할 수 없습니다.

## 전체 백업을 복원하지 않고 HTML 가져오기

백업을 선택하고 미리보기를 확인한 뒤 HTML 파일을 다운로드하세요. Firefox에서 ‘북마크 관리’를 열고 ‘가져오기 및 백업’, ‘HTML에서 북마크 가져오기’를 차례로 선택합니다. [HTML 가져오기](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file)는 북마크를 추가하며 중복이 생길 수 있습니다. [백업 복원](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them)은 기존 북마크를 대체합니다.

## HTML에 포함되는 내용

미리보기에는 북마크가 최대 20개까지 표시됩니다. HTML 파일에는 제목과 유효한 추가 날짜도 저장됩니다.

변환기는 HTTP 및 HTTPS 링크, 폴더 순서와 중복 항목을 유지합니다. 내부 쿼리와 로그인 정보가 포함된 링크는 건너뜁니다. 태그, 아이콘과 구분선은 옮기지 않습니다. 변환은 이 브라우저에서 이루어집니다. URL에 개인 정보가 포함될 수 있으므로 두 파일을 안전하게 보관하세요.

[북마크 CSV 변환기](../bookmarks-to-csv-converter/)로 내보낸 링크를 스프레드시트에서 확인하세요. Chromium 프로필에는 [Chrome 및 Edge 변환기](../chrome-bookmarks-to-html-converter/)를 사용하세요.
