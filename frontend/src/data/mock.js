export const videoData = [
  {
    id: 1,
    title: "Menyikat Gigi untuk Anak",
    category: "Menyikat Gigi dengan Baik dan Benar",
    duration: "2:07",
    youtubeId: "Zm-a3qf2CgM", // YouTube ID
    thumbnail: "https://img.youtube.com/vi/Zm-a3qf2CgM/maxresdefault.jpg",
    description: "Demonstrasi cara menyikat gigi yang benar untuk hasil optimal dan gigi yang sehat.",
    learningObjectives: [
      "Memahami kapan gigi balita mulai tumbuh",
      "Cara membersihkan gigi balita dengan benar",
      "Memilih sikat gigi yang tepat untuk balita"
    ],
    tags: ["balita", "perawatan", "gigi pertama"]
  },
  {
    id: 2,
    title: "Mencegah Karies pada Anak",
    category: "Pencegahan Karies",
    duration: "2:03",
    youtubeId: "E3crx89Utx0", // YouTube ID
    thumbnail: "https://img.youtube.com/vi/E3crx89Utx0/maxresdefault.jpg",
    description: "Tips praktis untuk mencegah karies gigi pada anak dengan pola makan dan kebiasaan yang sehat.",
    learningObjectives: [
      "Mengenali penyebab karies pada anak",
      "Memahami makanan yang baik dan buruk untuk gigi",
      "Rutinitas pencegahan karies sehari-hari"
    ],
    tags: ["karies", "pencegahan", "anak"]
  },
  {
    id: 3,
    title: "Cara Merawat Gigi Bayi Pertama Kali",
    category: "Kesehatan Gigi Anak",
    duration: "4:43",
    youtubeId: "OQ7GnoTXaV8", // YouTube ID
    thumbnail: "https://img.youtube.com/vi/OQ7GnoTXaV8/maxresdefault.jpg",
    description: "Mengetahui pentingnya menjaga kesehatan gigi susu dan waktu yang tepat untuk anak menyikat gigi.",
    learningObjectives: [
      "Memahami perawatan gigi pada bayi",
      "Cara merawat gigi yang sensitif pada bayi",
      "Produk perawatan yang aman untuk bayi"
    ],
    tags: ["gigi", "perawatan", "bayi"]
  },
  {
    id: 4,
    title: "Perawatan Gigi untuk Bumil",
    category: "Perawatan Gigi untuk Ibu Hamil",
    duration: "3:38",
    youtubeId: "Hf_xmccNNR4", // YouTube ID
    thumbnail: "https://img.youtube.com/vi/Hf_xmccNNR4/maxresdefault.jpg",
    description: "Demonstrasi cara menyikat gigi yang benar untuk hasil optimal dan gigi yang sehat.",
    learningObjectives: [
      "Mengetahui pentingnya perawatan gigi selama kehamilan",
      "Mengetahui jenis perawatan gigi yang aman untuk ibu hami",
      "Mengetahui waktu terbaik untuk ke dokter gigi",
      "Tips menjaga kesehatan gigi dan mulut selama hamil"
    ],
    tags: ["perawatan", "bumil", "gigi"]
  }
];

export const categories = [
  { id: 1, name: "Semua", count: 4 },
  { id: 2, name: "Kesehatan Gigi Anak", count: 1 },
  { id: 3, name: "Menyikat Gigi dengan Baik dan Benar", count: 1 },
  { id: 4, name: "Perawatan Gigi untuk Ibu Hamil", count: 1 },
  { id: 5, name: "Pencegahan Karies", count: 1 }
];

