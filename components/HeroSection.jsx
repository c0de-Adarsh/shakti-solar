import Image from 'next/image';
import React from 'react';

const HeroSection = () => {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 ">
        
        {/* Main Heading */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight">
            Still paying for electricity?
          </h1>
        </div>

        {/* Subheading */}
        <div className="text-center mb-10">
          <p className="text-xl sm:text-xl md:text-2xl lg:text-3xl text-white font-bold leading-relaxed">
            Switch to solar. Let the sun pay your bills.
          </p>
        </div>

        {/* CTA Button */}
        <div className="text-center mb-16">
          <button 
            className="text-white px-10 py-4 rounded-full text-base sm:text-lg font-semibold transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"  
            style={{
              background: "linear-gradient(97.83deg, #101f9d 6.22%, #11111c 87.68%)"
            }}
          >
            Join India's Solar Revolution
          </button>
        </div>

        {/* Trust Section - Hidden on mobile, shown on desktop */}
        <div className="hidden md:flex justify-center px-4 mt-16 lg:mt-24">
          <div className="
            relative bg-white rounded-2xl shadow-2xl 
            w-full max-w-[570px]  
            px-6 sm:px-10 py-3
            flex items-center gap-4
          ">

            {/* Google Logo Overlapping */}
            <div className="absolute -left-6 sm:-left-8 -top-5">
              <Image
                src="/google.webp"
                alt="Google Logo"
                width={100}
                height={100}
                className="rounded-full"
              />
            </div>

            {/* Text Section */}
            <div className="ml-10 sm:ml-10">
              <p className="text-gray-900 font-semibold text-base leading-tight mb-1">
                SolarSquare is India's trusted solar company
              </p>
              <p className="text-cyan-500 font-semibold text-sm sm:text-base leading-tight">
                Rated 4.8 on Google with 6000+ customer reviews
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Strip - Only visible on mobile */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 z-20 bg-white py-4 px-4">
        <div className="flex items-center justify-center gap-3">
          {/* Google Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/google.webp"
              alt="Google Logo"
              width={50}
              height={50}
              className="rounded-full"
            />
          </div>

          {/* Text Section */}
          <div className="flex-1">
            <p className="text-gray-900 font-semibold text-sm leading-tight mb-0.5">
              SolarSquare is India's trusted solar company
            </p>
            <p className="text-cyan-500 font-semibold text-xs leading-tight">
              Rated 4.8 on Google with 6000+ customer reviews
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default HeroSection;