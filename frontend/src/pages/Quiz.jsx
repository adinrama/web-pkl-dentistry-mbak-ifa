import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, Clock, BarChart3, Trophy } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { quizData, storageHelper } from '../data/mock';

const Quiz = () => {
  const [quizHistory, setQuizHistory] = useState([]);
  const [showEmbeddedForm, setShowEmbeddedForm] = useState(false);

  useEffect(() => {
    // Load quiz history from localStorage
    const history = storageHelper.getQuizHistory();
    setQuizHistory(history);
  }, []);

  const handleStartQuiz = () => {
    setShowEmbeddedForm(true);
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (percentage) => {
    if (percentage >= 80) return { text: 'Excellent', color: 'bg-green-100 text-green-800' };
    if (percentage >= 60) return { text: 'Good', color: 'bg-yellow-100 text-yellow-800' };
    return { text: 'Needs Improvement', color: 'bg-red-100 text-red-800' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50">
      {/* Header Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Kuis Interaktif
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600"> Kesehatan Gigi</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Uji pengetahuan Anda tentang kesehatan gigi dengan kuis interaktif yang terintegrasi dengan Google Forms. 
              Dapatkan hasil langsung dan lacak perkembangan pembelajaran Anda.
            </p>
          </div>

          {/* Quiz Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center p-6 bg-white shadow-lg border-0">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">10 Menit</h3>
              <p className="text-gray-600 text-sm">Durasi kuis yang efisien untuk pembelajaran optimal</p>
            </Card>
            
            <Card className="text-center p-6 bg-white shadow-lg border-0">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">15 Pertanyaan</h3>
              <p className="text-gray-600 text-sm">Soal pilihan ganda dan benar/salah yang komprehensif</p>
            </Card>
            
            <Card className="text-center p-6 bg-white shadow-lg border-0">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Skor Langsung</h3>
              <p className="text-gray-600 text-sm">Dapatkan hasil dan pembahasan secara otomatis</p>
            </Card>
          </div>

          {/* Quiz Description */}
          <Card className="mb-8 bg-white shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                {quizData.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed mb-6">
                {quizData.description}
              </p>
              
              <Alert className="mb-6 border-blue-200 bg-blue-50">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800">
                  <strong>Petunjuk:</strong> Pastikan Anda telah menonton video edukasi sebelum mengerjakan kuis ini. 
                  Kuis ini akan membantu mengukur pemahaman Anda tentang materi yang telah dipelajari.
                </AlertDescription>
              </Alert>

              <div className="space-y-4 mb-8">
                <h4 className="font-semibold text-gray-900">Topik yang akan diujikan:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Perawatan gigi bayi dan anak',
                    'Pencegahan karies gigi',
                    'Teknik menyikat gigi yang benar',
                    'Pemilihan produk perawatan gigi',
                    'Gejala dan penanganan masalah gigi',
                    'Nutrisi untuk kesehatan gigi'
                  ].map((topic, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3" />
                      <span className="text-gray-700">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {!showEmbeddedForm ? (
                <div className="text-center">
                  <Button 
                    onClick={handleStartQuiz}
                    size="lg"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Mulai Kuis Sekarang
                  </Button>
                  <p className="text-sm text-gray-500 mt-4">
                    Kuis akan dibuka dalam format Google Forms yang user-friendly
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-gray-900">Kuis Interaktif</h4>
                    <Button 
                      variant="outline" 
                      onClick={() => setShowEmbeddedForm(false)}
                      className="text-gray-600"
                    >
                      Tutup Kuis
                    </Button>
                  </div>
                  
                  {/* Embedded Google Form */}
                  <div className="bg-white rounded-lg shadow-inner">
                    <iframe
                      src={quizData.googleFormUrl}
                      width="100%"
                      height="800"
                      frameBorder="0"
                      title="Kuis Kesehatan Gigi"
                      className="rounded-lg"
                    >
                      Loading form...
                    </iframe>
                  </div>
                  
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Setelah menyelesaikan kuis, hasil akan tersimpan otomatis dan Anda dapat melihat 
                      skor serta pembahasan jawaban yang benar.
                    </AlertDescription>
                  </Alert>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quiz History */}
          {quizHistory.length > 0 && (
            <Card className="bg-white shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                  <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
                  Riwayat Kuis Anda
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {quizHistory.slice(-5).reverse().map((result, index) => {
                    const badge = getScoreBadge(result.percentage);
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                            <BarChart3 className="w-6 h-6 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              Kuis #{quizHistory.length - index}
                            </p>
                            <p className="text-sm text-gray-500">
                              {new Date(result.date).toLocaleDateString('id-ID', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${getScoreColor(result.percentage)}`}>
                            {result.percentage}%
                          </p>
                          <Badge className={badge.color}>
                            {badge.text}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {quizHistory.length > 5 && (
                  <div className="text-center mt-6">
                    <p className="text-sm text-gray-500">
                      Menampilkan 5 kuis terakhir dari {quizHistory.length} total kuis
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Integration Info Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Cara Kerja Integrasi Google Forms
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-blue-600 font-bold text-lg">1</span>
              </div>
              <h3 className="font-semibold text-gray-900">Buat Google Form</h3>
              <p className="text-sm text-gray-600">
                Buat kuis di Google Forms dengan mengaktifkan mode quiz dan atur poin untuk setiap soal
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-purple-600 font-bold text-lg">2</span>
              </div>
              <h3 className="font-semibold text-gray-900">Embed di Website</h3>
              <p className="text-sm text-gray-600">
                Dapatkan link embed form dan integrasikan ke dalam website untuk pengalaman seamless
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-green-600 font-bold text-lg">3</span>
              </div>
              <h3 className="font-semibold text-gray-900">Hasil Otomatis</h3>
              <p className="text-sm text-gray-600">
                Peserta mendapat skor langsung dan hasil tersimpan di Google Sheets untuk analisis
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quiz;