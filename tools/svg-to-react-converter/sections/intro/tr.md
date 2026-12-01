## SVG kodunu React bileşenine dönüştürün

Bir tasarım aracından SVG kodu yapıştırın veya bir `.svg` dosyası açın. Renk geçişinin ve konturlu bir yolun React koduna nasıl aktarıldığını görmek için örneği deneyin. Dönüştürücü SVG'nin `viewBox` değerini, şekillerini ve renk geçişi, maske, kırpma yolu gibi tanımlarını korur. `className`, `strokeWidth` ve `fillRule` gibi React öznitelikleri kullanır ve satır içi CSS bildirimlerini `style` nesnesine dönüştürür.

## JSX veya TSX seçip bileşeni kullanın

Bileşene `ArrowIcon` gibi bir ad verin. JavaScript için JSX, SVG prop'larının tipleriyle birlikte TypeScript için TSX seçin. Kodu kopyalayın veya `.jsx` ya da `.tsx` dosyası olarak indirin. Bileşen `export default` ile dışa aktarılır. Bileşeni React projenize aktarın, ardından kök SVG öğesine `className`, `width`, `height` veya `aria-label` gibi prop'lar iletin. Kod, modern JSX dönüşümünü kullanır.

## Gömülü stilleri ve referansları kontrol edin

Dönüştürme tarayıcınızda gerçekleşir. Önizleme SVG'yi görsel olarak gösterir. Harici yazı tipleri ve görseller önizlemede görünmeyebilir. Betikler, satır içi olay işleyicileri, düzenleyici meta verileri ve `foreignObject` içindeki gömülü HTML bileşene aktarılmaz. Yerel kimlikler ve CSS seçicileri olduğu gibi kalır. Bir sayfadaki birden fazla SVG'de aynı ad kullanılıyorsa veya kimlik içeren tek bir bileşeni birden fazla kez görüntülüyorsanız benzersiz kimlikler ve CSS seçicileri kullanın.
