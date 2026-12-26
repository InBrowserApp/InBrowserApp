## %99,9 çalışma süresi ne kadar kesintiye izin verir?

Bir hizmet seviyesi anlaşması (SLA) %99,9 kullanılabilirlik vaat edebilir. Kesintisiz çalışan bir hizmette ölçüm döneminin %0,1'i kesintilere kalır. 30 günde izin verilen süre **43 dakika 12 saniye**, 31 günde **44 dakika 38,4 saniyedir**. Artık yılda 366 gün dahil, anlaşmanızdaki gün sayısını kullanın.

## Bir olayı hedefinizle karşılaştırın

Hazır bir değer seçin veya yüzdeyi, ardından gün sayısını girin. Gerçekleşen kullanılabilirlik için hizmetin kullanılamadığı dakikaları toplayın. Çakışan olayları yalnızca bir kez sayın. Örneğin 30 günde 45 dakika kesinti yaklaşık %99,89583 kullanılabilirlik sağlar ve %99,9 hedefinin kesinti sınırını **1 dakika 48 saniye aşar**.

- İzin verilen kesinti (dakika) = gün × 1.440 × (1 − hedef yüzdesi / 100).
- Gerçekleşen kullanılabilirlik (%) = 100 × (1 − kesinti dakikası / toplam dakika).

Kesinti sürelerini toplamak için [zaman hesaplayıcıyı](../time-adder/) kullanın. Saniyeleri dakikaya çevirmek için 60'a bölün. Olay bildirmeden hedefleri karşılaştırmak için kesinti alanını boş bırakın.

## Kesinti olarak ne sayılır?

Bu hesaplama kesintisiz 7/24 hizmet varsayar. Sağlayıcınızın planlı bakım, kısmi kesinti ve hariç tutulan dönemlere ilişkin kurallarını kontrol edin. Başarılı isteklere dayalı bir anlaşma için istek sayıları gerekir. Yalnızca mesai saatlerinde işleyen destek süresi için [mesai saati hesaplayıcısını](../business-hours-calculator/) kullanın.
