//header
const header = {
 homepage: "https://porfolio.simbl.dev",
 title: "",
};

//about
const about = {
 name: "Raja",
 role: "Indie Game Developer | UI/UX Designer | Digital Illustrator",
 description:
  "Hi Everyone! I’m a Computer Science student majoring in Informatics Engineering at Brawijaya University. I started learning Coding and UI/UX Design about a year ago. My interest in Digital Illustration began in 2018 when I was in Primary School, and my passion for Game Development started in 2021 when I was in Junior High School",
 resume: "/Resume_Aditya.pdf", // Path langsung ke file di public folder
 social: {
  linkedin: "https://www.linkedin.com/in/aditya-rajadana-76651a30b/",
  github: "https://github.com/rawrjaaa",
 },
};

//projects
const projects = [
 {
  name: "2nd Winner | Samsung Innovation Campus Batch 5",
  picture: "/projectimg/samsung.png",
  year: "2024",
  description: "UI/UX Designer dalam tim G.O.A.T., Juara 2 Samsung Innovation Campus Batch 5. Bertanggung jawab atas desain antarmuka, riset pengguna, dan kolaborasi lintas tim untuk memastikan pengalaman pengguna yang optimal.",
  stack: ["UI/UX Designer", "Editor", "Graphic Designer"],
  liveUrl: "https://news.samsung.com/id/ini-juara-sic-batch-5-inovasi-ai-dan-iot-buatan-anak-bangsa",
  category: "ui-ux",
 },
 {
  name: "2nd Winner - Digital Poster | FLS2N 2024 Kota/Kab. Malang",
  picture: "/projectimg/FLS2N.png",
  year: "2024",
  description: "Mewakili SMA Negeri 1 Kota Malang di FLS2N 2024 cabang Desain Poster, meraih Juara 2 tingkat kota dengan karya bertema kesehatan mental remaja. Poster ini mengedepankan visual komunikatif dan riset mendalam untuk membangun empati serta edukasi di lingkungan sekolah ",
  stack: ["Perwakilan SMA Negeri 1 Kota Malang", "Photoshop"],
  sourceCode: "",
  liveUrl: "https://drive.google.com/drive/folders/12VX0-XYOtJoTzi6eRCbnrfgz31F-kfCk?usp=sharing",
  category: "design-grafis",
 },
 {
  name: "1st Winner - Dilemma Short Movie | P5 SMA Negeri 1 Kota Malang",
  picture: "/projectimg/DilemmaFILM.png",
  year: "2023",
  description:
   "Sebagai Cinematography Director dalam pembuatan film DILEMMA, saya bertanggung jawab penuh menghidupkan visi sutradara melalui bahasa visual yang kuat dan bermakna. Saya merancang konsep pencahayaan, komposisi, dan pergerakan kamera untuk membangun atmosfer yang tepat sesuai emosi dan alur cerita. Setiap adegan saya tata dengan mempertimbangkan tone warna, kedalaman bidang, dan sudut pengambilan gambar agar mampu mempertegas konflik batin para karakter",
  stack: ["Cinematography Director", "Video Editor Lead"],
  liveUrl: "https://www.youtube.com/watch?v=op5il0hR7dg&t=161s",
  projectUrl: "",
  category: "competition",
 },
 {
  name: "3rd Winner - UI/UX Design | SIFEST 2024",
  picture: "/projectimg/SIFEST.png",
  year: "2024",
  description:
   "Sebagai Cinematography Director dalam pembuatan film DILEMMA, saya bertanggung jawab penuh menghidupkan visi sutradara melalui bahasa visual yang kuat dan bermakna. Saya merancang konsep pencahayaan, komposisi, dan pergerakan kamera untuk membangun atmosfer yang tepat sesuai emosi dan alur cerita. Setiap adegan saya tata dengan mempertimbangkan tone warna, kedalaman bidang, dan sudut pengambilan gambar agar mampu mempertegas konflik batin para karakter",
  stack: ["UI/UX Design", "Project Lead"],
  liveUrl: "https://www.youtube.com/watch?v=op5il0hR7dg&t=161s",
  projectUrl: "",
  category: "ui-ux",
 },
];


//Skills
const skills = [
 "Photoshop|80%|/logoSkills/photoshop.svg", "Figma|87%|/logoSkills/figma.svg", "Capcut|85%|/logoSkills/capcut.svg"
];


