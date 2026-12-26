## Jupyter not defterindeki tüm çıktılar nasıl temizlenir?

Not defteri biçimi 4 olan UTF-8 `.ipynb` dosyası seçin. Temizlenmiş kopyayı indirip JupyterLab veya VS Code’da açın. Orijinal dosya değişmez. Kopyayı [not defteri görüntüleyicide](../notebook-viewer/) de kontrol edebilirsiniz.

Örneğin bir hücre günlük yazdırıp grafik gösteriyorsa iki çıktı da kaybolur. Bunları üreten kod yerinde kalır. Sonuçları yeniden üretmek için hücreyi uygun bir ortamda tekrar çalıştırın. Büyük gömülü grafikleri temizlemek not defterini küçültebilir ve Git’te kod değişikliklerini incelemeyi kolaylaştırabilir.

## Dosyada ne değişir?

Her kod hücresi boş bir `outputs` listesi ve null `execution_count` alır. Bu, daraltılmış hücrelerde bile hata izleri dahil kayıtlı sonuçları temizler. Araç ayrıca kayıtlı etkileşimli widget verilerinin kopyayla taşınmaması için not defterinden `metadata.widgets` alanını kaldırır.

Hücre sırası, kimlikler, kaynak metin, ekler ve diğer meta veriler korunur. Paylaşmadan önce bunları sırlar ve kişisel bilgiler açısından kontrol edin. Çıktıları temizlemek Git geçmişini silmez. Grafiklerin görünür kaldığı bir rapor için [orijinal not defterini PDF’ye aktarın](../ipynb-to-pdf-converter/).
