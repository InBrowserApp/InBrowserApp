## 후반 작업용 클립 목록 만들기

CMX 3600 EDL 또는 Final Cut Pro FCPXML 파일을 선택하세요. EDL의 경우 파일을 내보낸 프로젝트의 프레임 레이트를 선택하세요. 미리보기와 제외된 항목을 확인한 뒤 **CSV 다운로드**를 선택하면 클립 목록을 색보정, 사운드 또는 제작 담당자와 공유할 수 있습니다. 파일 처리는 브라우저에서 이루어집니다.

## 인·아웃 지점 읽기

소스 인·아웃은 원본 미디어에서 사용한 범위를 나타냅니다. 타임라인 인·아웃은 편집본에서 클립이 놓이는 위치를 나타냅니다. 아웃 지점은 마지막 프레임 직후의 경계이며, 클립 길이는 타임라인을 기준으로 계산합니다. CSV는 EDL의 타임코드와 릴 이름을 그대로 유지합니다. FCPXML의 경우 파일에 지정된 프레임 레이트와 시간 값이 프레임 경계에서 일치할 때 타임코드를 표시하며, 정확한 시간 값은 초 단위로 별도 열에 저장합니다.

## 어떤 편집을 지원하나요?

CMX 3600 이벤트 행의 편집 코드는 그대로 유지됩니다. Final Cut Pro 프로젝트에서 미디어를 직접 참조하는 클립을 지원하며, 지원되는 미디어 클립이나 간격에 연결된 클립도 포함됩니다. 복합 클립, 멀티캠 클립, 동기화된 클립, 속도가 변경된 클립의 미디어와 타이밍 정보를 확인할 수 없으면 제외된 항목에 표시됩니다. FCPXML 번들의 경우 번들 안의 XML 파일을 여세요. 후반 작업에 전달할 때 원본 프로젝트와 클립 목록을 대조해 검토할 수 있습니다.

[Adobe EDL 내보내기 안내](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Apple FCPXML 타이밍 속성 참조](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
