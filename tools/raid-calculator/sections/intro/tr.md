## NAS cihazımda ne kadar alan olacak?

Etkin disk sayısını ve her diskin üzerinde yazan kapasiteyi girin. Örneğin dört adet 8 TB disk **32 TB** ham alan sağlar. RAID 5 ile **24 TB** (yaklaşık **21,83 TiB**) kullanılabilir ve bir disk arızasına dayanılır. RAID 6 ve RAID 10 da **16 TB** bırakır; ancak bu iki seçenek arasında herhangi iki disk arızasına dayanmayı yalnızca RAID 6 garanti eder.

## RAID düzeyleri kapasiteyi nasıl kullanır?

**S** kapasiteli **N** eşit disk için depolama verimliliği, kullanılabilir kapasitenin **N × S** ham toplamına bölünmesidir.

- **RAID 0** verileri disklere dağıtır. **N × S** alanın tamamı kullanılabilir, ancak tek bir disk arızası diziyi bozabilir.
- **RAID 1** aynı veriyi her diskte saklar. Bu hesaplayıcı çok diskli tek bir ayna varsayar; **S** alan elde edilir ve en fazla **N − 1** disk arızalanabilir. Bazı denetleyiciler yalnızca iki diskli aynaları destekler.
- **RAID 5** bir diske eşdeğer dağıtılmış eşlik kullanır ve **(N − 1) × S** bırakır. **RAID 6** çift eşlik kullanır ve **(N − 2) × S** bırakır.
- **RAID 10** verileri aynalı çiftler arasında dağıtır ve **N × S ÷ 2** bırakır. Bir çiftteki iki diskin de arızalanması diziyi bozabilir.

## Sistemim neden daha az alan gösteriyor?

Disk üreticileri **1 TB** değerini bir trilyon bayt olarak hesaplar. Bir **TiB**, **1.099.511.627.776 bayt** içerir. Bu nedenle aynı alan TiB cinsinden daha küçük bir sayıyla gösterilir. Dosya sistemi üst verileri, sistem bölümleri ve anlık görüntüler kullanılabilir alanı daha da azaltabilir.

Disk almadan önce cihazınızın desteklediği düzenleri kontrol edin. Farklı boyutlu diskler ve üreticiye özgü hibrit diziler farklı sonuçlar verebilir. RAID, silinmeye veya fidye yazılımına karşı ayrı bir yedeğin yerini tutmaz. Ağ üzerinden yedeklemenin süresini tahmin etmek için [aktarım süresi hesaplayıcısını](/tools/download-time-calculator/) kullanın.
