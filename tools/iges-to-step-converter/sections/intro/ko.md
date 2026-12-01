## IGES 모델을 STEP으로 변환하기

`.igs` 또는 `.iges` 파일을 열거나 **IGES 예제 사용하기**를 선택하세요. 변환을 시작하면 Open CASCADE CAD 엔진을 불러와 STP라고도 하는 `.step` 파일을 만듭니다. **STEP 다운로드**를 선택하여 CAD 프로그램으로 가져오거나 STEP을 사용하는 사람에게 보낼 수 있습니다. 모델은 기기에 보관됩니다.

IGES와 STEP은 프로그램 간에 모델을 공유하기 위한 중립 CAD 교환 형식입니다. STEP은 전송 가능한 곡선, 곡면, 쉘과 솔리드를 CAD 형상으로 저장합니다. 내보내기는 형상과 위상 정보를 중심으로 합니다. 원본 CAD의 피처 이력과 IGES 도면 주석은 원본 파일에 남습니다.

## 실제 치수 유지하기

변환기는 IGES 파일에 지정된 길이 단위를 읽고 STEP 좌표를 밀리미터로 기록합니다. 예를 들어 너비가 2인치인 부품은 내보낸 파일에서도 너비가 50.8 mm입니다. 열린 곡면이 포함된 IGES 파일은 곡면으로 내보낼 수 있습니다. 성공적으로 전송된 솔리드 본체는 솔리드 형상으로 유지됩니다.

## 변환된 STEP 확인하기

다운로드한 파일을 [STEP 뷰어](../step-viewer/)에서 열어 모양과 전체 치수를 확인하세요. 변환 전에 [IGES 뷰어](../iges-viewer/)에서 원본을 살펴볼 수 있습니다. 웹 표시용 경량 모델이 필요하면 [STEP GLB 변환기](../step-to-glb-converter/)로 STEP을 메시로 변환할 수 있습니다. [Open CASCADE 데이터 교환 문서](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
