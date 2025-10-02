import React from 'react';
import { Link } from 'react-router-dom';
import { Play, BookOpen, MessageCircle, Star, Users, Award, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { videoData, testimonials } from '../data/mock';

const Home = () => {
  const featuredVideos = videoData.slice(0, 3);
  const stats = [
    { icon: Users, label: 'Ibu Teredukasi', value: '1,500+' },
    { icon: Play, label: 'Video Pembelajaran', value: '50+' },
    { icon: Award, label: 'Rating Kepuasan', value: '4.9/5' },
    { icon: Clock, label: 'Konsultasi 24/7', value: 'Tersedia' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-50 via-purple-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="mb-4 bg-teal-100 text-teal-700 hover:bg-teal-200">
                🦷 Platform Edukasi Gigi Terpercaya
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Kesehatan Gigi
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-purple-600"> Dimulai </span>
                dari Keluarga
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Platform edukasi kesehatan gigi khusus untuk ibu dan anak. 
                Pelajari cara merawat gigi dengan benar melalui video interaktif, 
                kuis edukatif, dan konsultasi langsung dengan dokter spesialis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105"
                >
                  <Link to="/videos">
                    <Play className="w-5 h-5 mr-2" />
                    Mulai Belajar
                  </Link>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
                >
                  <Link to="/quiz">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Ikuti Kuis
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-br from-teal-100 to-purple-100 rounded-2xl p-6">
                  <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-r from-teal-500 to-purple-500 rounded-full mx-auto mb-4">
                    <Play className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
                    Video Edukasi Interaktif
                  </h3>
                  <p className="text-gray-600 text-center text-sm">
                    Lebih dari 50+ video pembelajaran dengan animasi menarik
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-teal-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-teal-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Video Pembelajaran Populer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Materi edukasi pilihan yang paling banyak ditonton dan bermanfaat
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVideos.map((video) => (
              <Card key={video.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-lg">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <Badge className="absolute top-3 left-3 bg-teal-500 text-white">
                    {video.duration}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3 text-purple-600 border-purple-200">
                    {video.category}
                  </Badge>
                  <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {video.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              asChild 
              size="lg" 
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-8 py-4 transition-all duration-300 transform hover:scale-105"
            >
              <Link to="/videos">
                Lihat Semua Video
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih EdukasiGigi?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Platform pembelajaran kesehatan gigi yang komprehensif dan mudah diakses
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Play,
                title: "Video Animasi Interaktif",
                description: "Pembelajaran melalui video animasi yang menarik dan mudah dipahami, cocok untuk segala usia",
                color: "from-teal-500 to-teal-600"
              },
              {
                icon: BookOpen,
                title: "Kuis Edukatif",
                description: "Uji pemahaman dengan kuis interaktif yang terintegrasi dengan Google Forms dan penilaian otomatis",
                color: "from-purple-500 to-purple-600"
              },
              {
                icon: MessageCircle,
                title: "Konsultasi 24/7",
                description: "Konsultasi langsung dengan dokter spesialis melalui WhatsApp kapan saja Anda membutuhkan",
                color: "from-pink-500 to-pink-600"
              }
            ].map((feature, index) => (
              <Card key={index} className="text-center p-8 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Testimoni Pengguna
            </h2>
            <p className="text-xl text-gray-600">
              Apa kata para ibu tentang EdukasiGigi
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="p-6 border-0 shadow-lg bg-white">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Mulai Perjalanan Kesehatan Gigi Keluarga Anda
          </h2>
          <p className="text-xl text-teal-100 mb-8 leading-relaxed">
            Bergabunglah dengan ribuan ibu yang telah mempercayakan edukasi kesehatan gigi keluarga mereka kepada kami
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-white text-teal-600 hover:bg-gray-100 rounded-full px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <Link to="/videos">
                <Play className="w-5 h-5 mr-2" />
                Mulai Belajar Sekarang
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
                Konsultasi Gratis
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;