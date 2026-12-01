## Dockerfile nasıl denetlenir?

Dockerfile içeriğini yapıştırın veya **Dosya aç** seçeneğini kullanın, ardından **Dockerfile’ı denetle** düğmesine basın. İlgili satır ve sütuna gitmek için bir sonucu seçin. **Örneği yükle** seçeneği, aracı denemeniz için bir hata ve bir uyarı içeren Dockerfile yükler. Denetim tarayıcınızda çalışır.

## Hataları ve uyarıları okuyun

Hatalar eksik `FROM` talimatı, tanınmayan talimat veya geçersiz argüman gibi sorunları gösterir. Örneğin, `COPY` için kaynak ve hedef gerekir. Uyarılar, `MAINTAINER` gibi artık önerilmeyen veya `CMD` gibi tekrarlanan talimatları işaretler. Her aşamada uygun `CMD` talimatını bırakın ve imaj meta verileri için `LABEL` kullanın. Bir seçenek uyarısı alırsanız o seçeneğin hangi Dockerfile sözdizimi sürümünde desteklendiğini kontrol edin. Sonuçlar, ayrıştırıcının özgün hata veya uyarı iletisini kendi dilinizdeki açıklamayla birlikte gösterir.

## Çok aşamalı bir Dockerfile’ı denetleyin

Her `FROM` bir derleme aşaması başlatır. `AS` kullanırken her aşamaya benzersiz bir ad verin. Böylece `COPY --from=build` gibi bir başvuru doğru aşamayı belirleyebilir. Araç, sağladığınız metindeki talimatları ve argümanlarını inceler. Docker, bu talimatların başvurduğu adlandırılmış derleme bağlamlarını, temel imajları ve dosyaları da çözümleyebilir. [Dockerfile başvuru kılavuzu](https://docs.docker.com/reference/dockerfile/)

## Projeyi Docker ile denetleyin

Proje dizininde `docker build --check .` komutunu çalıştırın. BuildKit, denetimlerde projenizin derleme bağlamını ve Dockerfile sözdizimi sürümünü kullanır. Dockerfile’ın adı farklıysa `docker build --check -f Dockerfile.dev .` komutunu kullanın. Böylece `.dockerignore` nedeniyle dışarıda bırakılan bir kaynak dosya gibi bağlama bağlı sorunları belirleyebilirsiniz. [Docker derleme denetimleri](https://docs.docker.com/build/checks/)
