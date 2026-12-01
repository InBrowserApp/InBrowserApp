## 두 APK 파일의 권한 비교

**이전 APK**에서 이전 빌드를, **새 APK**에서 이후 빌드를 선택하세요. 도구는 두 APK의 AndroidManifest.xml을 읽고 패키지 이름과 버전을 보여줍니다. 추가 및 제거된 권한, 기존 선언의 변경 사항과 변경되지 않은 항목 수를 확인하세요. **APK 순서 바꾸기**로 비교 방향을 뒤집고 **차이 복사**로 텍스트 요약을 저장할 수 있습니다.

## Android 권한 선언 변경 사항 읽기

보고서는 `<uses-permission>`과 API별 변형으로 요청한 권한을 비교합니다. 예를 들어 새 APK에서만 `android.permission.CAMERA`를 요청하면 추가된 권한으로 표시됩니다. 권한 이름은 같아도 `maxSdkVersion` 제한이나 `usesPermissionFlags`를 `neverForLocation`으로 설정하는 등 선언이 바뀔 수 있습니다. SDK별 선언 `<uses-permission-sdk-23>`은 Android API 수준 23부터 적용됩니다.

## 비교 결과로 Android 업데이트 검토

같은 앱의 APK를 사용해 버전 업데이트를 검토하세요. 패키지 이름과 버전으로 선택한 항목을 확인할 수 있습니다. 보고서는 APK 매니페스트에 선언된 내용을 보여줍니다. 실제 권한 부여는 기기 버전, 시스템 정책, 사용자 선택에 따라 Android가 결정합니다. 앱을 설치하지 않고 브라우저에서 파일을 읽습니다.
