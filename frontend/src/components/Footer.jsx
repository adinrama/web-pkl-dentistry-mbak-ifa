import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold">EdukasiGigi</h3>
                <p className="text-teal-200 text-sm">Kesehatan Gigi untuk Keluarga</p>
              </div>
            </div>
            <p className="text-teal-100 text-sm leading-relaxed mb-4">
              Platform edukasi kesehatan gigi terpercaya untuk ibu dan anak. 
              Dapatkan informasi terkini dan konsultasi dengan dokter profesional.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center hover:bg-teal-400 transition-colors cursor-pointer">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center hover:bg-teal-400 transition-colors cursor-pointer">
                <Mail className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Menu Utama</h4>
            <ul className="space-y-2">
              {[
                { name: 'Beranda', href: '/' },
                { name: 'Video Edukasi', href: '/videos' },
                { name: 'Kuis Interaktif', href: '/quiz' },
                { name: 'Konsultasi Dokter', href: '/doctor' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href} 
                    className="text-teal-100 hover:text-white transition-colors duration-200 text-sm block py-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Educational Topics */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Topik Edukasi</h4>
            <ul className="space-y-2">
              {[
                'Kesehatan Gigi Anak',
                'Pencegahan Karies',
                'Perawatan Gusi',
                'Teknik Menyikat Gigi',
                'Nutrisi untuk Gigi Sehat'
              ].map((topic) => (
                <li key={topic}>
                  <span className="text-teal-100 text-sm block py-1">
                    {topic}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak & Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-teal-300 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Jam Konsultasi</p>
                  <p className="text-teal-100 text-xs">Senin - Jumat: 09:00 - 17:00</p>
                  <p className="text-teal-100 text-xs">Sabtu: 09:00 - 14:00</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MessageCircle className="w-5 h-5 text-teal-300 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">WhatsApp 24/7</p>
                  <p className="text-teal-100 text-xs">Konsultasi cepat dan responsif</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-teal-300 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-teal-100 text-xs">info@edukasigigi.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-teal-500 mt-8 pt-8">
          <div className="bg-teal-500/20 rounded-lg p-4 mb-6">
            <p className="text-sm text-teal-100 leading-relaxed">
              <strong className="text-white">Disclaimer:</strong> Informasi dalam website ini bersifat edukasi dan tidak menggantikan 
              diagnosis atau konsultasi langsung dengan dokter. Untuk kondisi darurat atau masalah serius, 
              segera kunjungi fasilitas kesehatan terdekat.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-teal-100">
            <p>
              © {currentYear} EdukasiGigi. Semua hak cipta dilindungi undang-undang.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <Link to="/privacy" className="hover:text-white transition-colors">
                Kebijakan Privasi
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Syarat & Ketentuan
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Kontak
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;