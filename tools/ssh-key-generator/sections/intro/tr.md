## SSH anahtar çifti nedir?

SSH anahtar çifti, sunuculara, Git barındırıcılarına, dağıtım sistemlerine ve diğer SSH tabanlı hizmetlere kimlik doğrulamak için kullanılan bir açık anahtar ve özel anahtardan oluşur. Açık anahtar paylaşılabilir. Özel anahtar gizli kalmalıdır.

Bu oluşturucu, Ed25519, RSA, ECDSA ve ML-DSA-44 + Ed25519 anahtar çiftlerini OpenSSH biçiminde tamamen tarayıcınızda oluşturur. Ayrıca bir anahtarı doğrularken OpenSSH'nin yaygın olarak gösterdiği kompakt değer olan SHA-256 parmak izini de gösterir.

## Bu araç ne zaman kullanılır?

- Test sunucusu, Git uzak deposu, konteyner veya geçici laboratuvar ortamı için geliştirme anahtarı oluşturun.
- Yeni SSH erişimi için modern, kompakt bir varsayılan gerektiğinde Ed25519 anahtarı oluşturun.
- Daha eski bir hizmet Ed25519 desteklemediğinde RSA anahtarı oluşturun.
- Özel anahtarı cihazınızda tutarken açık anahtarı `authorized_keys` içine kopyalayın.

## Algoritma nasıl seçilir?

Ed25519, küçük, hızlı ve güncel OpenSSH sürümlerince yaygın olarak desteklendiği için çoğu yeni SSH anahtarı açısından en iyi varsayılandır. RSA, eski cihazlarla, eski Git sunucularıyla veya halen RSA anahtarları bekleyen ilke gereksinimleriyle uyumluluk için yararlıdır.

RSA için 4096 bit temkinli bir varsayılan değerdir. Daha küçük 2048 bit anahtarlar daha hızlıdır ve hala yaygındır, ancak birçok ekip artık uzun süre kullanılacak yeni anahtarlar için 3072 veya 4096 biti tercih ediyor.

ECDSA için P-256, P-384 ve P-521 eğrileri kullanılabilir. Bağlanacağınız sistemin desteklediği eğriyi seçin.

ML-DSA-44 + Ed25519, SSH kimlik doğrulamasında kullanılan kuantum sonrası hibrit imza algoritmasıdır. Oluşturulan `ssh-mldsa44-ed25519` anahtarı, [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6) sürümünde varsayılan olarak etkin olan biçimi kullanır. Hem istemcinin hem sunucunun bu biçimi desteklediğini kontrol edin. İstemci ve sunucu, `mlkem768x25519-sha256` gibi bir kuantum sonrası anahtar değişim yöntemini oturum açma anahtarınızdan bağımsız olarak belirler.

FIDO2 anahtarı oluşturmak için güvenlik anahtarınızı bağlayın ve cihazınızda `ssh-keygen -t ed25519-sk` komutunu çalıştırın. Kimlik doğrulayıcınız ECDSA gerektiriyorsa `ssh-keygen -t ecdsa-sk` komutunu kullanın. Oturum açmak için kimlik doğrulayıcıya ihtiyacınız vardır.

## Nelere dikkat edilmeli?

- Özel anahtar şifrelemesi varsayılan olarak açıktır. Kişisel anahtarınız için uzun ve benzersiz bir parola cümlesi kullanın. Otomasyon veya geçici kullanım için şifrelemeyi kapatabilirsiniz.
- Özel anahtarı `chmod 600 <key-file>` gibi kısıtlayıcı izinlerle saklayın.
- Özel anahtarları destek taleplerine, sohbete, günlüklere veya bilinmeyen web sayfalarına yapıştırmayın.
- Özel anahtarı içeren bir dizüstü bilgisayar, CI gizli değeri veya yedek açığa çıkmış olabilirse anahtarları yenileyin.
