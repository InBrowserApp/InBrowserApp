## GLB modelini tarayıcıda sıkıştırma

Tüm kaynakları içeren bir `.glb` dosyasını açın veya bırakın. Sıkıştırılacak verileri seçip **GLB’yi sıkıştır** düğmesine tıklayın. Özgün dosya ile sıkıştırılan dosyanın boyutlarını karşılaştırın ve daha küçük olanı indirin. Ayarlar dosyayı küçültmüyorsa özgün dosyayı saklayın. Modeliniz cihazınızda kalır.

**Geometriyi sıkıştır** seçeneği, uygun köşe ve indeks verilerinde Meshopt kullanır. Saklama biçimi değişirken özgün değerler, üçgen sayısı, malzemeler ve animasyon verileri korunur. Geometri zaten sıkıştırılmışsa dosya boyutu çok az küçülebilir.

## Gömülü dokuların boyutunu küçültme

**Renk dokularını WebP’ye dönüştür** seçeneği, gömülü PNG ve JPEG renk dokularını küçültebilir. Dosyayı küçültmek için **Doku kalitesi** değerini düşürün veya en uzun kenarı oranları koruyarak kısaltmak için **En büyük doku boyutu** ayarını kullanın. Büyük dokular genellikle ayrıntılı bir modelin dosya boyutunun önemli bir bölümünü oluşturur.

WebP’ye yeniden kodlama görüntüdeki ayrıntıların bir bölümünü kaybettirebilir. Normal haritaları, diğer veri dokuları ve alfa maskeli renk dokuları mevcut biçimlerinde kalır. Sonucu kullanmayı planladığınız uzaklık ve aydınlatma koşullarında inceleyin.

## Görüntüleyici uyumluluğunu kontrol etme

Sonuç, hangi sıkıştırma uzantılarının eklendiğini gösterir. glTF 2.0 için görüntüleyicinin `EXT_meshopt_compression` veya `EXT_texture_webp` gibi dosyada kullanılan uzantıları desteklemesi gerekir. Modeli ve malzemelerini paylaşmadan önce indirilen dosyayı [GLB / glTF Görüntüleyici](/tools/gltf-viewer/) ile açın.
