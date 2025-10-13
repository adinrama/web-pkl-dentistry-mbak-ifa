import React, { useState, useEffect, useRef } from "react";
import { Send, Download, RefreshCw } from "lucide-react";

const DentalAnamnesisBot = () => {
  const [messages, setMessages] = useState([]);
  const [currentInput, setCurrentInput] = useState("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [complaintType, setComplaintType] = useState(null);
  const [questionFlow, setQuestionFlow] = useState([]);
  const messagesEndRef = useRef(null);

  // Kategori keluhan utama
  const complaintCategories = [
    {
      id: "sakit_gigi",
      label: "Sakit Gigi / Gigi Ngilu",
      keywords: ["sakit", "nyeri", "ngilu", "linu"],
    },
    {
      id: "gusi",
      label: "Masalah Gusi (Berdarah/Bengkak)",
      keywords: ["gusi", "berdarah", "bengkak"],
    },
    {
      id: "gigi_goyang",
      label: "Gigi Goyang / Copot",
      keywords: ["goyang", "copot", "lepas", "longgar"],
    },
    {
      id: "gigi_patah",
      label: "Gigi Patah / Berlubang",
      keywords: ["patah", "lubang", "karies", "rusak"],
    },
    {
      id: "bau_mulut",
      label: "Bau Mulut (Halitosis)",
      keywords: ["bau", "halitosis", "napas"],
    },
    {
      id: "sariawan",
      label: "Sariawan / Luka di Mulut",
      keywords: ["sariawan", "luka", "stomatitis"],
    },
    {
      id: "estetik",
      label: "Keluhan Estetik (Warna/Bentuk Gigi)",
      keywords: ["kuning", "hitam", "estetik", "penampilan", "tidak rapi"],
    },
    { id: "lainnya", label: "Keluhan Lainnya", keywords: [] },
  ];

  // Template pertanyaan berdasarkan kategori
  const questionTemplates = {
    sakit_gigi: [
      {
        id: "lokasi",
        text: "Di bagian mana keluhan tersebut dirasakan?\n\n• Apakah hanya pada satu gigi tertentu? Jika ya, sebutkan lokasinya (misalnya: gigi geraham kanan atas belakang).\n• Apakah menyebar di beberapa gigi atau seluruh rahang?",
        type: "text",
      },
      {
        id: "durasi",
        text: "Sejak kapan keluhan ini mulai Anda rasakan?\n\n(Contoh: Tadi malam, 3 hari yang lalu, 1 minggu yang lalu, dll.)",
        type: "text",
      },
      {
        id: "deskripsi_nyeri",
        text: "Bagaimana deskripsi rasa sakitnya?",
        type: "choice",
        options: [
          "Nyeri tajam/menusuk",
          "Nyeri tumpul/berdenyut",
          "Sensasi panas/dingin (ngilu)",
          "Gatal/tidak nyaman",
        ],
      },
      {
        id: "skala_nyeri",
        text: "Seberapa parah skala nyerinya dari 1 sampai 10?\n\n(1 = sangat ringan, 10 = paling parah)",
        type: "number",
      },
      {
        id: "pemicu",
        text: "Apakah ada hal-hal tertentu yang memicu timbulnya nyeri?",
        type: "multiple",
        options: [
          "Makan/minum dingin",
          "Makan/minum panas",
          "Mengunyah/menggigit",
          "Saat sikat gigi",
          "Tidak ada pemicu, sakit timbul tiba-tiba",
        ],
      },
      {
        id: "frekuensi",
        text: "Bagaimana frekuensi nyerinya?",
        type: "choice",
        options: [
          "Nyeri terus-menerus",
          "Nyeri hilang timbul",
          "Hanya saat ada pemicu tertentu",
        ],
      },
    ],
    gusi: [
      {
        id: "lokasi",
        text: "Di bagian mana masalah gusi ini terjadi?\n\n(Contoh: Gusi depan atas, gusi geraham bawah kiri, seluruh gusi, dll.)",
        type: "text",
      },
      {
        id: "durasi",
        text: "Sejak kapan masalah gusi ini Anda alami?",
        type: "text",
      },
      {
        id: "gejala_gusi",
        text: "Apa gejala yang Anda alami pada gusi?",
        type: "multiple",
        options: [
          "Berdarah saat sikat gigi",
          "Berdarah spontan",
          "Bengkak/membesar",
          "Gusi kemerahan",
          "Terasa nyeri/sakit",
          "Gusi turun/resesi",
        ],
      },
      {
        id: "skala_nyeri",
        text: 'Jika ada nyeri, seberapa parah skalanya dari 1 sampai 10?\n\n(Jika tidak ada nyeri, ketik "0")',
        type: "number",
      },
      {
        id: "kebiasaan",
        text: "Apakah Anda memiliki kebiasaan berikut?",
        type: "multiple",
        options: [
          "Merokok",
          "Jarang sikat gigi",
          "Sikat gigi terlalu keras",
          "Tidak ada kebiasaan khusus",
        ],
      },
    ],
    gigi_goyang: [
      {
        id: "lokasi",
        text: "Gigi mana yang goyang? Sebutkan lokasinya.\n\n(Contoh: Gigi depan atas, gigi geraham bawah kanan, beberapa gigi, dll.)",
        type: "text",
      },
      {
        id: "durasi",
        text: "Sejak kapan gigi tersebut mulai goyang?",
        type: "text",
      },
      {
        id: "tingkat_goyang",
        text: "Seberapa parah gigi goyangnya?",
        type: "choice",
        options: [
          "Sedikit goyang (masih bisa digunakan mengunyah)",
          "Goyang sedang (tidak nyaman untuk mengunyah)",
          "Sangat goyang (hampir lepas)",
        ],
      },
      {
        id: "riwayat_trauma",
        text: 'Apakah ada riwayat benturan/trauma pada gigi tersebut?\n\n(Jika tidak ada, ketik "Tidak ada")',
        type: "text",
      },
      {
        id: "gejala_tambahan",
        text: "Apakah ada gejala lain yang menyertai?",
        type: "multiple",
        options: [
          "Gusi berdarah",
          "Gusi bengkak",
          "Nyeri saat mengunyah",
          "Bau mulut",
          "Tidak ada gejala lain",
        ],
      },
    ],
    gigi_patah: [
      {
        id: "lokasi",
        text: "Gigi mana yang patah/berlubang? Sebutkan lokasinya.",
        type: "text",
      },
      {
        id: "durasi",
        text: "Sejak kapan Anda menyadari gigi tersebut patah/berlubang?",
        type: "text",
      },
      {
        id: "penyebab",
        text: "Apa penyebab gigi patah/berlubang?",
        type: "choice",
        options: [
          "Trauma/benturan",
          "Karies/gigi berlubang yang membesar",
          "Gigi rapuh/kropos",
          "Tidak tahu penyebabnya",
        ],
      },
      {
        id: "tingkat_kerusakan",
        text: "Seberapa parah kerusakan giginya?",
        type: "choice",
        options: [
          "Lubang kecil/patah sebagian kecil",
          "Lubang sedang/patah setengah gigi",
          "Lubang besar/patah hampir semua bagian gigi",
          "Tinggal akar/sisa akar",
        ],
      },
      {
        id: "ada_nyeri",
        text: "Apakah gigi yang patah/berlubang tersebut terasa nyeri?",
        type: "choice",
        options: [
          "Ya, sangat nyeri",
          "Kadang-kadang nyeri",
          "Tidak nyeri sama sekali",
        ],
      },
    ],
    bau_mulut: [
      {
        id: "durasi",
        text: "Sejak kapan Anda menyadari adanya bau mulut?",
        type: "text",
      },
      {
        id: "waktu_terjadi",
        text: "Kapan bau mulut paling terasa?",
        type: "multiple",
        options: [
          "Sepanjang hari",
          "Pagi hari setelah bangun tidur",
          "Setelah makan tertentu",
          "Saat lapar",
          "Tidak menentu",
        ],
      },
      {
        id: "oral_hygiene",
        text: "Bagaimana rutinitas kebersihan mulut Anda?",
        type: "text",
        placeholder: "Contoh: Sikat gigi 2x sehari, jarang flossing, dll.",
      },
      {
        id: "gejala_penyerta",
        text: "Apakah ada gejala lain yang menyertai?",
        type: "multiple",
        options: [
          "Mulut kering",
          "Gusi berdarah",
          "Ada gigi berlubang",
          "Lidah berwarna putih/kotor",
          "Tidak ada gejala lain",
        ],
      },
    ],
    sariawan: [
      {
        id: "lokasi",
        text: "Di bagian mana sariawan/luka tersebut berada?\n\n(Contoh: Bibir dalam, pipi bagian dalam, lidah, gusi, dll.)",
        type: "text",
      },
      {
        id: "durasi",
        text: "Sejak kapan sariawan/luka ini muncul?",
        type: "text",
      },
      {
        id: "jumlah",
        text: "Berapa banyak sariawan/luka yang ada?",
        type: "choice",
        options: [
          "1 luka",
          "2-3 luka",
          "Lebih dari 3 luka",
          "Banyak luka kecil-kecil",
        ],
      },
      {
        id: "skala_nyeri",
        text: "Seberapa parah skala nyerinya dari 1 sampai 10?\n\n(1 = sangat ringan, 10 = paling parah)",
        type: "number",
      },
      {
        id: "penyebab",
        text: "Apakah Anda tahu penyebab munculnya sariawan?\n\n(Contoh: Tergigit, stres, kurang vitamin, tidak tahu, dll.)",
        type: "text",
      },
      {
        id: "frekuensi",
        text: "Seberapa sering Anda mengalami sariawan?",
        type: "choice",
        options: [
          "Pertama kali",
          "Jarang (1-2x setahun)",
          "Sering (hampir setiap bulan)",
          "Sangat sering (terus berulang)",
        ],
      },
    ],
    estetik: [
      {
        id: "keluhan_detail",
        text: "Bisa jelaskan lebih detail mengenai keluhan estetik Anda?\n\n(Contoh: Gigi kuning, gigi tidak rapi, ada noda hitam, gigi terlalu maju, dll.)",
        type: "text",
      },
      {
        id: "durasi",
        text: "Sejak kapan Anda menyadari kondisi ini?",
        type: "text",
      },
      {
        id: "lokasi",
        text: "Pada bagian gigi mana keluhan estetik ini berada?\n\n(Contoh: Gigi depan atas, semua gigi, gigi geraham, dll.)",
        type: "text",
      },
      {
        id: "harapan",
        text: "Apa yang Anda harapkan dari perawatan?\n\n(Contoh: Gigi lebih putih, gigi lebih rapi, menutup celah gigi, dll.)",
        type: "text",
      },
    ],
    lainnya: [
      {
        id: "keluhan_detail",
        text: "Bisa jelaskan lebih detail mengenai keluhan Anda?",
        type: "text",
      },
      {
        id: "lokasi",
        text: "Di bagian mana keluhan tersebut dirasakan/terlihat?",
        type: "text",
      },
      {
        id: "durasi",
        text: "Sejak kapan keluhan ini Anda alami?",
        type: "text",
      },
      {
        id: "gejala",
        text: "Apa saja gejala atau tanda yang Anda rasakan?\n\n(Jelaskan selengkap mungkin)",
        type: "text",
      },
    ],
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (messages.length === 0) {
      addBotMessage(
        "Selamat datang! Untuk membantu kami memahami masalah Anda, silakan pilih jenis keluhan yang Anda alami:",
        { id: "complaint_category", type: "complaint_selection" }
      );
    }
  }, []);

  const addBotMessage = (text, question = null) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text,
          question,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 500);
  };

  const addUserMessage = (text) => {
    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text,
        timestamp: new Date(),
      },
    ]);
  };

  const detectComplaintType = (input) => {
    const lowerInput = input.toLowerCase();
    for (const category of complaintCategories) {
      if (category.keywords.some((keyword) => lowerInput.includes(keyword))) {
        return category.id;
      }
    }
    return "lainnya";
  };

  const handleComplaintSelection = (categoryId) => {
    const category = complaintCategories.find((c) => c.id === categoryId);
    addUserMessage(category.label);

    setComplaintType(categoryId);
    setAnswers((prev) => ({ ...prev, keluhan_kategori: category.label }));

    const flow = questionTemplates[categoryId] || questionTemplates.lainnya;
    setQuestionFlow(flow);

    setTimeout(() => {
      addBotMessage(flow[0].text, flow[0]);
      setCurrentQuestionIndex(0);
    }, 800);
  };

  const handleSend = () => {
    if (!currentInput.trim()) return;

    const currentQ = questionFlow[currentQuestionIndex];
    addUserMessage(currentInput);

    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: currentInput,
    }));

    setCurrentInput("");
    moveToNextQuestion();
  };

  const handleOptionSelect = (option) => {
    const currentQ = questionFlow[currentQuestionIndex];

    if (currentQ.type === "multiple") {
      const currentAnswers = answers[currentQ.id] || [];
      let newAnswers;

      if (currentAnswers.includes(option)) {
        newAnswers = currentAnswers.filter((a) => a !== option);
      } else {
        newAnswers = [...currentAnswers, option];
      }

      setAnswers((prev) => ({
        ...prev,
        [currentQ.id]: newAnswers,
      }));
    } else {
      addUserMessage(option);

      setAnswers((prev) => ({
        ...prev,
        [currentQ.id]: option,
      }));

      moveToNextQuestion();
    }
  };

  const handleMultipleSubmit = () => {
    const currentQ = questionFlow[currentQuestionIndex];
    const selectedOptions = answers[currentQ.id] || [];

    if (selectedOptions.length === 0) {
      alert("Silakan pilih minimal satu opsi");
      return;
    }

    addUserMessage(selectedOptions.join(", "));
    moveToNextQuestion();
  };

  const moveToNextQuestion = () => {
    if (currentQuestionIndex < questionFlow.length - 1) {
      setTimeout(() => {
        const nextIndex = currentQuestionIndex + 1;
        setCurrentQuestionIndex(nextIndex);
        addBotMessage(questionFlow[nextIndex].text, questionFlow[nextIndex]);
      }, 800);
    } else {
      askMedicalHistory();
    }
  };

  const askMedicalHistory = () => {
    setTimeout(() => {
      addBotMessage(
        'Apakah Anda memiliki riwayat penyakit sistemik (seperti diabetes, hipertensi, penyakit jantung), atau alergi terhadap obat-obatan tertentu?\n\nJika tidak ada, ketik "Tidak ada"',
        { id: "riwayat_medis", type: "text", isFinal: true }
      );
    }, 1000);
  };

  const handleMedicalHistory = () => {
    if (!currentInput.trim()) return;

    addUserMessage(currentInput);
    setAnswers((prev) => ({
      ...prev,
      riwayat_medis: currentInput,
    }));
    setCurrentInput("");

    finishAnamnesis();
  };

  const finishAnamnesis = () => {
    setTimeout(() => {
      const summary = generateSummary();
      addBotMessage(summary);

      setTimeout(() => {
        addBotMessage(
          "Terima kasih atas informasinya. Data ini akan sangat membantu dokter gigi dalam pemeriksaan Anda.\nSilakan download hasil ringkasan anamnesa dan kirimkan ke nomor puskesmas di bawah ini untuk konsultasi lebih lanjut.\nWA: 0813-2582-1931"
        );
        setIsComplete(true);
      }, 1000);
    }, 1000);
  };

  const generateSummary = () => {
    let summary = "📋 RINGKASAN KELUHAN PASIEN\n\n";
    summary += `Kategori Keluhan: ${answers.keluhan_kategori}\n\n`;

    Object.keys(answers).forEach((key) => {
      if (key === "keluhan_kategori") return;

      const question = questionFlow.find((q) => q.id === key);
      const label = formatLabel(key);
      const value = Array.isArray(answers[key])
        ? answers[key].join(", ")
        : answers[key];

      summary += `${label}: ${value}\n\n`;
    });

    return summary;
  };

  const formatLabel = (key) => {
    const labels = {
      lokasi: "Lokasi",
      durasi: "Durasi/Sejak Kapan",
      deskripsi_nyeri: "Deskripsi Nyeri",
      skala_nyeri: "Skala Nyeri",
      pemicu: "Faktor Pemicu",
      frekuensi: "Frekuensi",
      gejala_gusi: "Gejala pada Gusi",
      kebiasaan: "Kebiasaan",
      tingkat_goyang: "Tingkat Gigi Goyang",
      riwayat_trauma: "Riwayat Trauma",
      gejala_tambahan: "Gejala Tambahan",
      penyebab: "Penyebab",
      tingkat_kerusakan: "Tingkat Kerusakan",
      ada_nyeri: "Ada Nyeri",
      waktu_terjadi: "Waktu Terjadi",
      oral_hygiene: "Kebersihan Mulut",
      gejala_penyerta: "Gejala Penyerta",
      jumlah: "Jumlah Luka",
      keluhan_detail: "Detail Keluhan",
      harapan: "Harapan Perawatan",
      gejala: "Gejala",
      riwayat_medis: "Riwayat Medis & Alergi",
    };
    return labels[key] || key;
  };

  const downloadSummary = () => {
    const summary = generateSummary();
    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `anamnesis_${new Date().toISOString().split("T")[0]}.txt`;
    a.click();
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsComplete(false);
    setCurrentInput("");
    setComplaintType(null);
    setQuestionFlow([]);
    setTimeout(() => {
      addBotMessage(
        "Selamat datang! Untuk membantu kami memahami masalah Anda, silakan pilih jenis keluhan yang Anda alami:",
        { id: "complaint_category", type: "complaint_selection" }
      );
    }, 100);
  };

  const currentQuestion = messages[messages.length - 1]?.question;
  const isMultipleSelection = currentQuestion?.type === "multiple";
  const isMedicalHistory = currentQuestion?.isFinal;
  const selectedMultiple = currentQuestion
    ? answers[currentQuestion.id] || []
    : [];

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-lg px-6 py-4 border-b-2 border-blue-500">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Chatbot Anamnesa Dental
              </h1>
              <p className="text-sm text-gray-600">
                Asisten Virtual Konsultasi Gigi
              </p>
            </div>
          </div>
          {complaintType && !isComplete && (
            <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium">
              {complaintCategories.find((c) => c.id === complaintType)?.label}
            </div>
          )}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.type === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-2xl ${
                msg.type === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-800 shadow-lg border border-gray-100"
              } rounded-2xl px-5 py-4`}
            >
              <p className="whitespace-pre-line text-sm leading-relaxed">
                {msg.text}
              </p>

              {/* Complaint Category Selection */}
              {msg.question?.type === "complaint_selection" &&
                !complaintType &&
                idx === messages.length - 1 && (
                  <div className="mt-4 grid grid-cols-1 gap-2">
                    {complaintCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => handleComplaintSelection(category.id)}
                        className="text-left px-4 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 rounded-lg transition-all border border-blue-200 text-sm font-medium hover:shadow-md"
                      >
                        {category.label}
                      </button>
                    ))}
                  </div>
                )}

              {/* Choice Questions */}
              {msg.question?.type === "choice" &&
                !isComplete &&
                !isMedicalHistory &&
                idx === messages.length - 1 && (
                  <div className="mt-4 space-y-2">
                    {msg.question.options.map((option, optIdx) => (
                      <button
                        key={optIdx}
                        onClick={() => handleOptionSelect(option)}
                        className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200 text-sm"
                      >
                        {String.fromCharCode(97 + optIdx)}. {option}
                      </button>
                    ))}
                  </div>
                )}

              {/* Multiple Choice Questions */}
              {msg.question?.type === "multiple" &&
                !isComplete &&
                idx === messages.length - 1 && (
                  <div className="mt-4 space-y-2">
                    {msg.question.options.map((option, optIdx) => (
                      <button
                        key={optIdx}
                        onClick={() => handleOptionSelect(option)}
                        className={`w-full text-left px-4 py-3 rounded-lg transition-all border text-sm ${
                          selectedMultiple.includes(option)
                            ? "bg-blue-500 text-white border-blue-600 shadow-md"
                            : "bg-blue-50 hover:bg-blue-100 border-blue-200"
                        }`}
                      >
                        <span className="mr-2 font-bold">
                          {selectedMultiple.includes(option) ? "✓" : "○"}
                        </span>
                        {String.fromCharCode(97 + optIdx)}. {option}
                      </button>
                    ))}
                    <button
                      onClick={handleMultipleSubmit}
                      disabled={selectedMultiple.length === 0}
                      className="w-full mt-3 px-4 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white rounded-lg transition-colors font-medium shadow-md"
                    >
                      Lanjutkan ({selectedMultiple.length} dipilih)
                    </button>
                  </div>
                )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl px-5 py-3 shadow-lg border border-gray-100">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t-2 border-gray-200 p-4 shadow-lg">
        {isComplete ? (
          <div className="flex gap-3 max-w-4xl mx-auto">
            <button
              onClick={downloadSummary}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Download Ringkasan
            </button>
            <button
              onClick={resetChat}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <RefreshCw size={20} />
              Mulai Anamnesis Baru
            </button>
          </div>
        ) : (
          <>
            {currentQuestion?.type !== "choice" &&
              currentQuestion?.type !== "multiple" &&
              currentQuestion?.type !== "complaint_selection" && (
                <div className="flex gap-3 max-w-4xl mx-auto">
                  <input
                    type={
                      currentQuestion?.type === "number" ? "number" : "text"
                    }
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        if (isMedicalHistory) {
                          handleMedicalHistory();
                        } else {
                          handleSend();
                        }
                      }
                    }}
                    placeholder={
                      currentQuestion?.placeholder || "Ketik jawaban Anda..."
                    }
                    className="flex-1 px-5 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-all shadow-sm"
                    min={currentQuestion?.type === "number" ? 0 : undefined}
                    max={currentQuestion?.type === "number" ? 10 : undefined}
                  />
                  <button
                    onClick={
                      isMedicalHistory ? handleMedicalHistory : handleSend
                    }
                    disabled={!currentInput.trim()}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg disabled:shadow-none flex items-center gap-2"
                  >
                    <Send size={20} />
                    Kirim
                  </button>
                </div>
              )}
          </>
        )}
      </div>
    </div>
  );
};

export default DentalAnamnesisBot;
