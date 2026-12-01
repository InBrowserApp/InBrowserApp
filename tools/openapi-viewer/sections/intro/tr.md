## Yerel bir dosyadan OpenAPI belgelerini inceleyin

YAML veya JSON biçimindeki OpenAPI dosyanızı açın ya da içeriğini yapıştırıp **Belgeleri görüntüle** seçeneğini kullanın. Görüntüleyici, OpenAPI 3.0 ve 3.1 belgelerini içinde arama yapabileceğiniz bir başvuru kaynağına dönüştürür. Geliştirme sırasında API sözleşmesini kontrol etmek, size gönderilen bir belirtimi incelemek veya bir uç noktanın hangi alanları kabul ettiğini öğrenmek için kullanın. Belge tarayıcınızda kalır.

## Bir uç noktanın ne kabul ettiğini ve ne döndürdüğünü görün

**Örneği kullan** seçeneğine tıklayın, ardından `GET /books/{id}` uç noktasını seçin. **Parametreler** bölümünde `id` değerinin zorunlu bir yol parametresi olduğunu görürsünüz. **Yanıtlar** bölümünde `200` yanıtını genişletin ve yeniden kullanılabilir şemayı incelemek için `Book` öğesini seçin. Bir yazma işlemini incelemek için `POST /books` uç noktasını seçin ve **İstek gövdesi** bölümünden içerik türüne, şemaya ve belirtimde yer alan örneklere bakın.

## Birden çok dosyaya bölünmüş bir belirtimi açın

Görüntüleyici, `#/components/schemas/Book` gibi belge içi başvuruları izler. Bir başvuru başka bir dosyaya veya URL’ye işaret ediyorsa dosyaları tek bir OpenAPI belgesinde birleştirip o kopyayı açın. Belirtimin zaten erişilebilir olan bölümlerini incelemeye devam edebilirsiniz.
