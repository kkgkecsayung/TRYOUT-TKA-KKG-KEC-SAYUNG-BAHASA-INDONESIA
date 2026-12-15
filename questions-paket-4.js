/*
 * Bank soal Tryout TKA SD - Bahasa Indonesia Paket 4
 * 30 soal latihan Tryout TKA SD/MI Bahasa Indonesia sesuai kisi-kisi terbaru.
 *
 * Struktur mengikuti questions.js Paket 1, Paket 2, & Paket 3:
 * - single: jawaban tunggal; answer adalah indeks opsi (mulai dari 0)
 * - multiple: pilihan ganda kompleks; answer adalah array indeks opsi
 * - true_false: answer berisi "Benar"/"Salah" untuk tiap pernyataan
 * - passageTitle dan passage: judul dan bacaan yang ditampilkan bersama soal terkait
 *
 * File ini disiapkan sebagai bank soal Paket 4.
 */
window.TRYOUT_QUESTIONS_PAKET_4 = [
  {
    "id": 1,
    "type": "single",
    "passageTitle": "Mencegah Kebakaran Hutan melalui Gerakan Penghijauan",
    "passage": "Kebakaran hutan dan lahan sering terjadi di sejumlah wilayah Indonesia, terutama saat musim kemarau panjang melanda. Selain faktor cuaca ekstrem, kebakaran hutan kerap dipicu oleh ulah manusia yang membuka lahan perkebunan dengan cara membakar semak belukar secara sembarangan. Asap tebal yang ditimbulkan tidak hanya mengganggu kesehatan pernapasan masyarakat dan aktivitas penerbangan, tetapi juga memusnahkan habitat satwa liar serta merusak lapisan tanah.\n\nUntuk memulihkan kawasan yang hangus terbakar, pemerintah bersama relawan lingkungan menggalakkan gerakan penghijauan atau reboisasi. Bibit pohon berakar kuat dan tahan api, seperti pohon puspa dan mahoni, ditanam kembali di lahan-lahan kritis. Selain membantu menyerap air hujan agar tidak terjadi banjir bandang dan tanah longsor, pepohonan baru ini berperan penting dalam mengembalikan kesuburan tanah serta menyaring polusi udara agar lingkungan kembali asri.",
    "text": "Apa salah satu penyebab utama kebakaran hutan akibat ulah manusia berdasarkan bacaan di atas?",
    "options": [
      "Penanaman bibit pohon mahoni secara berlebihan di lahan kritis",
      "Pembukaan lahan perkebunan dengan cara membakar semak belukar sembarangan",
      "Penebangan pohon berakar kuat untuk dijadikan bahan bangunan rumah",
      "Pembuatan saluran air di sekitar hutan saat musim kemarau panjang"
    ],
    "answer": 1,
    "explanation": "Pada paragraf pertama kalimat kedua dijelaskan secara tersurat bahwa \"kebakaran hutan kerap dipicu oleh ulah manusia yang membuka lahan perkebunan dengan cara membakar semak belukar secara sembarangan.\""
  },
  {
    "id": 2,
    "type": "multiple",
    "passageTitle": "Mencegah Kebakaran Hutan melalui Gerakan Penghijauan",
    "passage": "Kebakaran hutan dan lahan sering terjadi di sejumlah wilayah Indonesia, terutama saat musim kemarau panjang melanda. Selain faktor cuaca ekstrem, kebakaran hutan kerap dipicu oleh ulah manusia yang membuka lahan perkebunan dengan cara membakar semak belukar secara sembarangan. Asap tebal yang ditimbulkan tidak hanya mengganggu kesehatan pernapasan masyarakat dan aktivitas penerbangan, tetapi juga memusnahkan habitat satwa liar serta merusak lapisan tanah.\n\nUntuk memulihkan kawasan yang hangus terbakar, pemerintah bersama relawan lingkungan menggalakkan gerakan penghijauan atau reboisasi. Bibit pohon berakar kuat dan tahan api, seperti pohon puspa dan mahoni, ditanam kembali di lahan-lahan kritis. Selain membantu menyerap air hujan agar tidak terjadi banjir bandang dan tanah longsor, pepohonan baru ini berperan penting dalam mengembalikan kesuburan tanah serta menyaring polusi udara agar lingkungan kembali asri.",
    "text": "Berdasarkan teks tersebut, manakah pernyataan yang benar mengenai manfaat gerakan penghijauan atau reboisasi? (Pilihlah lebih dari satu jawaban yang benar)",
    "options": [
      "Membantu menyerap air hujan sehingga mencegah banjir bandang dan tanah longsor.",
      "Mengembalikan kesuburan tanah dan menyaring polusi udara.",
      "Mengganggu aktivitas penerbangan akibat kepulan asap tebal di udara.",
      "Mempercepat kekeringan lahan saat musim kemarau tiba."
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "Teks menjelaskan bahwa pepohonan baru dari hasil penghijauan bermanfaat untuk menyerap air hujan pencegah banjir/longsor (pernyataan 1 benar) serta mengembalikan kesuburan tanah dan menyaring polusi udara (pernyataan 2 benar). Pernyataan 3 merupakan dampak kebakaran hutan, bukan manfaat penghijauan."
  },
  {
    "id": 3,
    "type": "true_false",
    "passageTitle": "Mencegah Kebakaran Hutan melalui Gerakan Penghijauan",
    "passage": "Kebakaran hutan dan lahan sering terjadi di sejumlah wilayah Indonesia, terutama saat musim kemarau panjang melanda. Selain faktor cuaca ekstrem, kebakaran hutan kerap dipicu oleh ulah manusia yang membuka lahan perkebunan dengan cara membakar semak belukar secara sembarangan. Asap tebal yang ditimbulkan tidak hanya mengganggu kesehatan pernapasan masyarakat dan aktivitas penerbangan, tetapi juga memusnahkan habitat satwa liar serta merusak lapisan tanah.\n\nUntuk memulihkan kawasan yang hangus terbakar, pemerintah bersama relawan lingkungan menggalakkan gerakan penghijauan atau reboisasi. Bibit pohon berakar kuat dan tahan api, seperti pohon puspa dan mahoni, ditanam kembali di lahan-lahan kritis. Selain membantu menyerap air hujan agar tidak terjadi banjir bandang dan tanah longsor, pepohonan baru ini berperan penting dalam mengembalikan kesuburan tanah serta menyaring polusi udara agar lingkungan kembali asri.",
    "text": "Tentukan apakah pernyataan-pernyataan berikut Benar atau Salah berdasarkan isi teks bacaan!",
    "statements": [
      {
        "statement": "Kebakaran hutan hanya berdampak pada kerusakan tumbuhan tanpa memengaruhi kesehatan manusia.",
        "answer": "Salah"
      },
      {
        "statement": "Pemilihan jenis pohon seperti puspa dan mahoni bertujuan agar tanaman lebih kuat bertahan di lahan kritis.",
        "answer": "Benar"
      },
      {
        "statement": "Upaya pemulihan hutan yang terbakar dilakukan bersama antara pemerintah dan relawan lingkungan.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Salah",
      "Benar",
      "Benar"
    ],
    "explanation": "(1) Salah, karena teks menyebutkan asap tebal kebakaran hutan juga mengganggu kesehatan pernapasan masyarakat. (2) Benar, pohon puspa dan mahoni dipilih karena berakar kuat dan tahan api sehingga mampu bertahan di lahan kritis. (3) Benar, tertulis jelas pada awal paragraf kedua bahwa pemerintah bersama relawan lingkungan menggalakkan gerakan penghijauan."
  },
  {
    "id": 4,
    "type": "single",
    "passageTitle": "Mencegah Kebakaran Hutan melalui Gerakan Penghijauan",
    "passage": "Kebakaran hutan dan lahan sering terjadi di sejumlah wilayah Indonesia, terutama saat musim kemarau panjang melanda. Selain faktor cuaca ekstrem, kebakaran hutan kerap dipicu oleh ulah manusia yang membuka lahan perkebunan dengan cara membakar semak belukar secara sembarangan. Asap tebal yang ditimbulkan tidak hanya mengganggu kesehatan pernapasan masyarakat dan aktivitas penerbangan, tetapi juga memusnahkan habitat satwa liar serta merusak lapisan tanah.\n\nUntuk memulihkan kawasan yang hangus terbakar, pemerintah bersama relawan lingkungan menggalakkan gerakan penghijauan atau reboisasi. Bibit pohon berakar kuat dan tahan api, seperti pohon puspa dan mahoni, ditanam kembali di lahan-lahan kritis. Selain membantu menyerap air hujan agar tidak terjadi banjir bandang dan tanah longsor, pepohonan baru ini berperan penting dalam mengembalikan kesuburan tanah serta menyaring polusi udara agar lingkungan kembali asri.",
    "text": "Makna kata \"reboisasi\" pada paragraf kedua teks di atas adalah ....",
    "options": [
      "Penebangan pohon-pohon tua di hutan lindung",
      "Penanaman kembali hutan yang telah gundul atau rusak",
      "Pembakaran semak belukar untuk membuka lahan pertanian",
      "Pemindahan satwa liar ke kebun binatang"
    ],
    "answer": 1,
    "explanation": "Dalam bacaan, kata reboisasi disandingkan dengan frasa \"gerakan penghijauan\" dan dijelaskan dengan kalimat berikutnya yakni menanam kembali bibit pohon di lahan-lahan kritis."
  },
  {
    "id": 5,
    "type": "single",
    "passageTitle": "Mencegah Kebakaran Hutan melalui Gerakan Penghijauan",
    "passage": "Kebakaran hutan dan lahan sering terjadi di sejumlah wilayah Indonesia, terutama saat musim kemarau panjang melanda. Selain faktor cuaca ekstrem, kebakaran hutan kerap dipicu oleh ulah manusia yang membuka lahan perkebunan dengan cara membakar semak belukar secara sembarangan. Asap tebal yang ditimbulkan tidak hanya mengganggu kesehatan pernapasan masyarakat dan aktivitas penerbangan, tetapi juga memusnahkan habitat satwa liar serta merusak lapisan tanah.\n\nUntuk memulihkan kawasan yang hangus terbakar, pemerintah bersama relawan lingkungan menggalakkan gerakan penghijauan atau reboisasi. Bibit pohon berakar kuat dan tahan api, seperti pohon puspa dan mahoni, ditanam kembali di lahan-lahan kritis. Selain membantu menyerap air hujan agar tidak terjadi banjir bandang dan tanah longsor, pepohonan baru ini berperan penting dalam mengembalikan kesuburan tanah serta menyaring polusi udara agar lingkungan kembali asri.",
    "text": "Jika lahan hutan di daerah perbukitan yang habis terbakar dibiarkan gundul tanpa dilakukan penghijauan hingga musim hujan tiba, bencana lanjutan yang paling mungkin terjadi bagi warga di kaki bukit adalah ....",
    "options": [
      "Lahan pertanian warga menjadi jauh lebih subur karena abu sisa kebakaran",
      "Terjadi banjir bandang dan tanah longsor karena tidak ada akar pohon yang menahan air hujan",
      "Udara di sekitar kaki bukit menjadi lebih bersih dan bebas dari polusi asap",
      "Populasi satwa liar akan meningkat pesat karena lahan menjadi lebih luas"
    ],
    "answer": 1,
    "explanation": "(Soal HOTS - Penalaran/Prediksi) Pada paragraf kedua dijelaskan bahwa pepohonan baru berfungsi menyerap air hujan agar tidak terjadi banjir bandang dan tanah longsor. Jika lahan perbukitan dibiarkan gundul saat musim hujan tiba, air hujan tidak terserap tanah dan memicu banjir bandang serta longsor ke wilayah kaki bukit."
  },
  {
    "id": 6,
    "type": "single",
    "passageTitle": "Sepatu Lusuh dan Hati yang Lapang",
    "passage": "Hujan turun rintik-rintik saat bel pulang sekolah berbunyi. Raka segera memasukkan buku-bukunya ke dalam tas. Ia melirik sepatunya yang sudah mulai menganga di bagian ujung. Sejak ayahnya sakit, Raka memang belum meminta dibelikan sepatu baru karena ia tahu ibunya harus berhemat untuk biaya pengobatan.\n\nDi teras sekolah, Doni datang menghampiri sambil memamerkan sepatu barunya yang mengilap. \"Wah, sepatumu sudah siap mangap begitu, Rak. Masih layak dipakai?\" celetuk Doni sambil tertawa kecil. Wajah Raka memerah menahan malu, namun ia hanya tersenyum tipis. \"Masih kuat kok, Don. Yang penting kakiku tidak kepanasan,\" jawab Raka tenang lalu berpamitan pulang.\n\nKeesokan harinya, hujan deras mengguyur desa mereka sejak subuh. Sepatu baru Doni terperosok ke dalam lumpur yang dalam saat ia berjalan terburu-buru. Doni panik karena sepatunya kotor dan talinya putus. Melihat hal itu, Raka yang kebetulan lewat segera mendekat. Tanpa ragu, Raka mengeluarkan tali cadangan dari dalam tasnya dan membantu membersihkan lumpur di sepatu Doni dengan tisu miliknya. Doni terdiam, merasa sangat bersalah atas ejekannya kemarin.",
    "text": "Mengapa Raka belum meminta dibelikan sepatu baru kepada ibunya?",
    "options": [
      "Karena Raka masih sangat menyayangi sepatu lamanya",
      "Karena ibunya harus berhemat untuk biaya pengobatan ayahnya",
      "Karena toko sepatu di desanya sedang tutup akibat musim hujan",
      "Karena Raka ingin menabung sendiri dari uang jajannya"
    ],
    "answer": 1,
    "explanation": "Pada paragraf pertama dijelaskan secara tersurat bahwa \"Sejak ayahnya sakit, Raka memang belum meminta dibelikan sepatu baru karena ia tahu ibunya harus berhemat untuk biaya pengobatan.\""
  },
  {
    "id": 7,
    "type": "multiple",
    "passageTitle": "Sepatu Lusuh dan Hati yang Lapang",
    "passage": "Hujan turun rintik-rintik saat bel pulang sekolah berbunyi. Raka segera memasukkan buku-bukunya ke dalam tas. Ia melirik sepatunya yang sudah mulai menganga di bagian ujung. Sejak ayahnya sakit, Raka memang belum meminta dibelikan sepatu baru karena ia tahu ibunya harus berhemat untuk biaya pengobatan.\n\nDi teras sekolah, Doni datang menghampiri sambil memamerkan sepatu barunya yang mengilap. \"Wah, sepatumu sudah siap mangap begitu, Rak. Masih layak dipakai?\" celetuk Doni sambil tertawa kecil. Wajah Raka memerah menahan malu, namun ia hanya tersenyum tipis. \"Masih kuat kok, Don. Yang penting kakiku tidak kepanasan,\" jawab Raka tenang lalu berpamitan pulang.\n\nKeesokan harinya, hujan deras mengguyur desa mereka sejak subuh. Sepatu baru Doni terperosok ke dalam lumpur yang dalam saat ia berjalan terburu-buru. Doni panik karena sepatunya kotor dan talinya putus. Melihat hal itu, Raka yang kebetulan lewat segera mendekat. Tanpa ragu, Raka mengeluarkan tali cadangan dari dalam tasnya dan membantu membersihkan lumpur di sepatu Doni dengan tisu miliknya. Doni terdiam, merasa sangat bersalah atas ejekannya kemarin.",
    "text": "Watak atau sifat tokoh Raka yang tergambar dalam cerita tersebut adalah .... (Pilihlah lebih dari satu jawaban yang benar)",
    "options": [
      "Pengertian terhadap kondisi keluarga",
      "Mudah marah dan pendendam",
      "Suka menolong tanpa membeda-bedakan",
      "Tinggi hati dan suka pamer"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Raka pengertian terhadap kondisi keuangan keluarganya saat ayahnya sakit (pernyataan 1 benar) dan tetap menolong Doni meski sebelumnya pernah diejek (pernyataan 3 benar)."
  },
  {
    "id": 8,
    "type": "true_false",
    "passageTitle": "Sepatu Lusuh dan Hati yang Lapang",
    "passage": "Hujan turun rintik-rintik saat bel pulang sekolah berbunyi. Raka segera memasukkan buku-bukunya ke dalam tas. Ia melirik sepatunya yang sudah mulai menganga di bagian ujung. Sejak ayahnya sakit, Raka memang belum meminta dibelikan sepatu baru karena ia tahu ibunya harus berhemat untuk biaya pengobatan.\n\nDi teras sekolah, Doni datang menghampiri sambil memamerkan sepatu barunya yang mengilap. \"Wah, sepatumu sudah siap mangap begitu, Rak. Masih layak dipakai?\" celetuk Doni sambil tertawa kecil. Wajah Raka memerah menahan malu, namun ia hanya tersenyum tipis. \"Masih kuat kok, Don. Yang penting kakiku tidak kepanasan,\" jawab Raka tenang lalu berpamitan pulang.\n\nKeesokan harinya, hujan deras mengguyur desa mereka sejak subuh. Sepatu baru Doni terperosok ke dalam lumpur yang dalam saat ia berjalan terburu-buru. Doni panik karena sepatunya kotor dan talinya putus. Melihat hal itu, Raka yang kebetulan lewat segera mendekat. Tanpa ragu, Raka mengeluarkan tali cadangan dari dalam tasnya dan membantu membersihkan lumpur di sepatu Doni dengan tisu miliknya. Doni terdiam, merasa sangat bersalah atas ejekannya kemarin.",
    "text": "Tentukan Benar atau Salah pernyataan mengenai alur cerita di atas!",
    "statements": [
      {
        "statement": "Raka membalas ejekan Doni dengan kata-kata yang kasar.",
        "answer": "Salah"
      },
      {
        "statement": "Sepatu baru Doni mengalami kerusakan tali karena terperosok lumpur.",
        "answer": "Benar"
      },
      {
        "statement": "Pada akhir cerita, Doni menyadari kesalahannya setelah ditolong Raka.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Salah",
      "Benar",
      "Benar"
    ],
    "explanation": "(1) Salah, Raka tidak membalas dengan kata kasar, melainkan tersenyum tipis dan menjawab dengan tenang. (2) Benar, tali sepatu baru Doni putus saat terperosok ke dalam lumpur. (3) Benar, Doni terdiam dan merasa sangat bersalah atas ejekannya kemarin."
  },
  {
    "id": 9,
    "type": "single",
    "passageTitle": "Sepatu Lusuh dan Hati yang Lapang",
    "passage": "Hujan turun rintik-rintik saat bel pulang sekolah berbunyi. Raka segera memasukkan buku-bukunya ke dalam tas. Ia melirik sepatunya yang sudah mulai menganga di bagian ujung. Sejak ayahnya sakit, Raka memang belum meminta dibelikan sepatu baru karena ia tahu ibunya harus berhemat untuk biaya pengobatan.\n\nDi teras sekolah, Doni datang menghampiri sambil memamerkan sepatu barunya yang mengilap. \"Wah, sepatumu sudah siap mangap begitu, Rak. Masih layak dipakai?\" celetuk Doni sambil tertawa kecil. Wajah Raka memerah menahan malu, namun ia hanya tersenyum tipis. \"Masih kuat kok, Don. Yang penting kakiku tidak kepanasan,\" jawab Raka tenang lalu berpamitan pulang.\n\nKeesokan harinya, hujan deras mengguyur desa mereka sejak subuh. Sepatu baru Doni terperosok ke dalam lumpur yang dalam saat ia berjalan terburu-buru. Doni panik karena sepatunya kotor dan talinya putus. Melihat hal itu, Raka yang kebetulan lewat segera mendekat. Tanpa ragu, Raka mengeluarkan tali cadangan dari dalam tasnya dan membantu membersihkan lumpur di sepatu Doni dengan tisu miliknya. Doni terdiam, merasa sangat bersalah atas ejekannya kemarin.",
    "text": "Arti kata \"menganga\" pada kalimat \"Ia melirik sepatunya yang sudah mulai menganga di bagian ujung\" adalah ....",
    "options": [
      "Berwarna kusam dan kotor",
      "Terbuka lebar atau sobek terlepas jahitannya",
      "Berukuran terlalu sempit di kaki",
      "Basah kuyup terkena air hujan"
    ],
    "answer": 1,
    "explanation": "Kata menganga pada konteks sepatu rusak bermakna bagian sol atau ujung sepatu yang terbuka lebar/terlepas dari jahitan atau lemnya."
  },
  {
    "id": 10,
    "type": "single",
    "passageTitle": "Sepatu Lusuh dan Hati yang Lapang",
    "passage": "Hujan turun rintik-rintik saat bel pulang sekolah berbunyi. Raka segera memasukkan buku-bukunya ke dalam tas. Ia melirik sepatunya yang sudah mulai menganga di bagian ujung. Sejak ayahnya sakit, Raka memang belum meminta dibelikan sepatu baru karena ia tahu ibunya harus berhemat untuk biaya pengobatan.\n\nDi teras sekolah, Doni datang menghampiri sambil memamerkan sepatu barunya yang mengilap. \"Wah, sepatumu sudah siap mangap begitu, Rak. Masih layak dipakai?\" celetuk Doni sambil tertawa kecil. Wajah Raka memerah menahan malu, namun ia hanya tersenyum tipis. \"Masih kuat kok, Don. Yang penting kakiku tidak kepanasan,\" jawab Raka tenang lalu berpamitan pulang.\n\nKeesokan harinya, hujan deras mengguyur desa mereka sejak subuh. Sepatu baru Doni terperosok ke dalam lumpur yang dalam saat ia berjalan terburu-buru. Doni panik karena sepatunya kotor dan talinya putus. Melihat hal itu, Raka yang kebetulan lewat segera mendekat. Tanpa ragu, Raka mengeluarkan tali cadangan dari dalam tasnya dan membantu membersihkan lumpur di sepatu Doni dengan tisu miliknya. Doni terdiam, merasa sangat bersalah atas ejekannya kemarin.",
    "text": "Pesan moral atau amanat yang paling tepat dari cerita tersebut adalah ....",
    "options": [
      "Kita harus selalu membawa tali sepatu cadangan ke mana pun pergi",
      "Jangan menilai seseorang dari penampilan luarnya dan tetaplah berbuat baik kepada sesama",
      "Sebaiknya kita tidak memakai sepatu baru saat musim hujan tiba",
      "Membeli barang mahal akan membuat kita dihormati oleh teman-teman"
    ],
    "answer": 1,
    "explanation": "Cerita ini menekankan bahwa kondisi fisik barang (sepatu lusuh) tidak menentukan kemuliaan hati seseorang, serta mengajarkan untuk membalas ejekan dengan kebaikan."
  },
  {
    "id": 11,
    "type": "single",
    "passageTitle": "Langkah Cerdas Menghemat Listrik di Rumah",
    "passage": "Energi listrik yang kita gunakan sehari-hari sebagian besar masih berasal dari pembangkit berbahan bakar fosil seperti batu bara yang jumlahnya terbatas. Jika digunakan secara boros, cadangan energi akan cepat menipis dan tagihan listrik bulanan membengkak. Berikut beberapa langkah sederhana yang dapat diterapkan oleh seluruh anggota keluarga di rumah:\n\n1. Cabut Steker Alat Elektronik: Peralatan seperti televisi, pengisi daya ponsel (charger), dan penanak nasi tetap menyedot aliran listrik meskipun dalam kondisi mati (standby) jika stekernya masih menancap di stopkontak.\n2. Gunakan Lampu LED: Lampu jenis LED mengonsumsi daya listrik hingga 80% lebih hemat dibandingkan lampu pijar biasa dan memiliki masa pakai yang jauh lebih lama.\n3. Atur Suhu Pendingin Ruangan (AC): Aturlah suhu AC pada angka ideal yaitu 24°C–25°C. Semakin rendah suhu yang diatur, semakin berat kerja mesin AC sehingga konsumsi listrik melonjak drastis.\n4. Manfaatkan Pencahayaan Alami: Buka tirai dan jendela pada siang hari agar sinar matahari masuk menerangi ruangan tanpa perlu menyalakan lampu.",
    "text": "Mengapa kita disarankan mencabut steker televisi meskipun televisi sudah dimatikan?",
    "options": [
      "Agar layar televisi tidak cepat rusak terkena debu",
      "Karena aliran listrik masih tersedot dalam kondisi standby",
      "Supaya remote televisi tidak kehabisan daya baterai",
      "Karena stopkontak bisa meledak jika dibiarkan kosong"
    ],
    "answer": 1,
    "explanation": "Pada poin nomor 1 disebutkan bahwa peralatan elektronik tetap menyedot aliran listrik meskipun dalam kondisi mati (standby) jika stekernya masih menancap."
  },
  {
    "id": 12,
    "type": "multiple",
    "passageTitle": "Langkah Cerdas Menghemat Listrik di Rumah",
    "passage": "Energi listrik yang kita gunakan sehari-hari sebagian besar masih berasal dari pembangkit berbahan bakar fosil seperti batu bara yang jumlahnya terbatas. Jika digunakan secara boros, cadangan energi akan cepat menipis dan tagihan listrik bulanan membengkak. Berikut beberapa langkah sederhana yang dapat diterapkan oleh seluruh anggota keluarga di rumah:\n\n1. Cabut Steker Alat Elektronik: Peralatan seperti televisi, pengisi daya ponsel (charger), dan penanak nasi tetap menyedot aliran listrik meskipun dalam kondisi mati (standby) jika stekernya masih menancap di stopkontak.\n2. Gunakan Lampu LED: Lampu jenis LED mengonsumsi daya listrik hingga 80% lebih hemat dibandingkan lampu pijar biasa dan memiliki masa pakai yang jauh lebih lama.\n3. Atur Suhu Pendingin Ruangan (AC): Aturlah suhu AC pada angka ideal yaitu 24°C–25°C. Semakin rendah suhu yang diatur, semakin berat kerja mesin AC sehingga konsumsi listrik melonjak drastis.\n4. Manfaatkan Pencahayaan Alami: Buka tirai dan jendela pada siang hari agar sinar matahari masuk menerangi ruangan tanpa perlu menyalakan lampu.",
    "text": "Manakah tindakan berikut yang sesuai dengan petunjuk penghematan listrik dalam teks di atas? (Pilihlah lebih dari satu jawaban yang benar)",
    "options": [
      "Mengatur suhu pendingin ruangan (AC) pada angka 16°C agar cepat dingin.",
      "Mengganti lampu pijar lama dengan lampu jenis LED.",
      "Membuka tirai jendela di pagi hingga siang hari untuk mengurangi pemakaian lampu.",
      "Membiarkan charger ponsel tetap terpasang di stopkontak setelah baterai penuh."
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Mengganti lampu pijar dengan LED (poin 2) dan membuka jendela pada siang hari untuk pencahayaan alami (poin 4) adalah tindakan yang sesuai dengan isi teks."
  },
  {
    "id": 13,
    "type": "true_false",
    "passageTitle": "Langkah Cerdas Menghemat Listrik di Rumah",
    "passage": "Energi listrik yang kita gunakan sehari-hari sebagian besar masih berasal dari pembangkit berbahan bakar fosil seperti batu bara yang jumlahnya terbatas. Jika digunakan secara boros, cadangan energi akan cepat menipis dan tagihan listrik bulanan membengkak. Berikut beberapa langkah sederhana yang dapat diterapkan oleh seluruh anggota keluarga di rumah:\n\n1. Cabut Steker Alat Elektronik: Peralatan seperti televisi, pengisi daya ponsel (charger), dan penanak nasi tetap menyedot aliran listrik meskipun dalam kondisi mati (standby) jika stekernya masih menancap di stopkontak.\n2. Gunakan Lampu LED: Lampu jenis LED mengonsumsi daya listrik hingga 80% lebih hemat dibandingkan lampu pijar biasa dan memiliki masa pakai yang jauh lebih lama.\n3. Atur Suhu Pendingin Ruangan (AC): Aturlah suhu AC pada angka ideal yaitu 24°C–25°C. Semakin rendah suhu yang diatur, semakin berat kerja mesin AC sehingga konsumsi listrik melonjak drastis.\n4. Manfaatkan Pencahayaan Alami: Buka tirai dan jendela pada siang hari agar sinar matahari masuk menerangi ruangan tanpa perlu menyalakan lampu.",
    "text": "Berdasarkan teks tersebut, tentukan apakah pernyataan di bawah ini Benar atau Salah!",
    "statements": [
      {
        "statement": "Sebagian besar listrik kita berasal dari energi terbarukan yang tidak akan habis.",
        "answer": "Salah"
      },
      {
        "statement": "Lampu LED lebih hemat biaya dalam jangka panjang karena awet dan hemat daya.",
        "answer": "Benar"
      },
      {
        "statement": "Semakin kecil angka derajat suhu pada AC, semakin hemat listrik yang digunakan.",
        "answer": "Salah"
      }
    ],
    "answer": [
      "Salah",
      "Benar",
      "Salah"
    ],
    "explanation": "(1) Salah, teks menyebutkan listrik sebagian besar berasal dari bahan bakar fosil (batu bara) yang jumlahnya terbatas. (2) Benar, lampu LED hemat daya hingga 80% dan masa pakainya lebih lama. (3) Salah, semakin rendah suhu AC, semakin berat kerja mesinnya dan semakin boros listrik."
  },
  {
    "id": 14,
    "type": "single",
    "passageTitle": "Langkah Cerdas Menghemat Listrik di Rumah",
    "passage": "Energi listrik yang kita gunakan sehari-hari sebagian besar masih berasal dari pembangkit berbahan bakar fosil seperti batu bara yang jumlahnya terbatas. Jika digunakan secara boros, cadangan energi akan cepat menipis dan tagihan listrik bulanan membengkak. Berikut beberapa langkah sederhana yang dapat diterapkan oleh seluruh anggota keluarga di rumah:\n\n1. Cabut Steker Alat Elektronik: Peralatan seperti televisi, pengisi daya ponsel (charger), dan penanak nasi tetap menyedot aliran listrik meskipun dalam kondisi mati (standby) jika stekernya masih menancap di stopkontak.\n2. Gunakan Lampu LED: Lampu jenis LED mengonsumsi daya listrik hingga 80% lebih hemat dibandingkan lampu pijar biasa dan memiliki masa pakai yang jauh lebih lama.\n3. Atur Suhu Pendingin Ruangan (AC): Aturlah suhu AC pada angka ideal yaitu 24°C–25°C. Semakin rendah suhu yang diatur, semakin berat kerja mesin AC sehingga konsumsi listrik melonjak drastis.\n4. Manfaatkan Pencahayaan Alami: Buka tirai dan jendela pada siang hari agar sinar matahari masuk menerangi ruangan tanpa perlu menyalakan lampu.",
    "text": "Ide pokok paragraf pertama pada teks di atas adalah ....",
    "options": [
      "Cara mengganti lampu pijar menjadi lampu LED di rumah",
      "Pentingnya menghemat energi listrik karena sumber energinya terbatas",
      "Jenis-jenis alat elektronik yang boros daya listrik",
      "Dampak buruk batu bara terhadap kesehatan pernapasan"
    ],
    "answer": 1,
    "explanation": "Paragraf pertama membahas alasan mengapa kita perlu menghemat listrik, yakni karena bahan bakar pembangkit listrik terbatas dan pemborosan membuat tagihan membengkak."
  },
  {
    "id": 15,
    "type": "single",
    "passageTitle": "Langkah Cerdas Menghemat Listrik di Rumah",
    "passage": "Energi listrik yang kita gunakan sehari-hari sebagian besar masih berasal dari pembangkit berbahan bakar fosil seperti batu bara yang jumlahnya terbatas. Jika digunakan secara boros, cadangan energi akan cepat menipis dan tagihan listrik bulanan membengkak. Berikut beberapa langkah sederhana yang dapat diterapkan oleh seluruh anggota keluarga di rumah:\n\n1. Cabut Steker Alat Elektronik: Peralatan seperti televisi, pengisi daya ponsel (charger), dan penanak nasi tetap menyedot aliran listrik meskipun dalam kondisi mati (standby) jika stekernya masih menancap di stopkontak.\n2. Gunakan Lampu LED: Lampu jenis LED mengonsumsi daya listrik hingga 80% lebih hemat dibandingkan lampu pijar biasa dan memiliki masa pakai yang jauh lebih lama.\n3. Atur Suhu Pendingin Ruangan (AC): Aturlah suhu AC pada angka ideal yaitu 24°C–25°C. Semakin rendah suhu yang diatur, semakin berat kerja mesin AC sehingga konsumsi listrik melonjak drastis.\n4. Manfaatkan Pencahayaan Alami: Buka tirai dan jendela pada siang hari agar sinar matahari masuk menerangi ruangan tanpa perlu menyalakan lampu.",
    "text": "Keluarga Pak Budi mengeluh tagihan listrik bulan ini naik drastis. Padahal, mereka sudah mengganti semua lampu rumah dengan lampu LED dan selalu membuka jendela di siang hari. Setelah dicek, anak-anak Pak Budi sering menyetel suhu AC kamar pada angka 17°C semalaman dan membiarkan kabel charger laptop menancap terus-menerus.\n\nEvaluasi yang paling tepat terhadap penyebab naiknya tagihan listrik keluarga Pak Budi berdasarkan bacaan adalah ....",
    "options": [
      "Lampu LED yang dibeli Pak Budi ternyata rusak dan menyedot banyak daya",
      "Membuka jendela di siang hari membuat hawa panas masuk sehingga listrik boros",
      "Kebiasaan menyetel suhu AC terlalu rendah dan membiarkan steker menancap membuat penghematan lampu menjadi sia-sia",
      "Seharusnya Pak Budi mematikan seluruh aliran listrik rumah pada malam hari"
    ],
    "answer": 2,
    "explanation": "(Soal HOTS - Evaluasi Kasus) Meskipun sudah menghemat di sektor pencahayaan (LED dan sinar matahari), penyetelan suhu AC di bawah 24°C membuat mesin AC bekerja ekstra berat dan charger yang menancap tetap menyedot arus standby, sehingga tagihan tetap melonjak."
  },
  {
    "id": 16,
    "type": "single",
    "passageTitle": "Musyawarah di Lembah Hijau",
    "passage": "Musim kemarau tahun ini terasa lebih panjang dari biasanya. Sungai jernih yang melintasi Lembah Hijau mulai menyusut hingga menyisakan kubangan-kubangan kecil. Hewan-hewan di lembah mulai gelisah. Rusa mengusulkan agar semua hewan berpindah ke hutan seberang yang memiliki danau besar. Namun, Kura-kura dan Landak keberatan karena perjalanan ke hutan seberang melewati tebing curam yang berbahaya bagi hewan bertubuh kecil dan lambat.\n\nBeruang sebagai pemimpin lembah menenangkan suasana. \"Kita tidak boleh meninggalkan siapa pun di belakang,\" ujar Beruang bijaksana. Tiba-tiba, Tupai yang baru turun dari puncak pohon pinus berseru, \"Aku melihat aliran mata air tersembunyi di balik bebatuan besar di kaki bukit utara! Alirannya tertutup ranting dan batu yang longsor.\"\n\nMendengar kabar itu, semua hewan bekerja sama. Gajah dan Beruang menyingkirkan batu-batu besar. Rusa, Kelinci, dan Tupai membersihkan ranting serta dedaunan kering. Tak lama kemudian, air jernih pun mengalir deras mengisi kembali sungai Lembah Hijau. Seluruh penghuni lembah bersorak gembira.",
    "text": "Apa penyebab utama sungai di Lembah Hijau menyusut?",
    "options": [
      "Banyaknya batu besar yang sengaja dilemparkan ke sungai",
      "Musim kemarau yang berlangsung lebih panjang dari biasanya",
      "Hewan-hewan terlalu banyak meminum air sungai setiap hari",
      "Pohon-pohon pinus di sekitar bukit habis ditebang"
    ],
    "answer": 1,
    "explanation": "Kalimat pertama paragraf pertama menyebutkan bahwa \"Musim kemarau tahun ini terasa lebih panjang dari biasanya. Sungai jernih yang melintasi Lembah Hijau mulai menyusut...\""
  },
  {
    "id": 17,
    "type": "multiple",
    "passageTitle": "Musyawarah di Lembah Hijau",
    "passage": "Musim kemarau tahun ini terasa lebih panjang dari biasanya. Sungai jernih yang melintasi Lembah Hijau mulai menyusut hingga menyisakan kubangan-kubangan kecil. Hewan-hewan di lembah mulai gelisah. Rusa mengusulkan agar semua hewan berpindah ke hutan seberang yang memiliki danau besar. Namun, Kura-kura dan Landak keberatan karena perjalanan ke hutan seberang melewati tebing curam yang berbahaya bagi hewan bertubuh kecil dan lambat.\n\nBeruang sebagai pemimpin lembah menenangkan suasana. \"Kita tidak boleh meninggalkan siapa pun di belakang,\" ujar Beruang bijaksana. Tiba-tiba, Tupai yang baru turun dari puncak pohon pinus berseru, \"Aku melihat aliran mata air tersembunyi di balik bebatuan besar di kaki bukit utara! Alirannya tertutup ranting dan batu yang longsor.\"\n\nMendengar kabar itu, semua hewan bekerja sama. Gajah dan Beruang menyingkirkan batu-batu besar. Rusa, Kelinci, dan Tupai membersihkan ranting serta dedaunan kering. Tak lama kemudian, air jernih pun mengalir deras mengisi kembali sungai Lembah Hijau. Seluruh penghuni lembah bersorak gembira.",
    "text": "Siapa saja tokoh yang berperan menyingkirkan batu-batu besar saat membuka aliran mata air? (Pilihlah lebih dari satu jawaban yang benar)",
    "options": [
      "Gajah",
      "Tupai",
      "Beruang",
      "Kura-kura"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Pada paragraf ketiga kalimat kedua disebutkan bahwa \"Gajah dan Beruang menyingkirkan batu-batu besar.\""
  },
  {
    "id": 18,
    "type": "true_false",
    "passageTitle": "Musyawarah di Lembah Hijau",
    "passage": "Musim kemarau tahun ini terasa lebih panjang dari biasanya. Sungai jernih yang melintasi Lembah Hijau mulai menyusut hingga menyisakan kubangan-kubangan kecil. Hewan-hewan di lembah mulai gelisah. Rusa mengusulkan agar semua hewan berpindah ke hutan seberang yang memiliki danau besar. Namun, Kura-kura dan Landak keberatan karena perjalanan ke hutan seberang melewati tebing curam yang berbahaya bagi hewan bertubuh kecil dan lambat.\n\nBeruang sebagai pemimpin lembah menenangkan suasana. \"Kita tidak boleh meninggalkan siapa pun di belakang,\" ujar Beruang bijaksana. Tiba-tiba, Tupai yang baru turun dari puncak pohon pinus berseru, \"Aku melihat aliran mata air tersembunyi di balik bebatuan besar di kaki bukit utara! Alirannya tertutup ranting dan batu yang longsor.\"\n\nMendengar kabar itu, semua hewan bekerja sama. Gajah dan Beruang menyingkirkan batu-batu besar. Rusa, Kelinci, dan Tupai membersihkan ranting serta dedaunan kering. Tak lama kemudian, air jernih pun mengalir deras mengisi kembali sungai Lembah Hijau. Seluruh penghuni lembah bersorak gembira.",
    "text": "Tentukan Benar atau Salah pernyataan mengenai sikap tokoh dalam cerita di atas!",
    "statements": [
      {
        "statement": "Rusa memikirkan keselamatan Kura-kura saat mengusulkan pindah hutan.",
        "answer": "Salah"
      },
      {
        "statement": "Beruang adalah pemimpin yang adil dan mengutamakan keselamatan semua warganya.",
        "answer": "Benar"
      },
      {
        "statement": "Masalah kekeringan di Lembah Hijau selesai berkat kerja sama seluruh hewan.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Salah",
      "Benar",
      "Benar"
    ],
    "explanation": "(1) Salah, Rusa mengusulkan pindah tanpa menyadari bahwa jalur tebing curam berbahaya bagi hewan kecil/lambat seperti Kura-kura dan Landak. (2) Benar, Beruang menolak meninggalkan warga yang lemah (\"Kita tidak boleh meninggalkan siapa pun di belakang\"). (3) Benar, semua hewan membagi tugas sesuai kemampuan masing-masing hingga mata air terbuka."
  },
  {
    "id": 19,
    "type": "single",
    "passageTitle": "Musyawarah di Lembah Hijau",
    "passage": "Musim kemarau tahun ini terasa lebih panjang dari biasanya. Sungai jernih yang melintasi Lembah Hijau mulai menyusut hingga menyisakan kubangan-kubangan kecil. Hewan-hewan di lembah mulai gelisah. Rusa mengusulkan agar semua hewan berpindah ke hutan seberang yang memiliki danau besar. Namun, Kura-kura dan Landak keberatan karena perjalanan ke hutan seberang melewati tebing curam yang berbahaya bagi hewan bertubuh kecil dan lambat.\n\nBeruang sebagai pemimpin lembah menenangkan suasana. \"Kita tidak boleh meninggalkan siapa pun di belakang,\" ujar Beruang bijaksana. Tiba-tiba, Tupai yang baru turun dari puncak pohon pinus berseru, \"Aku melihat aliran mata air tersembunyi di balik bebatuan besar di kaki bukit utara! Alirannya tertutup ranting dan batu yang longsor.\"\n\nMendengar kabar itu, semua hewan bekerja sama. Gajah dan Beruang menyingkirkan batu-batu besar. Rusa, Kelinci, dan Tupai membersihkan ranting serta dedaunan kering. Tak lama kemudian, air jernih pun mengalir deras mengisi kembali sungai Lembah Hijau. Seluruh penghuni lembah bersorak gembira.",
    "text": "Mengapa Gajah dan Beruang bertugas menyingkirkan batu besar, sedangkan Tupai dan Kelinci membersihkan ranting?",
    "options": [
      "Karena Gajah dan Beruang kalah dalam undian pembagian tugas",
      "Karena pembagian tugas disesuaikan dengan kekuatan dan ukuran tubuh masing-masing",
      "Karena Tupai dan Kelinci tidak mau bekerja di tempat yang berat",
      "Karena Beruang memerintahkan hewan kecil untuk bekerja lebih santai"
    ],
    "answer": 1,
    "explanation": "Pembagian kerja didasarkan pada kelebihan masing-masing hewan: Gajah dan Beruang bertubuh besar dan kuat untuk mengangkat batu, sedangkan Rusa, Kelinci, dan Tupai yang lincah membersihkan ranting."
  },
  {
    "id": 20,
    "type": "single",
    "passageTitle": "Musyawarah di Lembah Hijau",
    "passage": "Musim kemarau tahun ini terasa lebih panjang dari biasanya. Sungai jernih yang melintasi Lembah Hijau mulai menyusut hingga menyisakan kubangan-kubangan kecil. Hewan-hewan di lembah mulai gelisah. Rusa mengusulkan agar semua hewan berpindah ke hutan seberang yang memiliki danau besar. Namun, Kura-kura dan Landak keberatan karena perjalanan ke hutan seberang melewati tebing curam yang berbahaya bagi hewan bertubuh kecil dan lambat.\n\nBeruang sebagai pemimpin lembah menenangkan suasana. \"Kita tidak boleh meninggalkan siapa pun di belakang,\" ujar Beruang bijaksana. Tiba-tiba, Tupai yang baru turun dari puncak pohon pinus berseru, \"Aku melihat aliran mata air tersembunyi di balik bebatuan besar di kaki bukit utara! Alirannya tertutup ranting dan batu yang longsor.\"\n\nMendengar kabar itu, semua hewan bekerja sama. Gajah dan Beruang menyingkirkan batu-batu besar. Rusa, Kelinci, dan Tupai membersihkan ranting serta dedaunan kering. Tak lama kemudian, air jernih pun mengalir deras mengisi kembali sungai Lembah Hijau. Seluruh penghuni lembah bersorak gembira.",
    "text": "Jika Beruang mengikuti usulan Rusa untuk langsung pindah ke hutan seberang tanpa bermusyawarah, kemungkinan terburuk yang akan terjadi dalam cerita tersebut adalah ....",
    "options": [
      "Sungai di Lembah Hijau akan meluap dan membanjiri hutan seberang",
      "Hewan-hewan bertubuh kecil dan lambat akan tertinggal atau celaka di tebing curam",
      "Tupai akan menjadi pemimpin baru menggantikan Beruang di Lembah Hijau",
      "Danau di hutan seberang akan mengering seketika saat didatangi hewan"
    ],
    "answer": 1,
    "explanation": "(Soal HOTS - Analisis Sebab-Akibat Hipotetis) Berdasarkan paragraf pertama, jalur menuju hutan seberang melewati tebing curam yang berbahaya bagi hewan bertubuh kecil dan lambat (Kura-kura dan Landak). Jika dipaksakan pindah, mereka berisiko tertinggal atau mengalami kecelakaan."
  },
  {
    "id": 21,
    "type": "single",
    "passageTitle": "Subak, Sistem Pengairan Sawah Warisan Leluhur Bali",
    "passage": "Subak merupakan sistem pengairan sawah tradisional di Bali yang telah ada sejak abad ke-11. Berbeda dengan sistem irigasi modern yang hanya mengatur aliran air secara teknis, Subak berlandaskan pada filosofi Tri Hita Karana, yaitu keseimbangan hubungan antara manusia dengan Tuhan, manusia dengan sesama manusia, dan manusia dengan alam lingkungan.\n\nDalam organisasi Subak, seluruh petani yang mendapatkan air dari sumber yang sama tergabung dalam satu kelompok yang dipimpin oleh seorang Pekaseh. Pembagian air dilakukan secara adil melalui musyawarah sehingga sawah yang berada di bagian hulu maupun hilir sama-sama mendapatkan jatah air yang cukup. Selain mengatur pembagian air, anggota Subak juga rutin menggelar upacara adat di pura sawah sebagai wujud rasa syukur atas hasil panen. Pada tahun 2012, UNESCO menetapkan Subak sebagai Warisan Budaya Dunia karena nilai kearifan lokal dan pelestarian lingkungannya yang luar biasa.",
    "text": "Apa nama pemimpin organisasi pengairan tradisional Subak di Bali?",
    "options": [
      "Kuncen",
      "Pekaseh",
      "Temenggung",
      "Hulubalang"
    ],
    "answer": 1,
    "explanation": "Pada paragraf kedua kalimat pertama dijelaskan secara tersurat bahwa kelompok Subak \"dipimpin oleh seorang Pekaseh.\""
  },
  {
    "id": 22,
    "type": "multiple",
    "passageTitle": "Subak, Sistem Pengairan Sawah Warisan Leluhur Bali",
    "passage": "Subak merupakan sistem pengairan sawah tradisional di Bali yang telah ada sejak abad ke-11. Berbeda dengan sistem irigasi modern yang hanya mengatur aliran air secara teknis, Subak berlandaskan pada filosofi Tri Hita Karana, yaitu keseimbangan hubungan antara manusia dengan Tuhan, manusia dengan sesama manusia, dan manusia dengan alam lingkungan.\n\nDalam organisasi Subak, seluruh petani yang mendapatkan air dari sumber yang sama tergabung dalam satu kelompok yang dipimpin oleh seorang Pekaseh. Pembagian air dilakukan secara adil melalui musyawarah sehingga sawah yang berada di bagian hulu maupun hilir sama-sama mendapatkan jatah air yang cukup. Selain mengatur pembagian air, anggota Subak juga rutin menggelar upacara adat di pura sawah sebagai wujud rasa syukur atas hasil panen. Pada tahun 2012, UNESCO menetapkan Subak sebagai Warisan Budaya Dunia karena nilai kearifan lokal dan pelestarian lingkungannya yang luar biasa.",
    "text": "Berdasarkan teks di atas, tiga unsur keseimbangan dalam filosofi Tri Hita Karana meliputi hubungan antara manusia dengan .... (Pilihlah lebih dari satu jawaban yang benar)",
    "options": [
      "Tuhan Yang Maha Esa",
      "Sesama manusia",
      "Alam lingkungan",
      "Teknologi modern"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Paragraf pertama menyebutkan Tri Hita Karana adalah keseimbangan hubungan antara manusia dengan Tuhan, manusia dengan sesama manusia, dan manusia dengan alam lingkungan."
  },
  {
    "id": 23,
    "type": "true_false",
    "passageTitle": "Subak, Sistem Pengairan Sawah Warisan Leluhur Bali",
    "passage": "Subak merupakan sistem pengairan sawah tradisional di Bali yang telah ada sejak abad ke-11. Berbeda dengan sistem irigasi modern yang hanya mengatur aliran air secara teknis, Subak berlandaskan pada filosofi Tri Hita Karana, yaitu keseimbangan hubungan antara manusia dengan Tuhan, manusia dengan sesama manusia, dan manusia dengan alam lingkungan.\n\nDalam organisasi Subak, seluruh petani yang mendapatkan air dari sumber yang sama tergabung dalam satu kelompok yang dipimpin oleh seorang Pekaseh. Pembagian air dilakukan secara adil melalui musyawarah sehingga sawah yang berada di bagian hulu maupun hilir sama-sama mendapatkan jatah air yang cukup. Selain mengatur pembagian air, anggota Subak juga rutin menggelar upacara adat di pura sawah sebagai wujud rasa syukur atas hasil panen. Pada tahun 2012, UNESCO menetapkan Subak sebagai Warisan Budaya Dunia karena nilai kearifan lokal dan pelestarian lingkungannya yang luar biasa.",
    "text": "Tentukan Benar atau Salah pernyataan mengenai sistem Subak di bawah ini!",
    "statements": [
      {
        "statement": "Petani di bagian hulu sawah berhak mengambil air sebanyak-banyaknya tanpa batas.",
        "answer": "Salah"
      },
      {
        "statement": "Subak telah diakui oleh UNESCO sebagai Warisan Budaya Dunia sejak tahun 2012.",
        "answer": "Benar"
      },
      {
        "statement": "Sistem Subak memadukan kegiatan pertanian, sosial kemasyarakatan, dan keagamaan.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Salah",
      "Benar",
      "Benar"
    ],
    "explanation": "(1) Salah, pembagian air dilakukan secara adil melalui musyawarah agar bagian hulu maupun hilir sama-sama mendapat jatah air yang cukup. (2) Benar, tertulis jelas di kalimat terakhir teks. (3) Benar, terlihat dari pengaturan air (pertanian), musyawarah (sosial), dan upacara di pura sawah (keagamaan)."
  },
  {
    "id": 24,
    "type": "single",
    "passageTitle": "Subak, Sistem Pengairan Sawah Warisan Leluhur Bali",
    "passage": "Subak merupakan sistem pengairan sawah tradisional di Bali yang telah ada sejak abad ke-11. Berbeda dengan sistem irigasi modern yang hanya mengatur aliran air secara teknis, Subak berlandaskan pada filosofi Tri Hita Karana, yaitu keseimbangan hubungan antara manusia dengan Tuhan, manusia dengan sesama manusia, dan manusia dengan alam lingkungan.\n\nDalam organisasi Subak, seluruh petani yang mendapatkan air dari sumber yang sama tergabung dalam satu kelompok yang dipimpin oleh seorang Pekaseh. Pembagian air dilakukan secara adil melalui musyawarah sehingga sawah yang berada di bagian hulu maupun hilir sama-sama mendapatkan jatah air yang cukup. Selain mengatur pembagian air, anggota Subak juga rutin menggelar upacara adat di pura sawah sebagai wujud rasa syukur atas hasil panen. Pada tahun 2012, UNESCO menetapkan Subak sebagai Warisan Budaya Dunia karena nilai kearifan lokal dan pelestarian lingkungannya yang luar biasa.",
    "text": "Perbedaan utama antara sistem irigasi modern dengan sistem Subak berdasarkan bacaan adalah ....",
    "options": [
      "Irigasi modern hanya digunakan untuk perkebunan buah, sedangkan Subak untuk padi",
      "Subak tidak hanya mengatur teknis aliran air, tetapi juga mengandung nilai filosofis dan sosial",
      "Irigasi modern tidak membutuhkan saluran air dari sungai maupun mata air pegunungan",
      "Subak menggunakan mesin pompa otomatis untuk membagi air ke setiap petak sawah"
    ],
    "answer": 1,
    "explanation": "Kalimat kedua paragraf pertama menegaskan bahwa berbeda dengan irigasi modern yang hanya mengatur air secara teknis, Subak berlandaskan filosofi keseimbangan hubungan dan musyawarah."
  },
  {
    "id": 25,
    "type": "single",
    "passageTitle": "Subak, Sistem Pengairan Sawah Warisan Leluhur Bali",
    "passage": "Subak merupakan sistem pengairan sawah tradisional di Bali yang telah ada sejak abad ke-11. Berbeda dengan sistem irigasi modern yang hanya mengatur aliran air secara teknis, Subak berlandaskan pada filosofi Tri Hita Karana, yaitu keseimbangan hubungan antara manusia dengan Tuhan, manusia dengan sesama manusia, dan manusia dengan alam lingkungan.\n\nDalam organisasi Subak, seluruh petani yang mendapatkan air dari sumber yang sama tergabung dalam satu kelompok yang dipimpin oleh seorang Pekaseh. Pembagian air dilakukan secara adil melalui musyawarah sehingga sawah yang berada di bagian hulu maupun hilir sama-sama mendapatkan jatah air yang cukup. Selain mengatur pembagian air, anggota Subak juga rutin menggelar upacara adat di pura sawah sebagai wujud rasa syukur atas hasil panen. Pada tahun 2012, UNESCO menetapkan Subak sebagai Warisan Budaya Dunia karena nilai kearifan lokal dan pelestarian lingkungannya yang luar biasa.",
    "text": "Sikap teladan dari masyarakat petani Subak yang patut diterapkan dalam kehidupan bertetangga di lingkungan kita adalah ....",
    "options": [
      "Mengutamakan kepentingan pribadi agar mendapatkan keuntungan paling besar",
      "Menyelesaikan pembagian sumber daya bersama melalui musyawarah yang adil",
      "Menolak semua teknologi baru agar tradisi lama tidak berubah sama sekali",
      "Melakukan upacara adat setiap hari tanpa bekerja mengolah lahan"
    ],
    "answer": 1,
    "explanation": "Praktik musyawarah petani Subak untuk membagi air secara adil (baik di hulu maupun hilir) merupakan teladan sikap adil dan gotong royong yang relevan diterapkan dalam kehidupan bermasyarakat."
  },
  {
    "id": 26,
    "type": "single",
    "passageTitle": "Puisi: Mentari Pagi di Pelabuhan Kecil",
    "passage": "Kala fajar menyingsing di ufuk timur\nPerahu-perahu kayu mulai menepi\nMembawa jaring penuh ikan segar\nHasil bergulat dengan ombak semalam suntuk\n\nWajah-wajah legam penuh peluh\nNamun senyum mengembang di bibir mereka\nDi dermaga, para ibu sudah menanti\nMenyambut kepulangan pahlawan keluarga",
    "text": "Kapan perahu-perahu kayu dalam puisi tersebut mulai menepi ke pelabuhan?",
    "options": [
      "Saat matahari terbenam di ufuk barat",
      "Saat tengah malam ketika ombak sedang tinggi",
      "Saat fajar menyingsing di ufuk timur",
      "Saat siang hari ketika matahari terik"
    ],
    "answer": 2,
    "explanation": "Larik pertama dan kedua bait pertama menyebutkan secara jelas: \"Kala fajar menyingsing di ufuk timur / Perahu-perahu kayu mulai menepi\"."
  },
  {
    "id": 27,
    "type": "multiple",
    "passageTitle": "Puisi: Mentari Pagi di Pelabuhan Kecil",
    "passage": "Kala fajar menyingsing di ufuk timur\nPerahu-perahu kayu mulai menepi\nMembawa jaring penuh ikan segar\nHasil bergulat dengan ombak semalam suntuk\n\nWajah-wajah legam penuh peluh\nNamun senyum mengembang di bibir mereka\nDi dermaga, para ibu sudah menanti\nMenyambut kepulangan pahlawan keluarga",
    "text": "Berdasarkan isi puisi di atas, gambaran kondisi para nelayan saat pulang melaut adalah .... (Pilihlah lebih dari satu jawaban yang benar)",
    "options": [
      "Kulit wajah mereka tampak gelap terbakar matahari dan berkeringat.",
      "Mereka merasa kecewa karena pulang dengan jaring yang kosong.",
      "Mereka merasa bahagia dan bersyukur atas hasil tangkapan ikannya.",
      "Mereka baru berangkat mencari ikan saat matahari mulai terbit."
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Larik \"Wajah-wajah legam penuh peluh\" menggambarkan kulit gelap dan berkeringat (pernyataan 1), sedangkan \"Namun senyum mengembang di bibir mereka\" menunjukkan rasa bahagia/bersyukur (pernyataan 3)."
  },
  {
    "id": 28,
    "type": "true_false",
    "passageTitle": "Puisi: Mentari Pagi di Pelabuhan Kecil",
    "passage": "Kala fajar menyingsing di ufuk timur\nPerahu-perahu kayu mulai menepi\nMembawa jaring penuh ikan segar\nHasil bergulat dengan ombak semalam suntuk\n\nWajah-wajah legam penuh peluh\nNamun senyum mengembang di bibir mereka\nDi dermaga, para ibu sudah menanti\nMenyambut kepulangan pahlawan keluarga",
    "text": "Tentukan Benar atau Salah makna ungkapan yang terdapat dalam puisi di atas!",
    "statements": [
      {
        "statement": "Frasa \"bergulat dengan ombak\" bermakna berjuang keras menghadapi gelombang laut.",
        "answer": "Benar"
      },
      {
        "statement": "Kata \"peluh\" pada bait kedua memiliki arti air mata kesedihan.",
        "answer": "Salah"
      },
      {
        "statement": "Ungkapan \"pahlawan keluarga\" ditujukan kepada para nelayan yang mencari nafkah.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Benar",
      "Salah",
      "Benar"
    ],
    "explanation": "(1) Benar, bergulat dengan ombak adalah majas yang menggambarkan perjuangan berat nelayan melawan ombak laut. (2) Salah, kata peluh berarti keringat, bukan air mata kesedihan. (3) Benar, para nelayan disebut pahlawan keluarga karena berjuang mempertaruhkan nyawa demi menafkahi keluarganya."
  },
  {
    "id": 29,
    "type": "single",
    "passageTitle": "Puisi: Mentari Pagi di Pelabuhan Kecil",
    "passage": "Kala fajar menyingsing di ufuk timur\nPerahu-perahu kayu mulai menepi\nMembawa jaring penuh ikan segar\nHasil bergulat dengan ombak semalam suntuk\n\nWajah-wajah legam penuh peluh\nNamun senyum mengembang di bibir mereka\nDi dermaga, para ibu sudah menanti\nMenyambut kepulangan pahlawan keluarga",
    "text": "Suasana yang tergambar dalam puisi \"Mentari Pagi di Pelabuhan Kecil\" adalah ....",
    "options": [
      "Mencekam dan penuh ketakutan",
      "Haru, hangat, dan penuh rasa syukur",
      "Sepi dan menyedihkan",
      "Marah dan penuh kekecewaan"
    ],
    "answer": 1,
    "explanation": "Suasana pagi hari yang cerah, senyum para nelayan yang membawa ikan segar, serta sambutan hangat para ibu di dermaga menciptakan suasana haru, hangat, dan penuh syukur."
  },
  {
    "id": 30,
    "type": "single",
    "passageTitle": "Sintesis Teks 1 & Teks 4: Kebakaran Hutan dan Musyawarah di Lembah Hijau",
    "passage": "[Teks 1: Mencegah Kebakaran Hutan melalui Gerakan Penghijauan]\nKebakaran hutan dan lahan sering terjadi di sejumlah wilayah Indonesia, terutama saat musim kemarau panjang melanda. Selain faktor cuaca ekstrem, kebakaran hutan kerap dipicu oleh ulah manusia yang membuka lahan perkebunan dengan cara membakar semak belukar secara sembarangan. Asap tebal yang ditimbulkan tidak hanya mengganggu kesehatan pernapasan masyarakat dan aktivitas penerbangan, tetapi juga memusnahkan habitat satwa liar serta merusak lapisan tanah.\n\nUntuk memulihkan kawasan yang hangus terbakar, pemerintah bersama relawan lingkungan menggalakkan gerakan penghijauan atau reboisasi. Bibit pohon berakar kuat dan tahan api, seperti pohon puspa dan mahoni, ditanam kembali di lahan-lahan kritis. Selain membantu menyerap air hujan agar tidak terjadi banjir bandang dan tanah longsor, pepohonan baru ini berperan penting dalam mengembalikan kesuburan tanah serta menyaring polusi udara agar lingkungan kembali asri.\n\n[Teks 4: Musyawarah di Lembah Hijau]\nMusim kemarau tahun ini terasa lebih panjang dari biasanya. Sungai jernih yang melintasi Lembah Hijau mulai menyusut hingga menyisakan kubangan-kubangan kecil. Hewan-hewan di lembah mulai gelisah. Rusa mengusulkan agar semua hewan berpindah ke hutan seberang yang memiliki danau besar. Namun, Kura-kura dan Landak keberatan karena perjalanan ke hutan seberang melewati tebing curam yang berbahaya bagi hewan bertubuh kecil dan lambat.\n\nBeruang sebagai pemimpin lembah menenangkan suasana. \"Kita tidak boleh meninggalkan siapa pun di belakang,\" ujar Beruang bijaksana. Tiba-tiba, Tupai yang baru turun dari puncak pohon pinus berseru, \"Aku melihat aliran mata air tersembunyi di balik bebatuan besar di kaki bukit utara! Alirannya tertutup ranting dan batu yang longsor.\"\n\nMendengar kabar itu, semua hewan bekerja sama. Gajah dan Beruang menyingkirkan batu-batu besar. Rusa, Kelinci, dan Tupai membersihkan ranting serta dedaunan kering. Tak lama kemudian, air jernih pun mengalir deras mengisi kembali sungai Lembah Hijau. Seluruh penghuni lembah bersorak gembira.",
    "text": "Perhatikan kembali Teks 1 (Mencegah Kebakaran Hutan melalui Gerakan Penghijauan) dan Teks 4 (Musyawarah di Lembah Hijau). Jika mata air di Lembah Hijau (Teks 4) tidak kunjung ditemukan dan musim kemarau panjang disertai tindakan pembakaran semak sembarangan (Teks 1), dampak terburuk yang mengancam seluruh penghuni Lembah Hijau adalah ....",
    "options": [
      "Sungai Lembah Hijau akan meluap deras karena tertutup ranting kering",
      "Kawasan Lembah Hijau rawan mengalami kebakaran hebat sehingga satwa liar kehilangan habitatnya",
      "Beruang dan Gajah akan lebih mudah menyingkirkan batu-batu besar di bukit utara",
      "Rusa dan Kelinci dapat membuka lahan perkebunan baru di hutan seberang"
    ],
    "answer": 1,
    "explanation": "(Soal HOTS - Menghubungkan Informasi Antar-Teks) Pada Teks 4, Lembah Hijau sedang mengalami musim kemarau panjang yang membuat sungai menyusut dan banyak ranting/dedaunan kering. Jika dikaitkan dengan Teks 1, kondisi kemarau panjang dan adanya pembakaran semak sembarangan akan memicu kebakaran hutan hebat yang memusnahkan habitat satwa penghuni lembah."
  }
];
