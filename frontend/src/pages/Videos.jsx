import React, { useState, useEffect } from "react";
import { Play, Clock, BookOpen, Heart, Filter, Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { videoData, categories, storageHelper } from "../data/mock";

const Videos = () => {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState(videoData);

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = JSON.parse(
      localStorage.getItem("favoriteVideos") || "[]"
    );
    setFavorites(savedFavorites);
  }, []);

  useEffect(() => {
    // Filter videos based on category and search term
    let filtered = videoData;

    if (selectedCategory !== "Semua") {
      filtered = filtered.filter(
        (video) => video.category === selectedCategory
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (video) =>
          video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          video.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          video.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    setFilteredVideos(filtered);
  }, [selectedCategory, searchTerm]);

  const handleToggleFavorite = (videoId) => {
    const newFavorites = storageHelper.toggleFavorite(videoId);
    setFavorites(newFavorites);
  };

  const openVideoModal = (video) => {
    setSelectedVideo(video);
    // Simulate saving progress
    storageHelper.saveProgress(video.id, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 via-teal-50 via-purple-50 via-pink-50 to-blue-50">
      {/* Header Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Video Edukasi
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
                {" "}
                Kesehatan Gigi
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Koleksi lengkap video pembelajaran interaktif untuk memahami
              kesehatan gigi keluarga. Dari perawatan gigi bayi hingga teknik
              menyikat yang benar.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Cari video edukasi..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 py-3 border-gray-200 focus:border-teal-500 focus:ring-teal-500 rounded-full"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={
                    selectedCategory === category.name ? "default" : "outline"
                  }
                  onClick={() => setSelectedCategory(category.name)}
                  className={`rounded-full transition-all duration-300 ${
                    selectedCategory === category.name
                      ? "bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 text-white shadow-lg"
                      : "text-gray-600 border-gray-300 hover:border-orange-500 hover:text-orange-600"
                  }`}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredVideos.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Play className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Tidak ada video ditemukan
              </h3>
              <p className="text-gray-600 mb-6">
                Coba ubah kata kunci pencarian atau kategori yang dipilih
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("Semua");
                }}
                className="bg-gradient-to-r from-blue-500 via-teal-500 to-green-500 text-white rounded-full shadow-lg"
              >
                Reset Filter
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video) => (
                <Card
                  key={video.id}
                  className="group bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden"
                >
                  <div
                    className="relative cursor-pointer"
                    onClick={() => openVideoModal(video)}
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                    <Badge className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0 shadow-lg">
                      <Clock className="w-3 h-3 mr-1" />
                      {video.duration}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-3 right-3 w-8 h-8 p-0 bg-white/20 backdrop-blur-sm hover:bg-white/30"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(video.id);
                      }}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites.includes(video.id)
                            ? "text-red-500 fill-current"
                            : "text-white"
                        }`}
                      />
                    </Button>
                  </div>

                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-gradient-to-r from-blue-100 to-teal-100 text-blue-700 border-0">
                      {video.category}
                    </Badge>
                    <h3 className="font-bold text-lg text-gray-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {video.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {video.tags.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          className="text-xs bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 border-0"
                        >
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <BookOpen className="w-4 h-4 mr-1" />
                        {video.learningObjectives.length} Objektif
                      </div>
                      <Button
                        size="sm"
                        onClick={() => openVideoModal(video)}
                        className="bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        <Play className="w-4 h-4 mr-1" />
                        Tonton
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      <Dialog
        open={!!selectedVideo}
        onOpenChange={() => setSelectedVideo(null)}
      >
        <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {selectedVideo && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {selectedVideo.title}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Video Player */}
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                    title={selectedVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Video Info */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-gradient-to-r from-blue-100 to-teal-100 text-blue-700 border-0">
                      {selectedVideo.category}
                    </Badge>
                    <Badge variant="outline">
                      <Clock className="w-3 h-3 mr-1" />
                      {selectedVideo.duration}
                    </Badge>
                  </div>

                  <p className="text-gray-700 leading-relaxed">
                    {selectedVideo.description}
                  </p>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Tujuan Pembelajaran:
                    </h4>
                    <ul className="space-y-2">
                      {selectedVideo.learningObjectives.map(
                        (objective, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{objective}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedVideo.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="text-xs bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 border-0"
                      >
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Videos;
