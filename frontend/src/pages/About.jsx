import React from 'react';
import { Heart, Target, Users, BookOpen, Award, MessageCircle, Mail, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const About = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Video Edukasi Interaktif",
      description: "Koleksi video animasi yang mudah dipahami dengan materi kesehatan gigi komprehensif"
    },
    {
      icon: Award,
      title: "Kuis Terintegrasi",
      description: "Sistem kuis dengan Google Forms yang memberikan penilaian dan feedback langsung"
    },
    {
      icon: MessageCircle,
      title: "Konsultasi 24/7",
      description: "Akses konsultasi dengan dokter spesialis melalui WhatsApp kapan saja dibutuhkan"
    }
  ];

  const team = [
    {
      name: "Tim Pengembang",
      role: "Mahasiswa Kedokteran Gigi",
      description: "Dikembangkan sebagai tugas praktik kerja dengan fokus pada edukasi kesehatan gigi keluarga"
    }
  ];

  const references = [
    "American Academy of Pediatric Dentistry (AAPD) Guidelines",
    "WHO Oral Health Programme",
    "Indonesian Dental Association (PDGI) Standards",
    "Pediatric Dental Care Best Practices",
    "Evidence-Based Preventive Dentistry Research"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 via-orange-50 via-teal-50 via-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-20 h-20 bg-gradient-to-r from-green-200 to-teal-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-60 left-20 w-16 h-16 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-32 right-40 w-24 h-24 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-30 animate-ping" style={{animationDelay: '1s'}}></div>
      </div>
      {/* Header Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 via-pink-500 via-purple-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Tentang
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-teal-500 via-purple-600 to-pink-600"> EdukasiGigi</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Platform edukasi kesehatan gigi yang dikembangkan khusus untuk membantu ibu dalam 
              merawat kesehatan gigi dan mulut keluarga dengan informasi yang mudah dipahami dan terpercaya.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="bg-white shadow-xl border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Target className="w-8 h-8 mr-3 text-teal-600" />
                  Misi Kami
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Menyediakan edukasi kesehatan gigi yang mudah diakses dan dipahami oleh ibu-ibu 
                  untuk membantu mereka merawat kesehatan gigi dan mulut keluarga dengan benar.
                </p>
                <ul className="space-y-3">
                  {[
                    "Memberikan informasi kesehatan gigi yang akurat dan terpercaya",
                    "Menyediakan platform pembelajaran interaktif yang user-friendly",
                    "Memfasilitasi akses konsultasi dengan dokter spesialis",
                    "Meningkatkan kesadaran pentingnya kesehatan gigi keluarga"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-xl border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Users className="w-8 h-8 mr-3 text-purple-600" />
                  Visi Kami
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Menjadi platform edukasi kesehatan gigi terdepan yang membantu menciptakan 
                  keluarga Indonesia dengan kesehatan gigi dan mulut yang optimal.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg shadow-lg">
                    <div className="text-2xl font-bold text-orange-600">1,500+</div>
                    <div className="text-sm text-orange-700">Keluarga Teredukasi</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg shadow-lg">
                    <div className="text-2xl font-bold text-teal-600">50+</div>
                    <div className="text-sm text-teal-700">Video Pembelajaran</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg shadow-lg">
                    <div className="text-2xl font-bold text-pink-600">4.9/5</div>
                    <div className="text-sm text-pink-700">Rating Pengguna</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg shadow-lg">
                    <div className="text-2xl font-bold text-green-600">24/7</div>
                    <div className="text-sm text-green-700">Konsultasi Tersedia</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Fitur Utama Platform
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tiga pilar utama yang menjadi kekuatan EdukasiGigi dalam memberikan edukasi kesehatan gigi terbaik
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Development Background */}
      <section className="py-16 bg-gradient-to-br from-blue-50 via-teal-50 via-green-50 to-yellow-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-16 h-16 bg-gradient-to-r from-blue-200 to-teal-200 rounded-full opacity-40 animate-bounce"></div>
          <div className="absolute bottom-20 right-20 w-20 h-20 bg-gradient-to-r from-green-200 to-yellow-200 rounded-full opacity-40 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Latar Belakang Pengembangan
            </h2>
          </div>
          
          <Card className="bg-white shadow-xl border-0 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="text-center">
                  <Badge className="mb-4 bg-purple-100 text-purple-700 text-lg px-4 py-2">
                    Tugas Praktik Kerja - Mahasiswa Kedokteran Gigi
                  </Badge>
                </div>
                
                <p className="text-gray-700 leading-relaxed text-lg">
                  Website EdukasiGigi dikembangkan sebagai bagian dari tugas praktik kerja mahasiswa 
                  kedokteran gigi dengan tujuan memberikan kontribusi nyata dalam meningkatkan 
                  kesadaran dan pengetahuan masyarakat tentang kesehatan gigi dan mulut.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg shadow-lg">
                    <h4 className="font-bold text-orange-800 mb-3">Identifikasi Masalah</h4>
                    <ul className="space-y-2 text-orange-700 text-sm">
                      <li>• Kurangnya akses informasi kesehatan gigi yang mudah dipahami</li>
                      <li>• Keterbatasan waktu konsultasi dengan dokter</li>
                      <li>• Perlunya edukasi preventif untuk ibu dan anak</li>
                    </ul>
                  </div>
                  
                  <div className="p-6 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg shadow-lg">
                    <h4 className="font-bold text-teal-800 mb-3">Solusi yang Ditawarkan</h4>
                    <ul className="space-y-2 text-teal-700 text-sm">
                      <li>• Platform edukasi digital yang responsive</li>
                      <li>• Video pembelajaran dengan animasi menarik</li>
                      <li>• Akses konsultasi yang mudah dan terjangkau</li>
                    </ul>
                  </div>
                </div>
                
                <div className="text-center mt-8">
                  <p className="text-gray-600 italic">
                    "Dengan teknologi digital, kami berharap dapat menjangkau lebih banyak keluarga 
                    Indonesia untuk memberikan edukasi kesehatan gigi yang berkualitas."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* References */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Referensi Ilmiah
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Semua konten edukasi dalam platform ini berdasarkan pada sumber-sumber ilmiah terpercaya
            </p>
          </div>
          
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">Sumber Referensi Utama:</h4>
                  <ul className="space-y-3">
                    {references.map((ref, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{ref}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-bold text-gray-900 mb-4">Prinsip Konten:</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-green-800 font-medium">✓ Evidence-Based</p>
                      <p className="text-green-700 text-sm">Berdasarkan penelitian ilmiah terkini</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-blue-800 font-medium">✓ Peer-Reviewed</p>
                      <p className="text-blue-700 text-sm">Telah melalui review dari ahli</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-purple-800 font-medium">✓ Praktis & Aplikatif</p>
                      <p className="text-purple-700 text-sm">Mudah diterapkan dalam kehidupan sehari-hari</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact & Support */}
      <section className="py-16 bg-gradient-to-br from-teal-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Kontak & Dukungan
            </h2>
            <p className="text-gray-600">
              Kami terbuka untuk feedback, saran, dan kerja sama dalam pengembangan platform ini
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <Mail className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 text-sm mb-4">Untuk pertanyaan umum dan feedback</p>
                <Button 
                  variant="outline" 
                  className="border-teal-500 text-teal-600 hover:bg-teal-50"
                  onClick={() => window.open('mailto:info@edukasigigi.com')}
                >
                  Kirim Email
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <MessageCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
                <p className="text-gray-600 text-sm mb-4">Support dan bantuan teknis</p>
                <Button 
                  variant="outline" 
                  className="border-green-500 text-green-600 hover:bg-green-50"
                  onClick={() => window.open('https://wa.me/6281234567890')}
                >
                  Chat WhatsApp
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Lokasi</h3>
                <p className="text-gray-600 text-sm mb-4">Institusi pendidikan</p>
                <p className="text-gray-700 text-sm">
                  Fakultas Kedokteran Gigi<br />
                  Universitas Indonesia
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Mari Bersama Menjaga Kesehatan Gigi Keluarga
          </h2>
          <p className="text-xl text-teal-100 mb-8 leading-relaxed">
            Bergabunglah dengan komunitas keluarga yang peduli kesehatan gigi dan mulut. 
            Mulai perjalanan edukasi Anda hari ini!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg" 
              className="bg-white text-teal-600 hover:bg-gray-100 rounded-full px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <Link to="/videos">
                <BookOpen className="w-5 h-5 mr-2" />
                Mulai Belajar
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline" 
              size="lg" 
              className="border-2 border-white text-white hover:bg-white hover:text-teal-600 rounded-full px-8 py-4 text-lg font-semibold transition-all duration-300"
            >
              <Link to="/doctor">
                <MessageCircle className="w-5 h-5 mr-2" />
                Konsultasi Dokter
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;