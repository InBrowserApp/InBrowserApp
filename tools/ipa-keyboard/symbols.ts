// Symbol inventory follows the International Phonetic Association’s IPA chart.
// https://www.internationalphoneticassociation.org/content/ipa-chart
const pulmonic = [
  "p b t d ʈ ɖ c ɟ k ɡ q ɢ ʔ",
  "m ɱ n ɳ ɲ ŋ ɴ ʙ r ʀ ⱱ ɾ ɽ",
  "ɸ β f v θ ð s z ʃ ʒ ʂ ʐ ç ʝ x ɣ χ ʁ ħ ʕ h ɦ ɬ ɮ",
  "ʋ ɹ ɻ j ɰ l ɭ ʎ ʟ",
].join(" ")

const tabGroups = {
  common: [
    [null, "ə ɪ ʊ ɛ æ ɑ ɒ ɔ ʌ ɜ ɚ ɝ θ ð ʃ ʒ ŋ ɹ ɡ ɾ ʔ ˈ ˌ ː ̃ ʰ ͡ . / [ ]"],
  ],
  vowels: [[null, "i y ɨ ʉ ɯ u ɪ ʏ ʊ e ø ɘ ɵ ɤ o ə ɛ œ ɜ ɞ ʌ ɔ æ ɐ a ɶ ɑ ɒ"]],
  consonants: [
    ["pulmonic", pulmonic],
    ["nonPulmonic", "ʘ ǀ ǃ ǂ ǁ ɓ ɗ ʄ ɠ ʛ ʼ pʼ tʼ kʼ sʼ"],
    ["otherConsonants", "ʍ w ɥ ʜ ʢ ʡ ɕ ʑ ɺ ɧ"],
  ],
  diacritics: [[null, "̥ ̬ ʰ ̹ ̜ ̟ ̠ ̈ ̽ ̩ ̯ ˞ ̤ ̰ ̼ ʷ ʲ ˠ ˤ ̴ ̝ ̞ ̘ ̙ ̪ ̺ ̻ ̃ ⁿ ˡ ̚ ͡ ͜"]],
  stress: [[null, "ˈ ˌ ː ˑ ̆ | ‖ . ‿ / [ ]"]],
  tones: [[null, "˥ ˦ ˧ ˨ ˩ ˩˥ ˥˩ ˧˥ ˩˧ ˧˦˨ ̋ ́ ̄ ̀ ̏ ̌ ̂ ᷄ ᷅ ᷈ ꜜ ꜛ ↗ ↘"]],
} as const

function displaySymbol(symbol: string) {
  return /^\p{Mark}/u.test(symbol) ? `◌${symbol}` : symbol
}

export { displaySymbol, tabGroups }
