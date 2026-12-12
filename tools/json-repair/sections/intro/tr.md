## Geçersiz JSON nasıl düzeltilir?

Metni yapıştırın veya bir UTF-8 dosyası açın, ardından **JSON’u onar** seçeneğini seçin. Sonucu girdinizle karşılaştırın. Eklenenleri altı çizili, kaldırılanları üzeri çizili görmek için **Değişiklikleri göster** seçeneğini açın. **JSON’u kopyala** ve **JSON’u indir**, karşılaştırma görünürken bile her zaman temiz sonucu kullanır. Onarım tarayıcınızda yerel olarak yapılır.

## Hangi JSON hataları onarılabilir?

Örneğin `{name: 'Ada', active: True,}` ifadesi `{"name": "Ada", "active": true}` olur. Araç anahtarları tırnak içine alır, tek tırnakları çift tırnağa dönüştürür, Boolean değerini dönüştürür ve son virgülü kaldırır. Ayrıca yorumları ve Markdown kod bloğu sınırlarını kaldırabilir, eksik virgülleri ekleyebilir ve bazı tamamlanmamış dizileri veya nesneleri kapatabilir.

Bir API yanıtı dizinin ortasında biterse kapatma köşeli parantezi onu yeniden geçerli hale getirebilir. Bu işlem eksik kayıtları geri getiremez. Sonucu içe aktarmadan önce son öğeyi kaynakla karşılaştırın. Satır ve sütun numarası görürseniz özgün metinde o noktayı ve önceki değeri kontrol edip yeniden deneyin.

## Onarım verilerimi değiştirir mi?

Geçerli JSON değişmeden kalır. Araç metni JavaScript sayılarından yeniden oluşturmak yerine döndürdüğü için `9007199254740993` gibi bir sayı rakamlarını korur. Diğer uygulamalar dosyayı okurken büyük kimlikleri yuvarlayabilir.

Geçersiz girdiler için [jsonrepair](https://github.com/josdejong/jsonrepair) olası bir düzeltme çıkarır. Araç sonucun JSON olarak ayrıştırılabildiğini kontrol eder. Bir dize de geçerli JSON’dur ve tekrarlanan bir anahtar bu kontrolden geçebilir. Kullanmadan önce değerleri ve yapıyı inceleyin. Bir sistem belirli alanlar veya türler gerektiriyorsa sonucu ilgili JSON Schema’ya göre doğrulayın.
