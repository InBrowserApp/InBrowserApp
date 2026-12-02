import { expect, test } from "vitest"
import { romanizeKorean } from "./romanize"

test.each([
  [
    "안녕하세요! 한국어를 공부합니다.",
    "annyeonghaseyo! hangugeoreul gongbuhamnida.",
  ],
  [
    "백마, 신라, 종로, 독립문, 왕십리",
    "baengma, silla, jongno, dongnimmun, wangsimni",
  ],
  ["백암, 옥천, 설악, 울릉", "baegam, okcheon, seorak, ulleung"],
  ["값, 값이, 닭, 닭이, 넋이", "gap, gapsi, dak, dalgi, neoksi"],
  ["굳이, 같이, 핥이다", "guji, gachi, halchida"],
  [
    "굳히다, 맞히다, 잡히다, 잡혔다, 묵호",
    "guchida, machida, japida, japyeotda, mukho",
  ],
  ["입학, 집현전, 축하합니다", "iphak, jiphyeonjeon, chukhahamnida"],
  ["좋아요, 많아요, 놓다, 놓소, 놓는", "joayo, manayo, nota, noso, nonneun"],
  [
    "꽃잎, 솔잎, 읽고, 읽는, 닭고기, 밟는",
    "kkonnip, sollip, ilgo, ingneun, dakgogi, bamneun",
  ],
])("romanizes %s", (input, expected) => {
  expect(romanizeKorean(input)).toBe(expected)
})

test("composes modern Hangul without normalizing other scripts", () => {
  expect(romanizeKorean("K-팝  e\u0301🙂\r\n\t한글, 漢字!")).toBe(
    "K-pap  e\u0301🙂\r\n\thangeul, 漢字!"
  )
})

test("preserves empty text and standalone jamo", () => {
  expect(romanizeKorean("")).toBe("")
  expect(romanizeKorean("ㄱ ㅎ ㅏ ᅡ ᆨ")).toBe("ㄱ ㅎ ㅏ ᅡ ᆨ")
})
