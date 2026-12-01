## PGP veya GPG dosya imzası nasıl doğrulanır?

İndirilen dosyayı, ardından ona ait **Ayrık imza** dosyasını seçin. İmza dosyası adları genellikle `.asc`, `.sig` veya `.gpg` ile biter. **Açık anahtar** bölümünden yayıncının açık anahtar dosyasını seçin veya ASCII zırhlı metnini yapıştırın. **İmzayı doğrula** seçeneğini seçin. Tarayıcı üç girdiyi de yerel olarak işler.

## Dosyaya ait imzayı bulun

Ayrık imza, `release.tar.gz` yanındaki `release.tar.gz.asc` gibi ayrı bir OpenPGP dosyasıdır. Her iki dosya için aynı sürümü ve platformu seçin. Örneğin karşılık gelen GnuPG komutu `gpg --verify release.tar.gz.asc release.tar.gz` şeklindedir. Metin modu imzaları doğrulama sırasında satır sonlarını normalleştirir. İndirmeyi sağlandığı özgün haliyle kullanın.

## İmzalayanı ve açık anahtarın parmak izini kontrol edin

Geçerli bir imza dosyayla ve sağlanan bir açık anahtarla eşleşir. Açık anahtarın parmak izini güvendiğiniz bir kaynakta yayımlanan parmak iziyle karşılaştırın. Eşleşen açık anahtar yoksa o sürümü imzalamak için kullanılan açık anahtarı edinin. Beklenen anahtarla imza doğrulanamazsa indirilen dosya ve ayrık imzanın birbirine ait olduğunu kontrol edin.
