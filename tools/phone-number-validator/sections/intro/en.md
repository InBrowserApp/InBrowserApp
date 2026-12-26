## How to check a phone number

Enter one number with a plus sign and its country calling code. For a national number, select the country or region where the number was issued. A leading `+` takes priority over that selection. To find several numbers in an email or document, use the [Phone Number Extractor](../phone-number-extractor/).

For example, select the United Kingdom and enter `020 7946 0958`. The initial zero is a national dialing prefix here. The same number appears as `+44 20 7946 0958` internationally. Keep the original digits when entering a national number. In some countries, including Italy, a leading zero can be part of the international number.

## Which format should I copy?

- **E.164** uses a plus sign and up to 15 digits including the calling code. For the example, store `+442079460958` in a contact database. Use a text field to preserve the plus sign.
- **International** and **National** use familiar spacing and punctuation for display. The national form assumes the reader knows the region.
- **Phone link** gives a URI for a website or [vCard](../vcard-generator/). Enter `+1 202 555 0148 ext. 23` to get `tel:+12025550148;ext=23`. The extension appears separately from the base number and stays out of E.164.

## What does a valid result mean?

A possible length alone is insufficient. The checker uses libphonenumber-js numbering rules to check the digits as well. A recently introduced range may be missing until those rules are updated. Short service codes and emergency numbers are outside the scope of this check.

The number stays in your browser. No call or message is sent. A match cannot prove that someone owns the number or that it can receive calls or texts.