//Experience
const experience = [
 {
  name: "Comic and Digital Illustrator",
  locations: [
   { date: "2018-2025", location: "Indonesia" }
  ],

  description:
   "Memulai perjalanan saya sebagai illustrator sejak 2018, mulai dari membuat comic digital melalui platform Instagram hingga mendapat berbagai permintaan freelance ilustrasi digital untuk berbagai keperluan.",
  stack: ["Digital Comic", "Digital Illustration", "Freelance Artist"],
 },
 
 {
  name: "OSIS SMA Negeri 1 Malang | MISA TERBIT",
  locations: [
   { date: "2022 - 2023", location: "SMA Negeri 1 Malang" }
  ],

  description:
   "Menjadi anggota OSIS di SMA Negeri 1 Malang, saya masuk dalam SEKBID 9 yang menangani perihal teknologi dan informasi. Selain itu, saya juga kerap menjadi koordinator pada divisi desain-dokumentasi-dekorasi pada beberapa event yang diadakn kabinet MISA TERBIT.",
  stack: ["KTS 2022", "PASCA 2022", "MSFL 2022", "MARKARASTA 2023", "HUT MISA 2023", "MPLS 2023", "DIRGANTARA 2023"],
 },
 
 {
  name: "Creative Team SMA Negeri 1 Malang | SMA Awards 2022",
  locations: [
   { date: "2022", location: "SMA Negeri 1 Malang" }
  ],

  description:
   "Memulai karir di dunia editing, design, dokumentasi pada masa SMA. Didampingi senior yang memiliki keterampilan luar biasa pada bidang-bidang tersebut untuk membantu para peserta lomba SMA Awards 2022 SMA Negeri 1 Malang dalam meraih kemenangan.",
  stack: ["Edit 8 Kategori Video"],
 },
 
 {
  name: "HIMO Kota Malang | Gen 3",
  locations: [
   { date: "2023 - 2024", location: "Kota Malang" }
  ],

  description:
   "Menjadi anggota HIMO Kota Malang Gen 3, saya masuk dalam departemen TIK yang menangani perihal teknologi dan informasi. Berkolaborasi dengan berbagai macam rekan yang luar biasa dari sekolah-sekolah ternama.",
  stack: ["HIMO Mengajar"],
 },
 
 {
  name: "Director of Cinematography | P5 SMA Negeri 1 Kota Malang",
  locations: [
   { date: "2023", location: "SMA Negeri 1 Malang" }
  ],

  description:
   "Menjadi koordinator dan director pada proses pembuatan film Dilemma, memberikan pengalaman dan pelajaran yang luar biasa dalam membantu saya mengetahui proses pembuatan film/short movie secara terstruktur mulai dari perancangan hingga publish.",
  stack: ["1st Winner Short Movie", "Director of Cinematography", "Video Editor Lead"],
 },
 
  {
  name: "OSIS SMA Negeri 1 Malang | MISA TANGGUH",
  locations: [
   { date: "2023 - 2024", location: "SMA Negeri 1 Malang" }
  ],

  description:
   "Menjadi anggota OSIS di SMA Negeri 1 Malang, saya menjadi Koordinator SEKBID 9 yang menangani perihal teknologi dan informasi. Selain itu, saya juga kerap menjadi koordinator pada divisi desain-dokumentasi-dekorasi pada beberapa event yang diadakn kabinet MISA TANGGUH. Pada kabinet MISA TANGGUH saya mendapat kesempatan untuk memimpin event MISAC 2024 yang memiliki lebih dari 70 panitia dan bertanggung jawab atas lebih dari 500 peserta.",
  stack: ["KTS 2023", "MARKARASTA 2023", "MSBL 2023", "MISAC 2024", "HUT MISA 2024", "MPLS 2024", "Road to The Nevasca 2024"],
 },

 {
  name: "Panitia Angkatana MISA'25 | Aeviternum",
  locations: [
   { date: "2024 - 2025", location: "SMA Negeri 1 Malang" }
  ],

  description:
   "Menjadi koordinator divisi Creative untuk kepanitiaan angkatan yang memegang tanggung jawab besar terkait desain, dokumentasi, dan publikasi.",
  stack: ["KTS 2024", "Panitia Wisuda Aeviternum", "Panitia Yearbook Aeviternum"],
 },
];

const contact = {
 email: "adityarajadana06@gmail.com",
 whatsapp: "+6285536952006",
};

export { header, about, projects, skills, experience, contact };
