// Mock Data untuk Website Edukasi Gigi

export const videoData = [
  {
    id: 1,
    title: "Cara Merawat Gigi Bayi Pertama Kali",
    category: "Kesehatan Gigi Anak",
    duration: "3:45",
    youtubeId: "dQw4w9WgXcQ", // Dummy YouTube ID
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    description: "Panduan lengkap untuk merawat gigi bayi yang baru tumbuh dengan teknik yang tepat dan aman.",
    learningObjectives: [
      "Memahami kapan gigi bayi mulai tumbuh",
      "Teknik membersihkan gigi bayi dengan benar",
      "Memilih sikat gigi yang tepat untuk bayi"
    ],
    transcript: "Dalam video ini, kita akan belajar cara merawat gigi bayi yang baru tumbuh...",
    tags: ["bayi", "perawatan", "gigi pertama"]
  },
  {
    id: 2,
    title: "Mencegah Karies pada Anak",
    category: "Pencegahan Karies",
    duration: "4:20",
    youtubeId: "ScMzIvxBSi4", // Dummy YouTube ID
    thumbnail: "https://img.youtube.com/vi/ScMzIvxBSi4/maxresdefault.jpg",
    description: "Tips praktis untuk mencegah karies gigi pada anak dengan pola makan dan kebiasaan yang sehat.",
    learningObjectives: [
      "Mengenali penyebab karies pada anak",
      "Memahami makanan yang baik dan buruk untuk gigi",
      "Rutinitas pencegahan karies sehari-hari"
    ],
    transcript: "Karies adalah masalah umum pada anak-anak. Mari kita pelajari cara mencegahnya...",
    tags: ["karies", "pencegahan", "anak"]
  },
  {
    id: 3,
    title: "Perawatan Gusi untuk Ibu Hamil",
    category: "Perawatan Gusi",
    duration: "5:15",
    youtubeId: "3JZ_D3ELwAg", // Dummy YouTube ID
    thumbnail: "https://img.youtube.com/vi/3JZ_D3ELwAg/maxresdefault.jpg",
    description: "Panduan khusus perawatan gusi untuk ibu hamil dengan memperhatikan perubahan hormonal.",
    learningObjectives: [
      "Memahami perubahan gusi saat hamil",
      "Cara merawat gusi yang sensitif",
      "Produk perawatan yang aman untuk ibu hamil"
    ],
    transcript: "Selama kehamilan, gusi dapat mengalami perubahan. Berikut cara merawatnya...",
    tags: ["gusi", "hamil", "hormonal"]
  },
  {
    id: 4,
    title: "Teknik Menyikat Gigi yang Benar",
    category: "Teknik Dasar",
    duration: "2:50",
    youtubeId: "M7lc1UVf-VE", // Dummy YouTube ID
    thumbnail: "https://img.youtube.com/vi/M7lc1UVf-VE/maxresdefault.jpg",
    description: "Demonstrasi teknik menyikat gigi yang benar untuk hasil optimal dan gigi yang sehat.",
    learningObjectives: [
      "Menguasai teknik menyikat yang efektif",
      "Durasi dan frekuensi menyikat yang tepat",
      "Memilih pasta gigi yang sesuai"
    ],
    transcript: "Menyikat gigi yang benar adalah kunci kesehatan mulut. Mari kita pelajari...",
    tags: ["teknik", "menyikat", "dasar"]
  }
];

export const categories = [
  { id: 1, name: "Semua", count: 4 },
  { id: 2, name: "Kesehatan Gigi Anak", count: 1 },
  { id: 3, name: "Pencegahan Karies", count: 1 },
  { id: 4, name: "Perawatan Gusi", count: 1 },
  { id: 5, name: "Teknik Dasar", count: 1 }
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
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSd7vQjTJxJoQjRzY8mGlN9XrHgFqKvZ8nB2mW4pX6qY7tR3uA/viewform?embedded=true", // Dummy form URL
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
    name: "Ibu Sari",
    location: "Jakarta",
    comment: "Video edukasinya sangat membantu! Sekarang saya tahu cara merawat gigi bayi saya dengan benar.",
    rating: 5
  },
  {
    id: 2,
    name: "Ibu Maya",
    location: "Bandung",
    comment: "Kuis interaktifnya bagus untuk mengukur pemahaman. Konsultasi via WhatsApp juga sangat responsif.",
    rating: 5
  },
  {
    id: 3,
    name: "Ibu Rina",
    location: "Surabaya",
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