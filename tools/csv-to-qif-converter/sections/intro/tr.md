## Banka ekstresini QIF biçimine dönüştürün

Tek hesap ve tek para birimi içeren bir CSV veya TSV dışa aktarımını açın. Banka tablonun üzerine başlık koyuyorsa sütun adlarını içeren satırı seçin. Tarih, alacaklı ve tutarı eşleştirin. Borç ve alacak ayrı sütunlardaysa para çıkışlarını çıkışa, girişleri girişe eşleştirin.

Toplamları ekstrenizle karşılaştırın. Alışveriş negatif, para girişi pozitif olmalıdır. Bankanız kart alışverişlerini pozitif tutarlarla gösteriyorsa tek tutar sütununun işaretlerini ters çevirin. `1,234` gibi bir değer için ondalık ayırıcıyı açıkça seçin ve önizlemede 1234 tam sayısının mı yoksa 1.234 ondalık sayısının mı göründüğünü kontrol edin.

## Giriş ve çıkış tarihlerini ayrı seçin

Gün önce gelen CSV dosyasında `03/04/2026`, 3 Nisan demektir. Ay önce gelen QIF çıktısını seçtiğinizde tarih `D04/03/2026` olur. Alıcı uygulamada aynı tarih sırasını seçin. Tüm dosyayı içe aktarmadan ilk kaydı kontrol edin.

48.25 tutarındaki ödeme için `T-48.25` işaretli tutarı verir. `P`, `M` ve `L` satırları alacaklı, not ve kategoriyi tutar. Her işlem `^` ile biter. Alanlardaki satır sonları boşluğa dönüşür. `Food:Groceries` örneğindeki gibi iki nokta kategori ile alt kategoriyi ayırabilir.

## Neleri içe aktarabilirim?

İndirilen dosya, banka, kredi kartı veya nakit hesabı için UTF-8 kodlu Quicken Interchange Format dosyasıdır. Yazılımınızda uygun hesap ve para birimini seçin. Destek uygulamaya ve sürüme göre değişir. Aynı tarihleri yeniden içe aktarmadan önce yinelenen işlemleri kontrol edin.

En fazla 50.000 veri satırı ve 8 MiB kullanın. Her satır bir işlemdir. Yatırım işlemleri, hesaplar arası aktarımlar ve bölünmüş kategoriler desteklenmez. Satırları düzeltmek için [CSV düzenleyicisini](/tr/tools/csv-editor/) kullanın. Hesap bilgileri ve para birimi kodu isteyen uygulamalar için [CSV’den OFX’e](/tr/tools/csv-to-ofx-converter/) aracını deneyin. Mevcut bir QIF dosyasını incelemek için [QIF’ten CSV’ye](/tr/tools/qif-to-csv-converter/) aracını kullanın.
