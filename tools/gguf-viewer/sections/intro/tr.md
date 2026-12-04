## GGUF dosyası çevrimiçi nasıl açılır?

Cihazınızdan bir `.gguf` dosyası seçin, dosyayı buraya sürükleyip bırakın ya da örneği deneyin. Görüntüleyici GGUF v2 ve v3 başlıklarını okur ve dosyada belirtilen mimariyi, dosya türünü ve tensör öğesi sayısını gösterir. Dosyanın küçük bölümlerini tarayıcınızda okuduğu için modelin ağırlıklarını belleğe yüklemeden inceleme yapabilirsiniz.

## Nicemlemeyi ve tensör boyutlarını inceleme

**Tensörler** sekmesinde ada göre arama yapın. Her satır, tensörün boyutlarını GGUF sırasıyla ve `F16`, `Q4_K` veya `Q8_0` gibi GGML türünü gösterir. Dosya türü, model için bildirilen nicemleme bileşimini belirtir. Tensörler farklı türlerde olabilir. Model birden fazla dosyaya bölünmüşse her dosya kendi parçasındaki (shard) tensörleri ve öğe sayısını gösterir.

## GGUF meta verilerini inceleme

**Meta veriler** sekmesinde `general.architecture`, bağlam uzunluğu veya belirteçleyici (tokenizer) ayarları gibi anahtarları arayın. Belirteç sözlükleri gibi büyük meta veri dizilerinde öğe sayısı ve kısa bir önizleme gösterilir. Modeli llama.cpp veya Ollama gibi bir çalışma ortamında açmadan önce tensör ve meta veri tablolarını inceleyin.

[GGUF biçim belirtimi](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Hugging Face GGUF kılavuzu](https://huggingface.co/docs/hub/gguf)
