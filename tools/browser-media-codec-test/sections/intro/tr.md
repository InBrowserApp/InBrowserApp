## Bu tarayıcıda oynatma ve kayıt desteğini kontrol edin

Yaygın medya biçimlerini karşılaştırmak için **Video** veya **Ses** sekmesini açın. Her satır, denetimde kullanılan tam MIME türünü gösterir. **Oynatma**, tarayıcının HTML medya oynatıcısına bu biçim ve kodek birleşimini oynatıp oynatamayacağını sorar. **Kayıt**, tarayıcının MediaRecorder arayüzüne aynı birleşimi çıktı biçimi olarak destekleyip desteklemediğini sorar. Test bu cihazdaki tarayıcıyı video yüklemeden, dosya açmadan veya kamera ya da mikrofon erişimi istemeden denetler.

Örneğin bir tarayıcı MP3 ses dosyası oynatabilir, Opus ile WebM biçiminde kayıt yapabilir. Web'de kayıt özelliği için bir biçim seçiyorsanız desteklemeniz gereken tarayıcıların **Kayıt** sütunlarını karşılaştırın. Bir dosya açılmıyorsa **Oynatma** sütunuyla başlayın.

## Belirli bir kapsayıcıyı ve kodeği denetleyin

MP4 veya WebM gibi bir kapsayıcı farklı video ve ses izleri içerebilir. İsteğe bağlı `codecs` parametresi bu izleri dosya uzantısından daha kesin biçimde tanımlar. VP9 video ve Opus ses içeren WebM'i denetlemek için **MIME türünü denetle** bölümüne `video/webm; codecs="vp9,opus"` yazın ve **Denetle**'yi seçin. Bir dosyanın izlerini belirlemek için [Medya Bilgisi Görüntüleyici](../media-info-viewer/) aracını kullanın.

## Sonuçları yorumlayın

- **Muhtemelen destekli**, tarayıcının belirtilen türü büyük olasılıkla oynatabileceğini bildirdiği anlamına gelir. **Belirsiz**, tarayıcının genellikle izler veya kodek profili hakkında daha fazla bilgiye ihtiyaç duyduğu anlamına gelir.
- **Kayıt** sütununda **Destekleniyor**, MediaRecorder'ın belirtilen biçimde kayıt üretebildiğini bildirdiği anlamına gelir. **Kullanılamıyor**, tarayıcının kayıt biçimi desteğini denetleme olanağı sunmadığını gösterir.
- **Desteklenmiyor**, tarayıcının ilgili sütundaki işlem için istenen MIME türünü desteklemediğini bildirdiği anlamına gelir. Özel bir tür girdiğinizde yazımı ve kodek listesini kontrol edin.

Tarayıcının bildirimi, gösterilen türe aittir. Kayıt denetimi, bir kodeği profilinin veya seviyesinin tüm ayrıntılarını doğrulamadan tanıyabilir. Kullanılan kodek profili, çözünürlük, bit derinliği, işletim sistemi ve donanım gerçek dosyaların oynatılmasını veya kaydedilmesini etkileyebilir. Desteklenen türdeki bir dosya oynatılamıyorsa içindeki izleri inceleyin ve hedef tarayıcı ile cihazda tekrar deneyin.
