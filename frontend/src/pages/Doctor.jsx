import React from 'react';
import { MessageCircle, Clock, MapPin, Mail, GraduationCap, Award, Star, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { doctorProfile } from '../data/mock';

const Doctor = () => {
  const handleWhatsAppConsultation = () => {
    const message = encodeURIComponent(
      'Halo Dr. ' + doctorProfile.name.split(' ')[1] + ', saya ingin berkonsultasi mengenai kesehatan gigi. Terima kasih.'
    );
    const whatsappUrl = `https://wa.me/${doctorProfile.whatsapp}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmailContact = () => {
    const subject = encodeURIComponent('Konsultasi Kesehatan Gigi');
    const body = encodeURIComponent(
      'Halo Dr. ' + doctorProfile.name.split(' ')[1] + ',\n\nSaya ingin berkonsultasi mengenai kesehatan gigi.\n\nTerima kasih.'
    );
    const emailUrl = `mailto:${doctorProfile.email}?subject=${subject}&body=${body}`;
    window.open(emailUrl);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-pink-50">
      {/* Header Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Konsultasi dengan
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-purple-600"> Dokter Spesialis</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Dapatkan konsultasi profesional dari dokter spesialis kedokteran gigi anak yang berpengalaman. 
              Konsultasi mudah melalui WhatsApp kapan saja Anda membutuhkan.
            </p>
          </div>
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Doctor Info Card */}
            <div className="lg:col-span-2">
              <Card className="bg-white shadow-xl border-0 overflow-hidden">
                <div className="bg-gradient-to-r from-teal-500 to-purple-500 h-32"></div>
                <CardContent className="relative p-8">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-6">
                    <div className="relative">
                      <img 
                        src={doctorProfile.photo} 
                        alt={doctorProfile.name}
                        className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover -mt-16"
                      />
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                        <MessageCircle className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left">
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        {doctorProfile.name}
                      </h2>
                      <Badge className="mb-4 bg-purple-100 text-purple-700 text-lg px-4 py-2">
                        {doctorProfile.specialization}
                      </Badge>
                      
                      <div className="flex flex-wrap justify-center sm:justify-start gap-4 mb-6">
                        <div className="flex items-center text-gray-600">
                          <Star className="w-5 h-5 text-yellow-400 mr-2" />
                          <span className="font-semibold text-yellow-600">4.9/5</span>
                          <span className="ml-1">(150+ ulasan)</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Award className="w-5 h-5 text-teal-500 mr-2" />
                          <span>5+ tahun pengalaman</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 leading-relaxed mb-6">
                        Dokter spesialis yang berpengalaman dalam menangani kesehatan gigi dan mulut anak. 
                        Memberikan pelayanan konsultasi yang ramah dan profesional untuk membantu 
                        menjaga kesehatan gigi keluarga Anda.
                      </p>
                      
                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button 
                          onClick={handleWhatsAppConsultation}
                          size="lg"
                          className="bg-green-500 hover:bg-green-600 text-white rounded-full px-6 py-3 transition-all duration-300 transform hover:scale-105"
                        >
                          <MessageCircle className="w-5 h-5 mr-2" />
                          Konsultasi WhatsApp
                        </Button>
                        <Button 
                          onClick={handleEmailContact}
                          variant="outline"
                          size="lg"
                          className="border-2 border-teal-500 text-teal-600 hover:bg-teal-500 hover:text-white rounded-full px-6 py-3 transition-all duration-300"
                        >
                          <Mail className="w-5 h-5 mr-2" />
                          Email Konsultasi
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Info */}
            <div className="space-y-6">
              {/* Schedule Card */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Clock className="w-5 h-5 mr-2 text-teal-600" />
                    Jadwal Konsultasi
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-teal-50 rounded-lg">
                    <p className="font-semibold text-teal-800 mb-1">Hari Kerja</p>
                    <p className="text-teal-700">{doctorProfile.schedule.weekdays}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="font-semibold text-purple-800 mb-1">Akhir Pekan</p>
                    <p className="text-purple-700">{doctorProfile.schedule.weekend}</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="font-semibold text-green-800 mb-1">WhatsApp</p>
                    <p className="text-green-700">{doctorProfile.schedule.consultation}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Phone className="w-5 h-5 mr-2 text-purple-600" />
                    Informasi Kontak
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="font-medium text-gray-900">WhatsApp</p>
                      <p className="text-sm text-gray-600">+{doctorProfile.whatsapp}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-600">{doctorProfile.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-red-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Lokasi Praktik</p>
                      <p className="text-sm text-gray-600">{doctorProfile.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <Card className="bg-white shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <GraduationCap className="w-6 h-6 mr-3 text-blue-600" />
                  Pendidikan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {doctorProfile.education.map((edu, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">{edu}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card className="bg-white shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Award className="w-6 h-6 mr-3 text-purple-600" />
                  Pengalaman
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {doctorProfile.experience.map((exp, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-3 h-3 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">{exp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Jenis Layanan Konsultasi
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan berbagai jenis konsultasi untuk memenuhi kebutuhan kesehatan gigi keluarga Anda
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Konsultasi Umum",
                description: "Tanya jawab seputar kesehatan gigi dan mulut dasar",
                icon: MessageCircle,
                color: "from-green-400 to-green-500",
                features: ["Gratis melalui WhatsApp", "Respons dalam 24 jam", "Saran perawatan dasar"]
              },
              {
                title: "Konsultasi Anak",
                description: "Spesialisasi masalah gigi dan mulut pada anak-anak",
                icon: Star,
                color: "from-purple-400 to-purple-500",
                features: ["Konsultasi khusus anak", "Tips perawatan gigi bayi", "Panduan untuk orang tua"]
              },
              {
                title: "Konsultasi Mendalam",
                description: "Analisis kasus kompleks dengan rekomendasi lengkap",
                icon: Award,
                color: "from-pink-400 to-pink-500",
                features: ["Analisis kasus detail", "Rekomendasi treatment", "Follow-up konsultasi"]
              }
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center justify-center">
                          <div className="w-2 h-2 bg-teal-500 rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Alert className="border-orange-200 bg-orange-50">
            <AlertDescription className="text-orange-800 text-center">
              <strong className="block text-lg mb-2">Disclaimer Penting</strong>
              Informasi dan konsultasi yang diberikan melalui platform ini bersifat edukasi dan tidak menggantikan 
              diagnosis atau pemeriksaan langsung oleh dokter. Untuk kondisi darurat gigi atau masalah serius, 
              segera kunjungi klinik atau rumah sakit terdekat untuk mendapatkan penanganan yang tepat.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Siap Berkonsultasi?
          </h2>
          <p className="text-xl text-teal-100 mb-8 leading-relaxed">
            Jangan ragu untuk bertanya. Tim kami siap membantu menjawab pertanyaan 
            seputar kesehatan gigi keluarga Anda.
          </p>
          <Button 
            onClick={handleWhatsAppConsultation}
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white rounded-full px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Mulai Konsultasi WhatsApp
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Doctor;