## How to remove emojis from text

Paste a chat message, social media caption or product title. The cleaned text updates as you type. Copy it into your document or form. The text stays in your browser.

By default, `Coffee☕break` becomes `Coffeebreak`. Turn on word spacing to get `Coffee break`. The option adds one space where a run of emojis separates letters or numbers. It leaves existing spaces, tabs and line breaks alone. For example, removing an emoji surrounded by two spaces leaves both spaces.

## Why some emojis contain several characters

A flag such as 🇯🇵 uses two regional indicators. In 👩🏽‍💻, a skin tone modifier and a zero-width joiner help combine a person and a laptop into one symbol. The remover handles these sequences together. It also removes keycap emojis like 1️⃣ while keeping ordinary digits, # and *.

## What stays in the text?

Some characters can appear as text or emoji. Plain © and ♥ are kept. Their emoji forms ©️ and ♥️ include an invisible presentation selector and are removed. A text smiley such as `:-)` remains unchanged. Recognition of newly released emojis depends on the Unicode version in your browser.

To inspect hidden formatting marks, use the [Unicode Invisible Character Checker](../unicode-invisible-character-checker/). To compare the original and cleaned versions line by line, use [Text Diff](../text-diff/).
