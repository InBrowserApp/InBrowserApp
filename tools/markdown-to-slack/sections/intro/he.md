## עיצוב התראה של אפליקציית Slack

הדביקו Markdown מהערת גרסה, דיווח או דוח. העתיקו את טקסט ה־mrkdwn לשדה Slack API שתומך בו, או בחרו **מקטע JSON** למקטע Block Kit יחיד. הוסיפו את האובייקט למערך `blocks` במטען. הממיר פועל מקומית ואינו שולח הודעות או פותח קישורים. Slack משתמש בפורמטים שונים; ייתכן שעורך ההודעות יציג תחביר API כפשוטו. אפליקציה המשתמשת ב[בלוק Markdown](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/) יכולה לקבל Markdown רגיל ישירות.

## מה משתנה ב־mrkdwn?

- `**Ready**` → `*Ready*`. כותרות הופכות לשורות מודגשות, כתב נטוי משתמש בקווים תחתונים וקו חוצה משתמש בטילדה אחת מכל צד.
- `[Docs](https://example.org/guide)` → `<https://example.org/guide|Docs>`. קישורי HTTP, HTTPS ו־mailto משתמשים בתחביר Slack; קישורים יחסיים דורשים כתובת URL מוחלטת כדי שיהיו לחיצים.
- רשימות משתמשות בתבליטים, מספרים או סמלי משימות. טבלאות הופכות לטקסט פשוט בבלוק קוד. תמונות משתמשות בטקסט החלופי ובקישור שלהן; HTML גולמי מוצג כטקסט.

הממיר מבצע escape לתווים `&`, `<` ו־`>` כדי ש־`<@U123>` לא יהפוך לאזכור ידני. לא לכל תכונה של Markdown יש מקבילה מדויקת ב־Slack. בדקו הדגשות מקוננות, תווי עיצוב מילוליים וקוד המכיל backticks לפני השליחה.

## מה אורך המקטע המותר?

[בלוק מקטע](https://docs.slack.dev/reference/block-kit/blocks/section-block/) מקבל עד 3,000 תווים. המונה מודד את ה־mrkdwn המומר, כולל רצפי escape, לפני קידוד JSON. אפשרות JSON מגדירה `verbatim` כ־`true` להגבלת פענוח אוטומטי. ראו [עיצוב טקסט ב־Slack](https://docs.slack.dev/messaging/formatting-message-text/).

להודעה ארוכה יותר, חלקו את Markdown בגבולות פסקה. השתמשו ב[ממיר Markdown לטקסט](/he/tools/markdown-to-text-converter/) לטקסט פשוט או בדקו את המקור ב[תצוגה מקדימה של Markdown](/he/tools/markdown-previewer/).
