export const example = {
  trace: [
    "java.lang.IllegalStateException: Payment method required",
    "    at x.a(SourceFile:1)",
    "    at y.b(SourceFile:40)",
  ].join("\n"),
  mapping: [
    '# {"id":"com.android.tools.r8.mapping","version":"2.2"}',
    "example.Generated -> x:",
    "    1:2:void helper() -> a",
    '    # {"id":"com.android.tools.r8.outline"}',
    "example.Checkout -> y:",
    "    4:4:void submit():120:120 -> b",
    "    5:5:void submit():126:126 -> b",
    "    40:40:void submit():0:0 -> b",
    '    # {"id":"com.android.tools.r8.outlineCallsite","positions":{"1":4,"2":5},"outline":"Lx;a()V"}',
  ].join("\n"),
}
