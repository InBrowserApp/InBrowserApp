## SVG simgelerini tek bir sprite dosyasında birleştirme

İki veya daha fazla SVG dosyası seçin ya da örneği deneyin. Oluşturucu her simgeyi bir `<symbol>` öğesine yerleştirir ve dosya adından benzersiz bir sembol kimliği önerir. Her simgenin görüntüleme alanını ve en boy oranını korur. Renk geçişlerinin, maskelerin ve kırpma yollarının birbirine karışmaması için dahili başvuruları yeniden adlandırır. Önizlemeleri kontrol edin ve eklemek istemediğiniz simgeleri kaldırın.

## Sprite dosyasını indirme ve simgeleri HTML'de kullanma

`sprite.svg` dosyasını indirin ve HTML sayfanızla aynı siteye yerleştirin. Bir simgenin yanındaki kopyalama düğmesi, `sprite.svg#home` gibi bir `<use>` başvurusu içeren `<svg>` öğesini kopyalar. Dosya yolunu, genişliği ve yüksekliği sayfanıza göre ayarlayın. Kopyalanan kod simgeyi dekoratif olarak işaretler. Simge tek başına anlam taşıyorsa dış SVG öğesine bir metin etiketi verin ve `aria-hidden` özniteliğini kaldırın.

## Yeniden kullanılabilir bir simge seti için SVG dosyalarını hazırlama

`viewBox` veya açık boyut değerleri içeren, kendi kendine yeterli SVG simgeleri kullanın. Statik CSS kuralları, biçimlendirdikleri öğelere taşınabilir. Medya sorgularına veya etkileşime bağlı stilleri, simgeyi eklemeden önce statik SVG özniteliklerine ya da satır içi stillere dönüştürün. Betikler, düzenleyici üst verileri ve gömülü HTML çıktıya dahil edilmez. Dosyalar tarayıcınızda işlenir.
