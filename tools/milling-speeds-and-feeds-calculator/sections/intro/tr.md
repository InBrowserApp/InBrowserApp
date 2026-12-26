## Freze kesme hızı ve ilerleme nasıl hesaplanır?

Malzeme ve işlem için takım üreticisinin önerdiği kesme hızı ve diş başına ilerlemeyle başlayın. Etkin kesme çapını ve her devirde kesen diş sayısını girin. Standart dört ağızlı bir parmak freze için 4 girin. Birim değiştirildiğinde girdiler dönüştürülür; böylece metrik bir CNC router üzerinde inç esaslı bir tablo kullanabilirsiniz.

### Kesme hızından iş mili devrine

Bir devirde kesici ağız `π × çap` kadar yol alır. Çap milimetre ve kesme hızı m/dak cinsindeyse `RPM = 1000 × kesme hızı / (π × çap)` kullanın. İnç ve yüzey fiti/dakika (SFM) için 1000 yerine 12 kullanın.

Diş başına ilerleme (takım tablolarında sıklıkla talaş yükü olarak adlandırılır), kesicinin art arda gelen dişler arasında aldığı yoldur. Devir başına ilerleme için bunu etkin diş sayısıyla, ardından tabla ilerlemesini mm/dak veya inç/dak (IPM) cinsinden bulmak için iş mili devriyle çarpın.

### Tezgâh hedefe ulaşamıyorsa ne olur?

120 m/dak kesme hızında 10 mm çaplı bir kesici yaklaşık 3819,72 dev/dak verir. Dört diş ve diş başına 0,05 mm ile devir 3819'a aşağı yuvarlandığında `3819 × 4 × 0,05 = 763,8 mm/min` elde edilir.

İlerleme 600 mm/dak ile sınırlanırsa aynı diş başına ilerlemeyi korumak için iş mili `600 / (4 × 0,05) = 3000 RPM` değerine yavaşlamalıdır. Gerçek kesme hızı yaklaşık 94,25 m/dak değerine düşer. İş milinin maksimum devri daha düşükse bu sınır önceliklidir.

Bulunan devrin iş milinin minimum değerinden yüksek ve düşük kesme hızının takım ile iş parçasına uygun olduğunu kontrol edin. Radyal kavrama, talaş incelmesi, takım çıkıntısı ve tezgâh rijitliği uygun diş başına ilerlemeyi etkiler. Hesaplayıcı bu etkenleri telafi etmez.

Dairesel delik düzenlerinde merkez koordinatları için [Cıvata Dairesi Hesaplayıcıyı](/tr/tools/bolt-circle-calculator/) kullanın. İş hazırlığından önce bir [CAD çizimini de ölçebilirsiniz](/tr/tools/cad-measurement/).
