## Stripe aktarımlarını banka hesabına geçen tutarlarla karşılaştırın

Stripe’ta **Payout reconciliation** bölümünü açın ve otomatik aktarımlar için **Itemized** CSV dosyasını indirin. Aktarım kimliği ve tarihi, bakiye işlemi kimliği, raporlama kategorisi, para birimi, brüt tutar, ücret ve net tutar sütunlarını ekleyin. Varsa aktarım referans kodunu veya takip kimliğini de ekleyin. Aynı banka hesabının bu aktarımları kapsayan tarih aralığındaki ekstresini dışa aktarın.

İki CSV dosyasını açın ve gerekirse banka ekstresindeki tarih, tutar ve para birimi sütunlarını eşleyin. Dosyada para birimi sütunu yoksa hesabın para birimini seçin. Tutarı ana para birimi cinsinden girin, örneğin `1234.56` USD. Hesaba para girişi olduğunda ekstredeki tutar pozitif olmalıdır. Aktarımları eşleştirmeyi kolaylaştırmak için bankanın referans veya açıklama sütununu da seçebilirsiniz. İki dosya da tarayıcınızda kalır.

Banka CSV dosyasının ilk satırına sütun adlarını ekleyin. Stripe dışa aktarımındaki tutarlarda ondalık ayırıcı olarak nokta kullanın.

## Aktarım bazında eşleşmeleri, ücretleri ve iadeleri kontrol edin

Araç, Stripe satırlarını aktarım kimliğine göre gruplandırır, net tutarları toplar ve aynı para birimindeki ücretlerle iadeleri gösterir. Önce benzersiz bir aktarım kimliği, referans kodu veya takip kimliği arar. Referans eşleştiği hâlde tutar veya para birimi farklıysa satır inceleme için raporda kalır. Referans yoksa Stripe aktarım tarihine en fazla üç gün uzaklıkta aynı tutar ve para biriminde tek bir banka girişi eşleşme olarak önerilir.

Birden fazla banka girişi veya aktarım eşleşebiliyorsa seçim yapmadan önce hesap ekstresini kontrol edin. Stripe aktarım tarihi bir raporlama tarihidir. Banka para girişini başka bir gün kaydedebilir. Banka dosyasındaki diğer para girişleri eşleşmemiş olarak görünebilir.

## Takip etmek için farkları dışa aktarın

Önerilen eşleşmeleri, tutar veya para birimi farklarını ve eşleşmeyen satırları CSV olarak kaydetmek için **Farkları dışa aktar** seçeneğini kullanın. Her kaydı orijinal dosyalarda bulmak için aktarım kimliğini ve hesap ekstresindeki satır numarasını kullanın. Dışa aktarma alanları ve otomatik aktarımların zamanlaması için [Stripe aktarım mutabakatı raporuna](https://docs.stripe.com/reports/payout-reconciliation) bakın.

Fark, banka hesabına yatan tutardan Stripe net tutarı çıkarılarak hesaplanır. İki tutarın para birimi aynı olmalıdır.
