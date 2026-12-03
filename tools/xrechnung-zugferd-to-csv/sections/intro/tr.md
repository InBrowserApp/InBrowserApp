## XRechnung ve ZUGFeRD faturalarını tek CSV dosyasına dönüştürme

Fatura dosyalarını birlikte seçin veya buraya sürükleyip bırakın. Önizlemede okunabilen her fatura bir satırda görünür. Önizleme yalnızca ilk birkaç satırı gösterse bile **CSV dosyasını indir** seçeneği tüm faturaları kaydeder. UTF-8 kodlamalı CSV dosyasını Excel, LibreOffice Calc veya Google E-Tablolar’da açın. Excel tüm verileri tek sütunda gösterirse dosyayı UTF-8 kodlaması ve virgül ayracıyla içe aktarın. Fatura numaralarının başındaki sıfırları korumak için fatura numarası sütununu metin olarak içe aktarın.

## Hangi dosyaları kullanabilirsiniz?

XRechnung faturaları UBL veya CII biçiminde XML dosyaları kullanır. ZUGFeRD 2.x ve Factur-X faturaları için gömülü fatura XML’i içeren PDF’yi veya PDF’den çıkarılmış fatura XML dosyasını seçin. Elinizde gömülü XML içermeyen bir PDF veya taranmış bir belge varsa gönderen kişiden yapılandırılmış fatura dosyasını isteyin. Dönüşüm sırasında atlanan dosyaların adları ve atlanma nedenleri gösterilir. Okunabilen faturaları yine de indirebilirsiniz.

## Dışa aktarılan tutarları ve alacak dekontlarını inceleme

CSV dosyası kaynak dosyanın adını, fatura numarasını ve tarihini, tedarikçiyi, belge türünü, para birimini, KDV hariç toplamı, KDV’yi, KDV dâhil toplamı ve ödenecek tutarı içerir. Her tutar faturadaki ilgili alandan alınır. Eksik tutarlar boş bırakılır. Ön ödemeler veya yuvarlama nedeniyle ödenecek tutar KDV dâhil toplamdan farklı olabilir. Alacak dekontları da dâhil olmak üzere belgelerde bildirilen para birimleri ve tutarların işaretleri korunur. Tutarları toplamadan önce para birimine göre filtreleyin. Alacak dekontlarının mutabakatında belge türünü kullanın.

Dosyalar tarayıcınızda işlenir. Kayıtlarınız için orijinal faturaları saklayın. Tek bir faturanın kalemlerini ve ödeme bilgilerini incelemek için [E-Fatura Görüntüleyici](/tr/tools/e-invoice-viewer/) aracını kullanın.
