## 온라인으로 NPY 또는 NPZ 파일 열기

NumPy `.npy` 또는 `.npz` 파일을 선택하거나 끌어 놓으세요. NPY 파일에는 배열 하나가 저장되고 NPZ 파일은 NPY 배열을 담은 ZIP 압축 파일입니다. 배열 선택 메뉴에서 `numpy.savez_compressed`로 만든 압축 파일을 포함하여 NPZ 파일의 이름 있는 배열을 전환할 수 있습니다.

## 배열 모양, 자료형, 값 확인하기

모양은 각 축의 길이를 나타냅니다. 예를 들어 `[6, 4]`는 6행 4열을 뜻합니다. 자료형(dtype)은 파일에 저장된 그대로 표시됩니다. 값 미리보기에서 데이터를 살펴볼 수 있으며 인덱스는 0부터 시작하고 샘플은 지정된 C 또는 Fortran 저장 순서로 표시됩니다.

## 지원되는 형식과 자료형

뷰어는 NPY 형식 버전 1, 2, 3을 읽고 표준 정수, 부동소수점 수, 복소수, 불리언, 고정 길이 텍스트를 미리 보여줍니다. 배열 헤더는 구조화 배열과 Python 객체 배열의 메타데이터도 제공합니다. 값 미리보기는 로컬에서 실행되며 선택한 배열의 제한된 부분을 사용합니다. 피클로 직렬화된 Python 객체는 열지 않습니다.

[NumPy NPY 형식 명세](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [NumPy NPZ 압축 파일 문서](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
