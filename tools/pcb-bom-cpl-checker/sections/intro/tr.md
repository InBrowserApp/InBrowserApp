## Siparişten önce PCB montaj dosyalarını kontrol edin

PCB malzeme listesini (BOM) ve karşılık gelen bileşen yerleşim listesini (CPL) açın. CPL, pick-and-place veya centroid dosyası olarak da bilinir. Denetleyici `R1`, `C12` ve `U3` gibi bileşen referanslarını eşleştirir. Yalnızca tek dosyada bulunan referansları gösterir, dosyalardan herhangi birinde yinelenen kayıtları işaretler ve yerleşim satırlarındaki X ve Y koordinatlarının sayısal olup olmadığını kontrol eder.

Aynı kart revizyonundan dışa aktarılmış ve monte etmek istediğiniz bileşenleri içeren dosyaları kullanın. Dosyalar tarayıcıda yerel olarak okunur.

## Karşılaştırma sonuçlarını okuyun

- **CPL dosyasında eksik**, malzeme listesindeki bir bileşen için yerleşim satırı bulunamadığı anlamına gelir. Bileşenin kılıfının (footprint) konumlar dışa aktarılırken hariç tutulup tutulmadığını veya bileşen referansının değişip değişmediğini kontrol edin.
- **BOM dosyasında eksik**, bir yerleşim satırının malzeme listesinde karşılığı olmadığı anlamına gelir. İki dosyanın da aynı tasarım revizyonuna ve montaj varyantına ait olduğunu kontrol edin.
- **Yinelenen bileşen referansı**, aynı referansın bir dosyada birden fazla görünmesi demektir. Listelenen satır numaralarıyla tekrar eden kaydı bulun. Bu kayıt, bileşenleri gruplayan bir BOM satırının içinde de olabilir.
- **Eksik veya geçersiz X/Y koordinatı**, yerleşim satırındaki bir koordinatın boş ya da okunamaz olduğu anlamına gelir. Kartın yerleşim başlangıç noktasıyla uyumluysa sıfır ve negatif koordinatlar geçerlidir.

Test noktaları, hizalama işaretleri (fiducial) veya DNP (monte edilmez) olarak işaretlenen bileşenler tasarım gereği yalnızca bir dosyada yer alabilir. Hangi farkların düzeltilmesi gerektiğine rapora bakarak karar verin. Dönüş açısını, kart yüzünü ve parça numaralarını PCB düzenleyicinizde veya montaj hizmetinizde kontrol edin.

## BOM ve yerleşim dosyalarını hazırlayın

CSV, TSV veya XLSX dosyalarını seçin. CPL için KiCad'in metin biçimindeki konum dosyasını da kullanabilirsiniz. Bileşen referans sütunlarının yaygın başlıkları `Designator`, `Reference` ve `Ref`, konum sütunlarının başlıkları ise `Mid X` / `Mid Y` veya `PosX` / `PosY` biçimindedir. Denetleyici, XLSX dosyasında gerekli sütunları içeren ilk çalışma sayfasını kullanır.

`R1, R2, R3` gibi bir BOM hücresi üç referans olarak sayılır. Yerleşim tablosunda her satır için bir referans kullanın. Gruplanmış bir BOM satırının, yinelenen bir yerleşimin ve eksik bir koordinatın raporda nasıl göründüğünü görmek için örnek dosyaları deneyin.

[JLCPCB pick-and-place dosyası gereksinimleri](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [KiCad PCB düzenleyicisinde dışa aktarma belgeleri](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
