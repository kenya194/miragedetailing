import React from 'react';
import beforeImage from '../assets/before.png';
import afterImage from '../assets/after.png';
import mazdaD from '../assets/mazdaD.jpeg';
import mazdaC from '../assets/mazdaC.jpeg';
import rav4b4 from '../assets/rav4b4.jpeg';
import rav4aft from '../assets/rav4aft.jpeg';
import VWb4 from '../assets/VWb4.jpeg';
import VWaft from '../assets/VWaft.jpeg';
import rav4EngB4 from '../assets/rav4EngB4.jpeg';
import rav4EngAft from '../assets/rav4EngAft.jpeg';
import detailingProcess from '../assets/detailingProcess.mp4';
import detailing2 from '../assets/Detailing 2.mp4';

function Gallery() {
  const imageWorks = [
    { src: mazdaD, title: 'Mazda Exterior - Before', category: 'Exterior' },
    { src: mazdaC, title: 'Mazda Exterior - After', category: 'Exterior' },
    { src: beforeImage, title: 'Exterior Detail - Before', category: 'Exterior' },
    { src: afterImage, title: 'Exterior Detail - After', category: 'Exterior' },
    { src: rav4b4, title: 'RAV4 Interior - Before', category: 'Interior' },
    { src: rav4aft, title: 'RAV4 Interior - After', category: 'Interior' },
    { src: VWb4, title: 'VW Interior - Before', category: 'Interior' },
    { src: VWaft, title: 'VW Interior - After', category: 'Interior' },
    { src: rav4EngB4, title: 'RAV4 Engine Bay - Before', category: 'Engine' },
    { src: rav4EngAft, title: 'RAV4 Engine Bay - After', category: 'Engine' }
  ];

  const videoWorks = [
    {
      src: detailingProcess,
      title: 'Detailing Process Showcase',
      type: 'video/mp4'
    },
    {
      src: detailing2,
      title: 'Client 2',
      type: 'video/mp4'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/40 via-ocean-blue/5 to-sunrise-gold/10">
      <section className="bg-gradient-to-r from-ocean-blue to-sunrise-gold text-white py-16 sm:py-20">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">Our Gallery</h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            Explore our detailing work through before-and-after images and videos.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-sunrise-gold/12 via-ocean-blue/8 to-fresh-green/12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="container-custom relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            Detail Works - Images
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {imageWorks.map((item) => (
              <article
                key={item.title}
                className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-gray-200/50"
              >
                <img src={item.src} alt={item.title} className="w-full h-64 object-cover" />
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ocean-blue mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-ocean-blue/8 via-fresh-green/8 to-sunrise-gold/8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/15 to-transparent"></div>
        <div className="container-custom relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            Detail Works - Videos
          </h2>

          {videoWorks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {videoWorks.map((item) => (
                <article
                  key={item.title}
                  className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-gray-200/50"
                >
                  <div className="aspect-video w-full bg-black">
                    <video
                      controls
                      preload="metadata"
                      className="w-full h-full object-contain"
                    >
                      <source src={item.src} type={item.type || 'video/mp4'} />
                      Your browser does not support this video format.
                    </video>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-8 text-center">
              <p className="text-gray-700 text-lg">
                No videos added yet. Add detail-work videos to show them here.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
