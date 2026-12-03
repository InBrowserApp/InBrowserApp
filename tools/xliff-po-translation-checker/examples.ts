export const examples = {
  xliff: {
    name: "example.xlf",
    content: `<?xml version="1.0" encoding="UTF-8"?>
<xliff xmlns="urn:oasis:names:tc:xliff:document:2.0" version="2.0" srcLang="en" trgLang="es">
  <file id="store" original="checkout">
    <unit id="cart-count">
      <segment>
        <source>{count} items in your cart</source>
        <target>Artículos en tu carrito</target>
      </segment>
    </unit>
    <unit id="checkout-link">
      <segment>
        <source>Continue to <pc id="1">checkout</pc></source>
        <target>Continuar al pago</target>
      </segment>
    </unit>
    <unit id="order-reference">
      <segment>
        <source>Order reference: %s</source>
        <target/>
      </segment>
    </unit>
    <unit id="back">
      <segment>
        <source>Back</source>
        <target>Volver</target>
      </segment>
    </unit>
  </file>
</xliff>`,
  },
  po: {
    name: "example.po",
    content: `msgid ""
msgstr ""
"Language: es\\n"
"Content-Type: text/plain; charset=UTF-8\\n"
"Plural-Forms: nplurals=2; plural=(n != 1);\\n"

#, fuzzy
msgid "Payment received"
msgstr "Pago recibido"

#, c-format
msgid "%d item in your cart"
msgid_plural "%d items in your cart"
msgstr[0] "%d artículo en tu carrito"
msgstr[1] "Artículos en tu carrito"

msgid "Order history"
msgstr ""
`,
  },
} as const
