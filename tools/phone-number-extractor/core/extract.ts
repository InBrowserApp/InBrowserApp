import {
  parseDigits,
  findPhoneNumbersInText,
  type CountryCode,
} from "libphonenumber-js/min"

export function extractPhones(input: string, region?: CountryCode) {
  // A comma or semicolon before digits can be interpreted as a dialing pause
  // and turn the next spreadsheet cell into an extension. Preserve tel: ;ext=.
  const text = input
    .replaceAll("＋", "+")
    .replace(/[０-９٠-٩۰-۹]+/g, parseDigits)
    .replace(/[०-९๐-๙]/g, (digit) =>
      String("०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙".indexOf(digit) % 10)
    )
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[,，、،；؛;](?!ext=)(?=[ \t]*\p{L})/giu, " ")
    .replace(/[,，、،；؛;](?!ext=)/gi, "\n")
  return findPhoneNumbersInText(text, region).map(({ number }) =>
    number.ext ? number.number + " ext. " + number.ext : number.number
  )
}
