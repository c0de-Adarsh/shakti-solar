import React, { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [thirdIndex, setThirdIndex] = useState(2);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      text: '"I am happy to acknowledge that SolarSquare has met the strictest Quality & Safety norms dictated by the Global Standards of Johnson & Johnson."',
      name: 'Anish Sengupta, EHS & S, Johnson & Johnson'
    },
    {
      text: '"I am a working person, but the SolarSquare team did everything perfectly even though I wasn\'t present on the site. I was worried about the generation. But I am so excited now. My bills have gone down from Rs 4300 to Rs 500-700 a month. The team also comes home and regularly cleans my panels. They also helped me get a subsidy. I just had to fill a form and they did everything else."',
      name: 'Braj Bhushan, Uttar Pradesh, Home solar system'
    },
    {
      text: '"Being an engineer myself, I am extremely satisfied with the team of SolarSquare. They have done an amazing job in the construction of my solar. The team is very efficient and knowledgeable. They installed my system in just two days. I am amazed by the sound knowledge of the team. I highly recommend SolarSquare to everyone."',
      name: 'Gandharv Chauhan, Rajasthan, Home solar system'
    },
    {
      text: '"The installation process was seamless and professional. The team arrived on time and completed everything within the promised timeframe. My energy bills have reduced significantly and I couldn\'t be happier with my decision to go solar with SolarSquare."',
      name: 'Priya Sharma, Maharashtra, Home solar system'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setNextIndex((prev) => (prev + 1) % testimonials.length);
      setThirdIndex((prev) => (prev + 1) % testimonials.length);
      setIsAnimating(false);
    }, 600);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setNextIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setThirdIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsAnimating(false);
    }, 600);
  };

  return (
    <div className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Section */}
          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              90% of customers<br />recommend us!
            </h2>
            
            <p className="text-lg text-gray-700">
              Don't just believe us - read the reviews for yourself.
            </p>
            
            {/* Video Container */}
            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-xl">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Customer Testimonial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* Right Section - Testimonial Cards with Arrows */}
          <div className="relative flex flex-col items-center">
            {/* Up Arrow */}
            <button
              onClick={handlePrev}
              className="mb-6 p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
              aria-label="Previous testimonial"
              disabled={isAnimating}
            >
              <ChevronUp className="w-8 h-8 text-gray-700" />
            </button>
            
            {/* Cards Container - Fixed Height with Overflow Hidden */}
            <div className="relative w-full overflow-hidden" style={{ height: '420px', maxWidth: '540px' }}>
              
              {/* Card 1 - Blue Card (Current/Top Position) */}
              <div 
                key={`blue-${currentIndex}`}
                className="absolute inset-0 transition-all duration-600 ease-in-out"
                style={{
                  transform: isAnimating ? 'translateY(-120%) scale(0.85)' : 'translateY(0) scale(1)',
                  opacity: isAnimating ? 0 : 1,
                  zIndex: 3
                }}
              >
               <div
  className="w-full rounded-md shadow-2xl p-6 text-white"
  style={{
    height: '180px',
    background: 'linear-gradient(97.83deg, #101f9d 6.22%, #11111c 87.68%)'
  }}
>
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed line-clamp-4">
                      {testimonials[currentIndex].text}
                    </p>
                    
                    <div className="pt-2 mt-2 border-t border-white border-opacity-20">
                      <p className="font-semibold text-xs">
                        {testimonials[currentIndex].name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 - Gray Card (Middle Position) - Changes to Blue during animation */}
              <div 
                key={`gray1-${nextIndex}`}
                className="absolute inset-0 transition-all duration-600 ease-in-out"
                style={{
                  transform: isAnimating ? 'translateY(0) scale(1)' : 'translateY(230px) scale(0.95)',
                  opacity: 1,
                  zIndex: 2
                }}
              >
                <div 
                  className="w-full rounded-2xl shadow-lg p-6 transition-colors duration-400"
                  style={{ 
                    height: '180px',
                    backgroundColor: isAnimating ? '#1e2875' : '#f3f4f6',
                    color: isAnimating ? '#ffffff' : '#4b5563'
                  }}
                >
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed line-clamp-4">
                      {testimonials[nextIndex].text}
                    </p>
                    
                    <div 
                      className="pt-2 mt-2 border-t transition-colors duration-400"
                      style={{
                        borderColor: isAnimating ? 'rgba(255, 255, 255, 0.2)' : 'rgba(156, 163, 175, 0.3)'
                      }}
                    >
                      <p 
                        className="font-semibold text-xs transition-colors duration-400"
                        style={{
                          color: isAnimating ? '#ffffff' : '#374151'
                        }}
                      >
                        {testimonials[nextIndex].name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3 - Gray Card (Bottom Position - Coming from below) */}
              <div 
                key={`gray2-${thirdIndex}`}
                className="absolute inset-0 transition-all duration-600 ease-in-out"
                style={{
                  transform: isAnimating ? 'translateY(230px) scale(0.95)' : 'translateY(450px) scale(0.9)',
                  opacity: isAnimating ? 1 : 0,
                  zIndex: 1
                }}
              >
                <div className="w-full rounded-2xl shadow-lg p-6 bg-gray-100 text-gray-600" style={{ height: '180px' }}>
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed line-clamp-4">
                      {testimonials[thirdIndex].text}
                    </p>
                    
                    <div className="pt-2 mt-2 border-t border-gray-400 border-opacity-30">
                      <p className="font-semibold text-xs text-gray-700">
                        {testimonials[thirdIndex].name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Down Arrow */}
            <button
              onClick={handleNext}
              className="mt-6 p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
              aria-label="Next testimonial"
              disabled={isAnimating}
            >
              <ChevronDown className="w-8 h-8 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;