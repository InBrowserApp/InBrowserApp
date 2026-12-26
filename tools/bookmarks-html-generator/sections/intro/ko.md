## URL 목록을 브라우저 북마크로 변환

한 줄에 완전한 웹 주소 하나를 붙여넣거나 UTF-8 TXT, CSV 또는 TSV 파일을 여세요. 단순 목록에서는 각 URL이 북마크 제목이 됩니다. 링크에 이름을 붙이고 폴더로 정리하려면 Excel 또는 Google Sheets에서 머리글 행을 포함한 표를 복사하세요.

### CSV를 폴더가 있는 북마크로 변환

열 이름 `URL`, `Title`, `Folder`를 원하는 순서로 사용하세요. `URL`만 필수입니다. 열은 쉼표, 세미콜론 또는 탭으로 구분합니다. 쉼표로 구분된 파일에서 쉼표가 포함된 제목은 큰따옴표로 감싸세요.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Work 폴더 안에 News와 가이드가 들어 있는 Reading 하위 폴더가 만들어집니다. 폴더 이름 사이에 `/`를 사용하며 최대 20단계까지 지정할 수 있습니다. 폴더를 비워 두면 최상위 북마크가 됩니다. 같은 경로는 폴더를 공유합니다. 같은 자료를 여러 폴더에 넣을 수 있도록 중복 URL도 유지됩니다.

### 다운로드한 HTML 파일 가져오기

`bookmarks.html`을 다운로드하기 전에 건너뛴 레코드를 확인하세요. 로그인 정보가 포함되지 않은 완전한 HTTP 및 HTTPS URL만 허용됩니다. 미리보기에는 최대 50개가 표시되며 다운로드 파일에는 허용된 모든 북마크가 Netscape Bookmarks HTML 형식으로 포함됩니다.

데스크톱 Chrome 또는 Edge에서 북마크 또는 즐겨찾기 관리자를 열고 HTML 파일에서 가져오는 옵션을 선택하세요. Firefox에서는 북마크 관리 화면을 열고 가져오기 및 백업에서 HTML 파일로부터 북마크 가져오기를 선택하세요. 파일을 다시 가져오면 중복이 생길 수 있습니다.

메모에서 주소를 모으려면 [텍스트에서 URL을 추출](/ko/tools/url-extractor/)하세요. 가져오기 전에 표를 확인하려면 [CSV 편집기](/ko/tools/csv-editor/)를 여세요.
