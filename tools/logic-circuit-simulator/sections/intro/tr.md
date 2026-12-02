## Dijital mantık devresi kurma ve sınama

Bu çevrimiçi mantık kapısı simülatöründe giriş anahtarları, mantık kapıları ve çıkış göstergeleriyle kombinasyonel bir devre kurabilirsiniz. Simülatör tarayıcınızda çalışır ve bir girişi veya bağlantıyı değiştirdiğiniz anda sonucu gösterir.

1. Bir örneği açın veya **Boş devre** seçeneğini seçin. Bileşen listesinden bir giriş anahtarı, çıkış göstergesi veya mantık kapısı ekleyin.
2. Bir bileşenin sağındaki çıkış ucunu, ardından başka bir bileşenin solundaki giriş ucunu seçin. Bir çıkış birden fazla girişi besleyebilir. Bağlı bir girişe yeni bir kaynak seçerseniz eski bağlantı değişir.
3. Giriş anahtarlarını `0` ile `1` arasında değiştirin. Devre alanındaki değerler anında güncellenir. Bir bağlantıyı silmek için bağlı giriş ucunu seçin ve **Bağlantıyı kaldır** düğmesine basın. Önceki düzeni veya bağlantıyı geri getirmek için **Geri al** düğmesini kullanın.

## Yarım toplayıcı ve tam toplayıcı örnekleri

Yarım toplayıcı `A` ve `B` adlı iki biti toplar. XOR kapısı toplam biti `S`'yi, AND kapısı elde biti `C`'yi üretir. İlk örnekte `A = 0` ve `B = 1` olduğundan `S = 1` ve `C = 0` olur. İki girişi de `1` yapınca ikili sonuç `10` olur. Toplam biti `0`, elde biti `1` olur.

Tam toplayıcının üçüncü girişi `Cin` adlı elde girişidir. **Tam toplayıcı** örneğinde iki XOR kapısının, iki AND kapısının ve bir OR kapısının üç girişten `S` ve `Cout` değerlerini nasıl elde ettiğini görebilirsiniz. Üç girişi de `1` yapın. Toplam biti de elde çıkışı da `1` olur.

## Kapılar ve sinyaller ne anlama gelir?

- **AND**, iki giriş de `1` olduğunda `1` verir. **OR** için en az bir girişin `1` olması yeterlidir.
- **XOR**, girişler farklı olduğunda `1` verir. **XNOR** ise girişler aynı olduğunda `1` verir.
- **NOT**, tek girişin değerini tersine çevirir. **NAND**, AND sonucunu, **NOR** da OR sonucunu tersine çevirir.

Kısa çizgi (`–`), sinyalin bilinmediği anlamına gelir. Sinyalin geldiği bileşenlerde boş giriş ucu olup olmadığını kontrol edin. Bazı kapılar sonucu tek girişten de belirleyebilir. Örneğin AND kapısı, girişlerinden biri `0` olduğunda `0` verir. Simülatör, kombinasyonel mantığı anlık sinyal yayılımıyla hesaplar. Önceki duruma bağlı olabilen geri besleme döngülerine izin vermez.
