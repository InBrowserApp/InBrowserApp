## Bir saatlik ses ne kadar yer kaplar?

48 kHz ve 24 bit stereo PCM sesin bir saati **1036,8 MB** ses verisi kullanır. Toplam 128 kbps bit hızında bir saatlik MP3 yaklaşık **57,6 MB** yer kaplar. Kayıt planlamak için **Kayıt süresi** seçeneğini seçip kayıt cihazındaki veya hafıza kartındaki boş alanı girin.

## WAV dosya boyutu nasıl hesaplanır?

Sıkıştırılmamış PCM için saniyedeki örnek sayısını, örnek başına saklanan bit sayısı ve kanal sayısıyla çarpın. Sonucu saniye cinsinden süreyle çarpıp bitleri bayta çevirmek için sekize bölün.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` bayt

Kaydettiğiniz her kanalı sayın. Dört mono mikrofon ve ayrı bir stereo miks altı kanal eder. Cihaz 24 geçerli biti 32 bitlik bir kapta saklıyorsa 32'yi seçin. Örnek bir dosyanız varsa kodlamayı [medya bilgisi görüntüleyici](/tr/tools/media-info-viewer/) ile kontrol edin.

## Ne kadar süre kayıt yapabilirim?

Kullanılabilir bayt sayısını saniyedeki bayt sayısına bölün. Ondalık 1 GB, 1000 MB; 1 GiB ise 1024 MiB'dir. Bir MiB, 1048576 bayt içerir. 128 kbps hızında 1 GB, ek veriler hariç yaklaşık **17 saat 21 dakika** kayıt alır. Cihazın dosya boyutu ve oturum sınırlarını kontrol edin ve üst veriler için yer bırakın.

MP3, AAC veya Opus için tüm kanalların toplam bit hızını kullanın. Değişken bit hızında ortalama sese bağlıdır. FLAC boyutu da içeriğe göre değişir. Boyutu tahmin etmek için benzer bir kaydın ortalamasını kullanın.
