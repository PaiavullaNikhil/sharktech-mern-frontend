import React, { useState, useEffect } from 'react';
import { testimonials } from '../data/testimonialsData';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');

  const toEmbedUrl = (url) => {
    if (!url) return '';

    // already an embed url
    if (url.includes('youtube.com/embed/')) {
      // remove query params from embed url
      const embedUrl = url.split('?')[0];
      return embedUrl;
    }

    try {
      const u = new URL(url);
      let videoId = '';

      // youtu.be/<id>?si=...
      if (u.hostname === 'youtu.be' || u.hostname === 'www.youtu.be') {
        videoId = u.pathname.replace('/', '').split('?')[0];
      }
      // youtube.com/watch?v=<id>
      else if (u.hostname.includes('youtube.com') && u.pathname === '/watch') {
        videoId = u.searchParams.get('v');
      }
      // youtube.com/shorts/<id>
      else if (u.hostname.includes('youtube.com') && u.pathname.startsWith('/shorts/')) {
        videoId = u.pathname.split('/shorts/')[1]?.split('/')[0];
      }

      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    } catch {
      return url;
    }
  };

  useEffect(() => {
    if (isVideoModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isVideoModalOpen]);

  const handlePlayVideo = (videoUrl) => {
    setCurrentVideoUrl(toEmbedUrl(videoUrl));
    setIsVideoModalOpen(true);
  };

  const closeModal = () => {
    setIsVideoModalOpen(false);
    setCurrentVideoUrl('');
  };

  useEffect(() => {
    if (!isVideoModalOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isVideoModalOpen]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getIndex = (offset) => {
    return (currentIndex + offset + testimonials.length) % testimonials.length;
  };

  return (
    <section id="testimonials" className="section-padding-lg bg-orange-50/50 overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16 px-4">
          <span className="section-label">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-family-display)" }}>
            What Our Clients Have to Say
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Clients trust us, and we take great pride in delivering quality solutions 
            that exceed their expectations.
          </p>
        </div>

        <div className="relative">
          <div className="flex items-center justify-center gap-6">
            
            {/* prev slide */}
            <div className="hidden xl:block w-64 flex-shrink-0">
              <div 
                className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
                onClick={prevSlide}
              >
                <img 
                  src={testimonials[getIndex(-1)].image} 
                  alt={testimonials[getIndex(-1)].name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-indigo-600/70" />
              </div>
            </div>

            {/* current slide */}
            <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 max-w-4xl px-4 sm:px-0">
              <div className="relative w-full max-w-[240px] sm:max-w-[200px] md:max-w-[220px] lg:max-w-[280px] xl:max-w-[320px] flex-shrink-0">
                <div className="aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl">
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                </div>
                {testimonials[currentIndex].hasVideo && (
                  <button 
                    onClick={() => handlePlayVideo(testimonials[currentIndex].videoUrl)}
                    className="absolute inset-0 flex items-center justify-center group"
                  >
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white ml-0.5 sm:ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </button>
                )}
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="text-amber-500 mb-3 sm:mb-4">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mx-auto md:mx-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6 transition-opacity duration-300">
                  {testimonials[currentIndex].feedback}
                </p>

                <div className="mb-3 sm:mb-4">
                  <h4 className="text-lg sm:text-xl font-bold text-gray-900">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-sm sm:text-base text-gray-500">
                    {testimonials[currentIndex].role}
                  </p>
                </div>

                <div className="flex gap-1 justify-center md:justify-start">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${i < testimonials[currentIndex].rating ? 'text-amber-400' : 'text-gray-200'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            {/* next slide */}
            <div className="hidden xl:block w-64 flex-shrink-0">
              <div 
                className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
                onClick={nextSlide}
              >
                <img 
                  src={testimonials[getIndex(1)].image} 
                  alt={testimonials[getIndex(1)].name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-indigo-600/70" />
              </div>
            </div>
          </div>

          {/* nav dots + arrows */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-6 sm:mt-10 px-4">
            <div className="flex gap-1.5 sm:gap-2 mr-2 sm:mr-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-6 sm:w-8 bg-amber-500' 
                      : 'w-1.5 sm:w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={prevSlide}
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-amber-500 hover:text-amber-500 transition-colors duration-300"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-amber-500 hover:text-amber-500 transition-colors duration-300"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* trust badges */}
        <div className="mt-12 sm:mt-20 pt-8 sm:pt-12 border-t border-gray-200">
          <p className="text-center text-xs sm:text-sm text-gray-400 uppercase tracking-wider font-medium mb-6 sm:mb-8">
            Recognized by Industry Leaders
          </p>
          <div className="sm:hidden space-y-3">
            <div className="flex justify-center gap-3">
              {['Clutch', 'GoodFirms', 'DesignRush'].map((badge, index) => (
                <div 
                  key={index} 
                  className="px-4 py-2.5 bg-white rounded-lg border border-gray-100 text-gray-500 font-semibold text-xs hover:text-amber-600 hover:border-amber-200 transition-colors duration-300"
                >
                  {badge}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-3">
              {['TopDevelopers', 'ITFirms'].map((badge, index) => (
                <div 
                  key={index} 
                  className="px-4 py-2.5 bg-white rounded-lg border border-gray-100 text-gray-500 font-semibold text-xs hover:text-amber-600 hover:border-amber-200 transition-colors duration-300"
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>
          <div className="hidden sm:flex justify-center items-center gap-6 md:gap-8">
            {['Clutch', 'GoodFirms', 'DesignRush', 'TopDevelopers', 'ITFirms'].map((badge, index) => (
              <div 
                key={index} 
                className="px-5 py-2.5 bg-white rounded-lg border border-gray-100 text-gray-400 font-semibold text-sm hover:text-amber-600 hover:border-amber-200 transition-colors duration-300 cursor-default"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div 
            className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
              aria-label="Close video"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Video player */}
            <div className="aspect-video w-full">
              {currentVideoUrl ? (
                // check if it's a local video file or YouTube embed
                currentVideoUrl.startsWith('/') || currentVideoUrl.startsWith('./') ? (
                  <video
                    src={currentVideoUrl}
                    className="w-full h-full"
                    controls
                    autoPlay
                    playsInline
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <iframe
                    src={toEmbedUrl(currentVideoUrl)}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Testimonial Video"
                  />
                )
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-100">
                  <p className="text-gray-500">Video URL not available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;
