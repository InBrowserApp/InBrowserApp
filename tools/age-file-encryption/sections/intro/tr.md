## Bir dosyayı age biçiminde şifreleme

**Şifrele** bölümünü açıp bir dosya seçin. Hatırlayabileceğiniz bir parola ifadesiyle korumak için **Parola ifadesi** seçin veya age anahtarı olan biri için şifrelemek üzere **Alıcı açık anahtarları** kullanın. Her satıra bir alıcı girin veya bir alıcı dosyası seçin. Listedeki her alıcı oluşan `.age` dosyasının şifresini kendi gizli anahtarıyla çözebilir. Şifrelemeden sonra **Dosyayı indir** seçeneğini seçin.

## age dosyasının şifresini tarayıcıda çözme

**Şifreyi çöz** bölümünü açın ve ikili veya ASCII zırhlı bir age dosyası seçin. Özgün parola ifadesini girin veya **Gizli anahtar** seçip anahtarı girin ya da kimlik dosyasını seçin. Tarayıcı sonucu sunmadan önce şifrelenmiş dosyayı kontrol eder. age dosyanın içeriğini sakladığından, şifresi çözülmüş dosya adı seçilen dosyanın adına göre önerilir.

## Aynı dosyaları age komut satırıyla kullanma

Araç yerel `age1` ve hibrit `age1pq1` açık anahtarlarını ve bunlara karşılık gelen gizli anahtarları destekler. Örneğin `age -p -o report.pdf.age report.pdf` parola ifadesiyle şifrelenmiş bir dosya oluşturur; `age -d -i key.txt -o report.pdf report.pdf.age` ise alıcı için şifrelenmiş bir dosyayı açar. Parola ifadesi iş faktörü 18’in üzerindeki dosyalar age CLI gerektirir. Tarayıcı dosyayı ve kimlik bilgilerini yerel olarak işler.
