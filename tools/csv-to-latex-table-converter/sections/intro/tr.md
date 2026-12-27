## CSV veya Excel hücrelerinden LaTeX tablosu nasıl oluşturulur?

CSV verilerini ya da Excel veya Google E-Tablolar’dan kopyaladığınız hücreleri yapıştırın. UTF-8 kodlu bir CSV veya TSV dosyası da açabilirsiniz. Araç virgülü, sekmeyi, noktalı virgülü ve dikey çizgiyi algılar. Sütun sayısı yanlışsa ayırıcıyı elle seçin. Elinizde bir çalışma kitabı varsa önce [bir sayfayı CSV olarak dışa aktarın](../spreadsheet-data-export/).

Hizalama tüm sütunlara uygulanır. Başlık seçeneği ilk satırı kalın yapar ve altına çizgi ekler. Kodu belgenin gövdesine yapıştırın veya `table.tex` adıyla kaydedip `\input{table.tex}` ile ekleyin. Dosya yalnızca `tabular` kod parçasını içerir. Başlık veya numara eklemek için bu parçayı `table` ortamına yerleştirin.

## Özel karakterler nasıl işlenir?

`"Research & development",25%` veri satırı `Research \& development & 25\% \\` biçimine dönüşür. İlk & işareti metin olarak görünür, ikincisi sütunları ayırır. Alanları çevreleyen tırnaklar okuma sırasında kaldırılır. `0012` gibi değerlerde baştaki sıfırlar korunur.

Dolar işareti, alt çizgi ve ters eğik çizgi metin olarak işlenir. Tırnak içindeki satır sonları boşluğa dönüşür. Formülleri dönüşümden sonra ekleyin. Çok dilli metinler için örneğin XeLaTeX ile gereken karakterleri destekleyen yazı tiplerini kullanın.

## Standart çizgiler mi, booktabs mı?

Varsayılan `\hline` komutu ek paket gerektirmez. Akademik makalelerdeki gibi geniş aralıklar ve farklı çizgi kalınlıkları için **booktabs** seçeneğini açın ve `\usepackage{booktabs}` satırını `\begin{document}` öncesine ekleyin. Kodda üstte `\toprule`, başlıkların altında `\midrule` ve en altta `\bottomrule` kullanılır.

Uzun metin otomatik olarak alt satıra geçmez ve tablo sayfalara bölünmez. Gereksiz sütunları [CSV düzenleyicisinde](../csv-editor/) kaldırıp sonucu belgenizde veya [LaTeX önizlemesinde](../latex-previewer/) kontrol edin.
