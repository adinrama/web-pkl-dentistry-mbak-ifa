import React from "react";
import {
  Target,
  Users,
  BookOpen,
  Award,
  MessageSquare,
  MessageCircle,
  Mail,
  MapPin,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import SweetTooth from "../assets/images/sweet_tooth1.png";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 via-orange-50 via-teal-50 via-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-20 h-20 bg-gradient-to-r from-green-200 to-teal-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-60 left-20 w-16 h-16 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-30 animate-bounce"></div>
        <div
          className="absolute bottom-32 right-40 w-24 h-24 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-30 animate-ping"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>
      {/* Header Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 via-pink-500 via-purple-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse">
              <img src={SweetTooth} alt="Logo SweetTooth" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Tentang
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-teal-500 via-purple-600 to-pink-600">
                {" "}
                SweetTooth
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Sweet tooth adalah platform yang dikembangkan oleh kami mahasiswa
              Koas kedokteran gigi RSGM IIK Bhakta sebagai bentuk hasil
              Kepaniteraan IKGMP yang dilakukan di Puskesmas Mojo. Kami berharap
              dengan adanya Platform menjadi sarana yang mudah untuk ibu dalam
              merawat dan mengajarkan sang buah hati dalam bidang Kesehatan gigi
              dan mulut.
            </p>
            <p className="text-xl italic mt-2 text-gray-600 max-w-3xl mx-auto leading-relaxed">
              ~ Fatih Hanifa Jati ~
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
                  Menyediakan edukasi kesehatan gigi yang mudah diakses dan
                  dipahami oleh ibu-ibu untuk membantu mereka merawat kesehatan
                  gigi dan mulut keluarga dengan benar.
                </p>
                <ul className="space-y-3">
                  {[
                    "Memberikan informasi kesehatan gigi yang klinis dan terpercaya",
                    "Menyediakan platform pembelajaran interaktif yang user-friendly",
                    "Memfasilitasi akses konsultasi langsung dengan instansi kesehatan",
                    "Meningkatkan kesadaran pentingnya kesehatan gigi keluarga",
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
                  Menjadi platform edukasi kesehatan gigi terdepan yang membantu
                  menciptakan keluarga Indonesia dengan kesehatan gigi dan mulut
                  yang optimal.
                </p>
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
              Tentang Puskesmas Mojo
            </h2>
          </div>

          <Card className="bg-white shadow-xl border-0 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed text-lg">
                  UPTD Puskesmas Mojo merupakan salah satu fasilitas pelayanan
                  kesehatan tingkat pertama yang berlokasi di Kabupaten Kediri,
                  Jawa Timur. Puskesmas ini dikenal sebagai Puskesmas Rawat Inap
                  dan telah mencapai status Akreditasi Paripurna, menunjukkan
                  komitmennya terhadap kualitas pelayanan kesehatan yang
                  optimal.
                </p>

                <p className="text-gray-700 leading-relaxed text-lg">
                  Puskesmas Mojo memiliki cakupan wilayah kerja yang luas,
                  melayani sebagian besar desa di wilayah Kecamatan Mojo,
                  Kabupaten Kediri. Sebagai Puskesmas dengan status Akreditasi
                  Paripurna, UPTD Puskesmas Mojo berfungsi menyelenggarakan
                  Upaya Kesehatan Masyarakat (UKM) dan Upaya Kesehatan
                  Perorangan (UKP) secara terpadu. Pelayanan yang
                  diselenggarakan mencakup aspek promotif, preventif, kuratif,
                  dan rehabilitatif.
                </p>

                <p className="text-gray-700 leading-relaxed text-lg">
                  Puskesmas ini menjalankan ragam program kesehatan yang
                  dikelompokkan ke dalam lima kluster utama untuk mempermudah
                  manajemen dan pelaksanaan program. Kluster-kluster ini
                  mencerminkan fokus Puskesmas dalam memberikan pelayanan
                  kesehatan yang komprehensif kepada masyarakat di wilayah
                  kerjanya.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg shadow-lg">
                    <h2 className="font-bold text-orange-800 mb-3">
                      Kluster Utama
                    </h2>
                    <ul className="space-y-2 text-orange-700 text-sm">
                      <li>• Manajemen</li>
                      <li>• Kesehatan Ibu dan Anak</li>
                      <li>• Kesehatan Dewasa dan Lansia</li>
                      <li>
                        • Penanggulangan Penyakit dan Kesehatan Lingkungan
                      </li>
                      <li>• Lintas Kluster</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg shadow-lg">
                    <h2 className="font-bold text-teal-800 mb-3">Alamat</h2>
                    <ul className="space-y-2 text-teal-700 text-sm">
                      <p>
                        Jl. Raya Mojo No.201, RT.01/RW.01, Mojo, Kec. Mojo,
                        Kabupaten Kediri, Jawa Timur 64162.
                      </p>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Development Background */}
      <section className="py-16 bg-gradient-to-br from-blue-50 via-teal-50 via-green-50 to-yellow-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-16 h-16 bg-gradient-to-r from-blue-200 to-teal-200 rounded-full opacity-40 animate-bounce"></div>
          <div
            className="absolute bottom-20 right-20 w-20 h-20 bg-gradient-to-r from-green-200 to-yellow-200 rounded-full opacity-40 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Tentang RSGM IIK Bhakta
            </h2>
          </div>

          <Card className="bg-white shadow-xl border-0 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed text-lg">
                  Rumah Sakit Gigi dan Mulut Institut Ilmu Kesehatan Bhakti
                  Wiyata (RSGM IIK Bhakti Wiyata) merupakan rumah sakit khusus
                  gigi dan mulut yang didirikan di Kota Kediri Kesehatan Bhakti
                  Wiyata. Sebagai institusi pelayanan publik, RSGM IIK BW
                  memiliki komitmen untuk memberikan pelayanan prima dengan
                  motto{" "}
                  <span className="font-bold italic">
                    "Service Exellence with Smile"
                  </span>{" "}
                  dan budaya kerja <span className="font-bold">RESPECT</span>{" "}
                  baik terhadap para pasien dan juga saat menjalankan fungsinya
                  sebagai rumah sakit yang berorientasi kepada{" "}
                  <span className="font-bold italic">"Patient Safety"</span>{" "}
                  guna mencapai mutu pelayanan terbaik.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg shadow-lg">
                    <h2 className="font-bold text-orange-800 mb-3">
                      Dokter Spesialis
                    </h2>
                    <ul className="space-y-2 text-orange-700 text-sm">
                      <li>• Dokter gigi spesialis bedah mulut</li>
                      <li>• Dokter gigi spesialis ortodonsia</li>
                      <li>• Dokter gigi spesialis periodonsia</li>
                      <li>• Dokter gigi spesialis konservasi</li>
                      <li>• Dokter gigi spesialis prostodonsia</li>
                      <li>• Dokter gigi spesialis kedokteran gigi anak</li>
                      <li>• Dokter gigi spesialis penyakit mulut</li>
                      <li>• Dokter gigi spesialis radiologi kedokteran gigi</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg shadow-lg">
                    <h2 className="font-bold text-teal-800 mb-3">Alamat</h2>
                    <ul className="space-y-2 text-teal-700 text-sm">
                      <p>Jl. Wahid Hasyim No. 65 Kediri </p>
                    </ul>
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
              Kami terbuka untuk feedback, saran, dan kerja sama dalam
              pengembangan platform ini
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="text-center bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <Mail className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Untuk pertanyaan umum dan feedback
                </p>
                <Button
                  variant="outline"
                  className="border-teal-500 text-teal-600 hover:bg-teal-50"
                  onClick={() => window.open("mailto:fatih21jatii@gmail.com")}
                >
                  Kirim Email
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <MessageCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Support dan bantuan teknis
                </p>
                <Button
                  variant="outline"
                  className="border-green-500 text-green-600 hover:bg-green-50"
                  onClick={() => window.open("https://wa.me/6281325821931")}
                >
                  Chat WhatsApp
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Lokasi</h3>
                <p className="text-gray-600 text-sm mb-4">Instansi kesehatan</p>
                <p className="text-gray-700 text-sm">Puskesmas Mojo</p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white shadow-lg border-0">
              <CardContent className="p-6">
                <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Lokasi</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Institusi pendidikan
                </p>
                <p className="text-gray-700 text-sm">
                  S1 Pendidikan Kedokteran Gigi
                  <br />
                  Institut Ilmu Kesehatan Bhakti Wiyata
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
            Bergabunglah dengan komunitas keluarga yang peduli kesehatan gigi
            dan mulut. Mulai perjalanan edukasi Anda hari ini!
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
              <Link to="/chatbot">
                <MessageSquare className="w-5 h-5 mr-2" />
                Konsultasi Gratis
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
