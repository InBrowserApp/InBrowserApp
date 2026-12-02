## OFD faturasından veri nasıl çıkarılır?

Çin’de düzenlenen `.ofd` biçiminde bir KDV faturası seçin veya buraya sürükleyip bırakın. Tarayıcı dosyanın içindeki yapılandırılmış verileri okur ve fatura ayrıntılarını gösterir. Görüntülenen etiketleri ve değerleri başka bir uygulamaya yapıştırmak için **Ayrıntıları kopyala** seçeneğini kullanın. Bir betikte veya başka bir sistemde kullanmak üzere dosyayı kaydetmek için **JSON indir** seçeneğini kullanın. Fatura cihazınızda kalır.

## Hangi fatura alanları gösterilir?

Sonuçta fatura numarası, fatura kodu, düzenleme tarihi, alıcı ve satıcının adları ve vergi kimlik numaraları, vergi hariç tutar, vergi tutarı ve vergi dâhil toplam tutar yer alabilir. Araç, faturada bulunan alanları gösterir. Fatura numaralarının başındaki sıfırları ve tutarların ondalık basamaklarını korumak için değerler JSON dosyasına metin olarak kaydedilir.

## Hangi OFD faturaları kullanılabilir?

Çin’de düzenlenmiş orijinal bir KDV faturası kullanın. OFD dosyasında gömülü fatura XML’i veya fatura metnine işaret eden yapılandırılmış etiketler bulunmalıdır. Yalnızca görsel içeren dosyalardan ve gerekli alanları içermeyen OFD belgelerinden veri çıkarılamaz. Bazı tamamen dijital faturalar ayrı bir XML dosyası olarak iletilir. Araç OFD dosyalarını açar ve fatura başlığındaki alanları çıkarır. Elektronik imzaların doğrulanması ve fatura kalemlerinin okunması kapsam dışındadır.

Faturayı sayfada göründüğü biçimde okumak için [OFD Görüntüleyici](../ofd-viewer/) aracını kullanın. Belgeyi sabit sayfa düzeniyle paylaşmak için [OFD dosyasını PDF’ye dönüştürün](../ofd-to-pdf-converter/).
