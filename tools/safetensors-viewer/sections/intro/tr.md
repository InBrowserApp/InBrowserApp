## Safetensors model dosyasını inceleme

Tensörleri görmek için yerel bir `.safetensors` dosyasını açın veya sürükleyip bırakın. Bir kontrol noktasını, LoRA adaptörünü ya da bölünmüş bir modelin tek parçasını inceleyebilirsiniz. Görüntüleyiciyi denemek için örnek dosyayı kullanın. Tarayıcınız başlığın uzunluğunu belirten ön eki ve JSON başlığını okur. Bu sayede birkaç gigabaytlık bir dosyayı bile model ağırlıklarını belleğe veya sunucuya yüklemeden inceleyebilir.

## Tensör adlarını, boyutlarını ve veri türlerini bulma

Katman veya parametre adını arayın. Örneğin `encoder` ya da `weight` yazın. Her satırda tensörün belirtilen boyutları, veri türü ve kapladığı bayt sayısı gösterilir. Örneğin `[768, 768]` bir matrisi belirtir. `F16` 16 bit kayan noktayı, `BF16` ise bfloat16 biçimini belirtir. Katmanları karşılaştırmak veya bir kontrol noktasında beklediğiniz tensör adlarının ve boyutların bulunup bulunmadığını görmek için bu bilgileri kullanın.

## Kontrol noktalarından ve LoRA adaptörlerinden meta veri okuma

Safetensors, dosya başlığında özel metin alanları saklayabilir. Dosyayı dışa aktaran araca bağlı olarak bu alanlarda eğitim ayarları, dosyayı yazan kütüphane veya ağırlık biçimi yer alabilir. Meta verileri JSON olarak kopyalayıp notlarınızla birlikte saklayın. Her model parçasını ayrı ayrı açarak kendi tensörlerini ve alanlarını görebilirsiniz.
