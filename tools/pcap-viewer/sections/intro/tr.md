## PCAP veya PCAPNG yakalama dosyası açma

**Yakalama dosyasını aç** seçeneğini kullanın veya bir `.pcap` ya da `.pcapng` dosyasını görüntüleyiciye bırakın. Wireshark, tcpdump veya başka bir paket yakalama aracıyla oluşturulmuş bir dosya kullanın. Örnekte hem UDP hem de TCP iletişimleri gösterilir. Dosyalar cihazınızda bir tarayıcı çalışanı tarafından okunur.

## Paket zamanlarını, adreslerini ve uzunluklarını okuma

**Paketler** bölümünde her çerçeve yakalanma sırasına göre listelenir. Zaman, tablonun üzerinde gösterilen ilk zaman damgasından itibaren saniye cinsinden ölçülür. Paket uzunlukları, yakalama sırasında kaydedilen özgün uzunluklardır. Yakalama ayarlarına bağlı olarak daha az bayt kaydedilmiş olabilir. Trafiği hızla bulmak için protokol, IP adresi veya bağlantı noktasına göre filtreleyin.

## İletişimleri karşılaştırma ve desteklenen biçimleri inceleme

**İletişimler** bölümü, iki uç nokta arasındaki trafiği her iki yönde gruplandırır ve paket sayılarını ve özgün bayt miktarlarını toplar. Görüntüleyici Ethernet, ham IP, loopback ve Linux cooked yakalama dosyalarını tanır; IPv4, IPv6, TCP, UDP, ICMP ve ARP başlıklarını okur. Diğer bağlantı türlerinde de dosyada varsa paket zamanları ve uzunlukları gösterilir. Önizleme en fazla 200.000 paket okur ve bu paketleri özetler. Paket içerikleri önizlemede gösterilmez.
