## Filament beslemesi nasıl ölçülür?

Tahrik dişlisini veya ekstrüderi değiştirdikten sonra bilinen bir uzunluk istediğinizde yazıcının ne kadar filament çektiğini kontrol edin. Marlin’de mevcut mm başına E-adımını veya Klipper ekstrüder yapılandırmasındaki `rotation_distance` değerini okuyun. Test sırasında dişli oranını ve mikro adım ayarlarını değiştirmeyin.

Filamenti yavaşça beslemek için yazıcınızın prosedürünü izleyin. İşaretin görünür kalması için ekstrüder girişinden yeterince uzağa işaret koyun. Besleme öncesinde ve sonrasında girişten işarete kadar ölçün. Filamentin ne kadar hareket ettiğini zaten biliyorsanız gerçek uzunluğu seçin. Nozülden çıkan teli değil giren filamenti ölçün.

Örneğin 100 mm isteyin. İşaret mesafesi 120 mm’den 24 mm’ye değişirse gerçek besleme `120 − 24 = 96 mm` olur. Bu, istenenden 4 mm yani %4 eksiktir.

## Marlin ve Klipper neden ters düzeltmeler kullanır?

- **Marlin** bir milimetre hareket için gereken adım sayısını saklar. Mevcut değeri istenen beslemeyle çarpıp gerçek beslemeye bölün. Bu örnekte mm başına `93 × 100 / 96 = 96.875` adım elde edilir.
- **Klipper** dönüş başına hareket mesafesini kullanır. Mevcut değeri gerçek beslemeyle çarpıp istenen beslemeye bölün. Burada `22.68 × 96 / 100 = 21.7728` olur. Üç ondalığa yuvarlanan yeni değer `21.773` olur.

Hesaplayıcı yalnızca ondalık noktalı sayıyı kopyalar ve yazıcıya bağlanmaz. Ayarı uygulamak ve yeniden test etmek için bellenim belgelerinizi izleyin. [Klipper dönüş mesafesi kılavuzuna](https://www.klipper3d.org/Rotation_Distance.html) bakın.

## Ölçüm ne zaman tekrarlanmalı?

Ölçümler arasında fark varsa kalibrasyonu değiştirmeden önce dişli kaymasını, makara direncini veya kısmi tıkanmayı kontrol edin. Besleme tutarlı olsa bile dilimleyicinin akış çarpanı yanlışsa veya hotend filamenti yeterince hızlı eritemiyorsa baskı kötü olabilir. [Hacimsel akış hızını](/tr/tools/3d-printing-flow-rate-calculator/) ayrıca kontrol edin. Sonraki baskıyı planlamak için [makaradaki kalan filamenti tahmin edin](/tr/tools/remaining-filament-calculator/).