export const doctorProfile = {
  name: "Dr. Sarah Amelia, drg., Sp.KGA",
  specialization: "Spesialis Kedokteran Gigi Anak",
  photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
  education: [
    "S1 Kedokteran Gigi - Universitas Indonesia (2015)",
    "Spesialis Kedokteran Gigi Anak - Universitas Gadjah Mada (2018)"
  ],
  experience: [
    "Dokter Gigi di RSUD Dr. Soetomo (2018-2020)",
    "Praktek Mandiri - Klinik Gigi Sehat (2020-sekarang)"
  ],
  schedule: {
    weekdays: "Senin - Jumat: 09:00 - 17:00",
    weekend: "Sabtu: 09:00 - 14:00",
    consultation: "Konsultasi WhatsApp: 24/7"
  },
  whatsapp: "6281234567890", // Dummy number
  email: "dr.sarah@klinikgigisehat.com",
  location: "Jl. Kesehatan No. 123, Jakarta Selatan"
};

export const quizData = {
  title: "Kuis Kesehatan Gigi untuk Ibu dan Anak",
  description: "Uji pengetahuan Anda tentang kesehatan gigi dengan kuis interaktif ini. Hasil akan langsung tersedia setelah menyelesaikan kuis.",
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe6JKMIcOSPiIL6WcET26MW0uX1DdLaS_mcJjRGWE-0ubl8QT/viewform?embedded=true", // Dummy form URL
  questions: [
    {
      question: "Kapan sebaiknya mulai membersihkan gigi bayi?",
      options: [
        "Setelah gigi pertama muncul",
        "Sejak bayi lahir (membersihkan gusi)",
        "Setelah semua gigi susu tumbuh",
        "Saat anak bisa menyikat sendiri"
      ],
      correct: 1
    },
    {
      question: "Berapa kali sehari sebaiknya menyikat gigi?",
      options: ["1 kali", "2 kali", "3 kali", "Setelah setiap makan"],
      correct: 1
    }
  ]
};

export const testimonials = [
  {
    id: 1,
    name: "Ibu Maya",
    location: "Kediri",
    comment: "Kuis interaktifnya bagus untuk mengukur pemahaman. Konsultasi via chatbot AI juga sangat membantu.",
    rating: 5
  },
  {
    id: 2,
    name: "Ibu Sari",
    location: "Pare",
    comment: "Video edukasinya sangat membantu! Sekarang saya tahu cara merawat gigi bayi saya dengan benar.",
    rating: 5
  },
  {
    id: 3,
    name: "Ibu Rina",
    location: "Jombang",
    comment: "Website yang sangat informatif dan mudah digunakan. Terima kasih untuk edukasi gratis ini!",
    rating: 5
  }
];

// Local Storage Helper Functions
export const storageHelper = {
  // Save user progress
  saveProgress: (videoId, progress) => {
    const savedProgress = JSON.parse(localStorage.getItem('videoProgress') || '{}');
    savedProgress[videoId] = progress;
    localStorage.setItem('videoProgress', JSON.stringify(savedProgress));
  },

  // Get user progress
  getProgress: (videoId) => {
    const savedProgress = JSON.parse(localStorage.getItem('videoProgress') || '{}');
    return savedProgress[videoId] || 0;
  },

  // Save completed quiz
  saveQuizResult: (score, totalQuestions) => {
    const quizResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
    quizResults.push({
      score,
      totalQuestions,
      date: new Date().toISOString(),
      percentage: Math.round((score / totalQuestions) * 100)
    });
    localStorage.setItem('quizResults', JSON.stringify(quizResults));
  },

  // Get quiz history
  getQuizHistory: () => {
    return JSON.parse(localStorage.getItem('quizResults') || '[]');
  },

  // Save favorite videos
  toggleFavorite: (videoId) => {
    const favorites = JSON.parse(localStorage.getItem('favoriteVideos') || '[]');
    const index = favorites.indexOf(videoId);

    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(videoId);
    }

    localStorage.setItem('favoriteVideos', JSON.stringify(favorites));
    return favorites;
  },

  // Check if video is favorite
  isFavorite: (videoId) => {
    const favorites = JSON.parse(localStorage.getItem('favoriteVideos') || '[]');
    return favorites.includes(videoId);
  }
};