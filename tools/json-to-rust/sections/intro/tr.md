## JSON’dan Rust yapıları oluşturun

Bir API yanıtı yapıştırın veya UTF-8 JSON dosyası açın. Kök tür adı seçin, ardından Rust kodunu kopyalayın veya `.rs` dosyası indirin. Oluşturucu yerel çalışır. Örnek değerler koda girmez, ancak özgün anahtarlar dahil edilir.

`{"userId":42,"active":true}` için yapıda `user_id: i64` ve `active: bool` alanları bulunur. `#[serde(rename = "userId")]` özniteliği JSON anahtarını korur. İç içe nesneler kendi yapılarını alır.

## Serde ile yanıtın seri durumunu çözün

Cargo projenizde `cargo add serde --features derive` ve `cargo add serde_json` komutlarını çalıştırın. Varsayılan kök adıyla JSON dizesini ayrıştırmak için `serde_json::from_str::<Response>(text)` kullanın. Dönen `Result` değerini uygulamanızda işleyin.

Üst düzey dizide `Response`, `Vec` için bir tür takma adıdır. `[{"id":1,"name":"Ada"},{"id":2}]` içinde ikinci öğe adı içermez. Alan `Option<String>` olur. Eksik ve null değerlerin ikisi de `None` olarak seri durumdan çıkar ve bu değer varsayılan olarak `null` biçiminde serileştirilir.

## Çıkarılan türleri kontrol edin

Tam sayılar mümkün olduğunda `i64` veya `u64` kullanır. Kayan noktalı değerler, ondalıkları yuvarlayabilen `f64` kullanır. Karma türler, boş diziler ve yalnızca null görülen alanlar `serde_json::Value` gerektirebilir. Çok büyük sayılar duyarlılık kaybedebilir veya ayrıştırıcının aralığını aşabilir. Oluşturulan türlere güvenmeden önce başka örnekleri kontrol edin. JSON ayrıştırılamıyorsa [JSON biçimlendiriciyle](../json-formatter/) inceleyin.
