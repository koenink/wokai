/* Koleksi bernuansa Indonesia */
[["char-id-01","Mbak Rani","ugc-creator","Perempuan dewasa 24 tahun, hijab sage, kaus krem, ramah","ceria, santai, seperti ngobrol dengan teman"],
 ["char-id-02","Mas Bayu","presenter","Pria dewasa 30 tahun, rambut pendek, kemeja biru tua, percaya diri","tegas, jelas, tempo sedang"],
 ["char-id-03","Bu Sari","human","Ibu 45 tahun, daster batik, hangat dan praktis","lembut, keibuan, pelan"],
 ["char-id-04","Dika","ugc-creator","Mahasiswa dewasa 21 tahun, hoodie hitam, kacamata, jenaka","cepat, penuh energi, sedikit bercanda"]
].forEach(([id,n,c,d,voice])=>SEED_DATA.push(seedCharacter(id,n,c,"Indonesia",d,["indonesia"],{voice},d+", Indonesian, natural skin texture.")));
[["env-id-01","Warung Kopi","commercial","Warung kopi sederhana, meja kayu, toples camilan, cahaya sore"],
 ["env-id-02","Kamar Kos","home-interior","Kamar kos kecil dan rapi, meja belajar, kipas, cahaya jendela"],
 ["env-id-03","Dapur Rumah","home-interior","Dapur rumah Indonesia, keramik putih, rak bumbu, cahaya pagi"],
 ["env-id-04","Pasar Pagi","city-urban","Pasar tradisional pagi hari, lapak sayur, terpal warna-warni"],
 ["env-id-05","Teras Kampung","home-interior","Teras rumah dengan kursi rotan, tanaman pot, suasana kampung"],
 ["env-id-06","Sawah Senja","nature","Pematang sawah, padi hijau, langit jingga"]
].forEach(([id,n,c,d])=>SEED_DATA.push(seedItem("environments",id,n,c,"Indonesia",d,["indonesia"],{},d+", authentic Indonesian setting.")));
[["HP Handheld Jujur","ugc","handheld phone framing, window light, true colors"],
 ["Unboxing Meja","ugc","top-down hands, wooden table, soft daylight"],
 ["Katalog Putih","minimalist","centered product, white sweep, soft shadow"],
 ["Pastel Bersih","minimalist","pastel backdrop, even light, ample space"],
 ["Warung Hangat","cinematic","warm tungsten, shallow depth, slow push-in"],
 ["Hook Cepat","social-media","tight framing, punchy color, quick cuts"],
 ["Flash Sale","commercial","bold red and yellow, dynamic angles, bright light"],
 ["Tutorial Meja","explainer","overhead steps, neutral background, clear hands"],
 ["Dokumenter Lokal","documentary","observational camera, natural light, real textures"],
 ["Lookbook OOTD","fashion","full body, street wall, slow walk"],
 ["Kartun 3D Ceria","animation","rounded 3D characters, saturated soft light"],
 ["Makro ASMR","experimental","macro close-ups, side light, slow motion"]
].forEach(([n,c,d],i)=>SEED_DATA.push(seedItem("visual-templates","visual-id-"+(i+1),n,c,"Indonesia",d,["indonesia"],{composition:d,aspectRatios:["9:16"]},"Visual style: "+d+".")));
