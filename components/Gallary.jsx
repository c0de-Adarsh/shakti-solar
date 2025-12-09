import React, { useState } from 'react';

const SolarSolutionsSection = () => {
  const [activeCard, setActiveCard] = useState(1); // Default: first card (Homes) active

  const solutions = [
    {
      id: 1,
      title: 'Homes',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
      alt: 'Residential solar panels on rooftop'
    },
    {
      id: 2,
      title: 'Housing Society',
      image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1200&q=80',
      alt: 'Solar panels on apartment building'
    },
    {
      id: 3,
      title: 'Commercial',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200&q=80',
      alt: 'Commercial building with solar installation'
    }
  ];

  // Calculate width based on active state
  const getCardWidth = (cardId) => {
    if (activeCard === cardId) {
      return 'flex-[2]'; // Active card gets 50% width
    }
    return 'flex-[1]'; // Other cards share 50% (25% each)
  };

  const handleCardHover = (cardId) => {
    setActiveCard(cardId); // Set this card as active and it stays expanded
  };

  return (
    <section className="w-full bg-gradient-to-br from-blue-900 via-[#111435] to-[#111435] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-12 md:mb-16">
          Our solar solutions
        </h2>

        {/* Cards Container - Flexbox for dynamic width */}
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 h-auto lg:h-[520px]">
          {solutions.map((solution) => (
            <div
              key={solution.id}
              className={`
                relative cursor-pointer overflow-hidden rounded-2xl
                transition-all duration-700 ease-in-out
                ${getCardWidth(solution.id)}
                lg:min-w-0
                h-[400px] lg:h-full
              `}
              onMouseEnter={() => handleCardHover(solution.id)}
            >
              {/* Image */}
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={solution.image}
                  alt={solution.alt}
                  className={`
                    w-full h-full object-cover
                    transition-transform duration-700 ease-out
                    ${activeCard === solution.id ? 'scale-110' : 'scale-100'}
                  `}
                />
                
                {/* Gradient Overlay */}
                <div 
                  className={`
                    absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent
                    transition-opacity duration-500
                  `}
                />
              </div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 
                  className={`
                    text-2xl md:text-3xl lg:text-4xl font-bold text-white
                    transition-all duration-500
                    ${activeCard === solution.id ? 'scale-105' : 'scale-100'}
                  `}
                >
                  {solution.title}
                </h3>
              </div>

              {/* Hover Glow Effect */}
              <div 
                className={`
                  absolute inset-0 rounded-2xl border-2 border-white/30
                  transition-opacity duration-500
                  ${activeCard === solution.id ? 'opacity-100' : 'opacity-0'}
                `}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolarSolutionsSection;