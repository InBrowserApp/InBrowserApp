## 이미지 한 장으로 앱 아이콘 만들기

PNG, JPG, WebP 정지 이미지를 여세요. 약 1024 × 1024픽셀의 정사각형 이미지를 사용하면 iOS 아이콘의 세부 묘사를 더 잘 살릴 수 있습니다. 그림 주변이 투명한 PNG를 사용하면 배경을 더 자유롭게 조정할 수 있습니다. iOS와 Android 미리보기를 비교하면서 배경색과 그림 크기를 조정하세요. 전체 이미지는 가로세로 비율을 유지한 채 중앙에 배치됩니다. 미리보기의 둥근 모서리와 원형은 각 플랫폼에서 아이콘에 마스크를 적용한 모습을 대략적으로 보여 줍니다.

## Xcode에 iOS 아이콘 추가하기

ZIP의 `ios/AppIcon.appiconset` 폴더에는 불투명한 1024 × 1024 PNG와 `Contents.json`이 들어 있습니다. 폴더를 타깃의 `Assets.xcassets`에 복사하고 앱 아이콘 세트로 AppIcon을 선택하세요. Xcode가 이 이미지 한 장으로 기기별 크기를 생성합니다. 다운로드에는 에셋 카탈로그에 사용할 기본 아이콘이 포함됩니다. 레이어가 있는 Liquid Glass 아이콘을 별도로 만들려면 Icon Composer를 사용하세요. [Apple Xcode 에셋 카탈로그 가이드](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Android Studio에 런처 아이콘 추가하기

해당 폴더에 리소스 이름이 같은 기존 런처 아이콘 파일이 있으면 WebP처럼 확장자가 다른 파일도 삭제하세요. `android/res`의 내용을 앱 모듈의 `src/main/res` 폴더에 복사하세요. ZIP은 5가지 화면 밀도에 맞는 리소스와 이전 기기용 정사각형 및 원형 런처 아이콘, Android 8 이상에서 사용하는 적응형 아이콘의 전경 및 배경 리소스를 제공합니다. 그림은 중앙의 안전 영역 안에 배치되어 런처마다 마스크 모양이 달라도 표시됩니다. 원본 이미지의 투명한 부분을 통해 적응형 아이콘의 전경 뒤에 선택한 배경색이 보입니다. 앱 매니페스트에는 `@mipmap/ic_launcher`를 지정하고, 프로젝트에 원형 아이콘을 지정하는 경우 `@mipmap/ic_launcher_round`를 사용하세요. [Android 적응형 아이콘 가이드](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Google Play 스토어 등록정보 아이콘 업로드하기

Play Console의 스토어 등록정보에 `google-play/icon-512.png`를 사용하세요. 선택한 배경색이 포함된 512 × 512 PNG이며 마스크가 적용되지 않은 상태입니다. 모서리는 Google Play에서 둥글게 처리합니다. ZIP은 브라우저에서 만들어지고 다운로드됩니다. [Google Play 아이콘 사양](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
