## Cara menyemak Dockerfile

Tampal Dockerfile atau pilih **Buka fail**, kemudian pilih **Semak Dockerfile**. Pilih hasil semakan untuk pergi ke baris dan lajurnya. **Muatkan contoh** menyediakan Dockerfile dengan ralat dan amaran supaya anda boleh mencuba aliran kerja ini. Semakan berjalan dalam pelayar anda.

## Fahami ralat dan amaran

Ralat menandakan masalah seperti arahan `FROM` yang tiada, arahan yang tidak dikenali atau argumen yang tidak sah. Contohnya, `COPY` memerlukan sumber dan destinasi. Amaran termasuk arahan yang tidak lagi disyorkan seperti `MAINTAINER` dan arahan berulang seperti `CMD`. Kekalkan `CMD` yang sesuai untuk setiap peringkat dan gunakan `LABEL` untuk metadata imej. Amaran pilihan mengingatkan anda supaya menyemak versi sintaks Dockerfile yang menyokong pilihan tersebut. Hasil menunjukkan diagnostik asal penghurai bersama penerangan yang diterjemahkan.

## Semak Dockerfile berbilang peringkat

Setiap `FROM` memulakan satu peringkat binaan. Berikan nama unik kepada setiap peringkat apabila menggunakan `AS`, supaya rujukan seperti `COPY --from=build` dapat mengenal pasti peringkat yang dimaksudkan. Penyemak memeriksa arahan dan argumennya dalam teks yang diberikan. Docker juga boleh menyelesaikan konteks binaan bernama, imej asas dan fail yang dirujuk oleh arahan tersebut. [Rujukan Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Semak projek dengan Docker

Jalankan `docker build --check .` dari direktori projek anda untuk menjalankan semakan BuildKit menggunakan konteks binaan dan versi sintaks Dockerfile projek anda. Untuk nama Dockerfile yang lain, gunakan `docker build --check -f Dockerfile.dev .`. Ini boleh mengenal pasti masalah yang bergantung pada konteks, seperti sumber yang dikecualikan oleh `.dockerignore`. [Semakan binaan Docker](https://docs.docker.com/build/checks/)
