import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';

const NewsIntroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // News articles data
  const newsArticles = [
    {
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop',
      date: 'NOV 3, 2022',
      source: 'MONEYCONTROL',
      title: 'SolarSquare raises Rs 100 crore in Series A led by Elevation Capital, Lowercarbon',
      link: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&h=400&fit=crop',
      date: 'JUN 14, 2022',
      source: 'FORBES',
      title: 'SolarSquare\'s co-founders on the $50 billion opportunity to bring solar power to Indian homes',
      link: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&h=400&fit=crop',
      date: 'NOV 3, 2022',
      source: 'YOURSTORY',
      title: 'SOLARSQUARE RAISES RS 100 CR SERIES A FUNDING LED BY ELEVATION CAPITAL, LOWERCARBON',
      link: '#'
    },
    {
      image: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=600&h=400&fit=crop',
      date: 'AUG 15, 2022',
      source: 'ECONOMIC TIMES',
      title: 'SolarSquare expands operations to 10 new cities across India',
      link: '#'
    }
  ];

  // Duplicate articles for infinite loop effect
  const displayArticles = [...newsArticles, ...newsArticles, ...newsArticles];

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev - 1);
  };

  // Handle infinite loop reset
  useEffect(() => {
    if (currentSlide >= newsArticles.length) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(0);
      }, 700);
    } else if (currentSlide < 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(newsArticles.length - 1);
      }, 700);
    } else {
      setTimeout(() => {
        setIsTransitioning(false);
      }, 700);
    }
  }, [currentSlide]);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [isTransitioning]);

  return (
    <div className="w-full bg-gray-50">
      {/* In the News Section */}
      <div className="w-full py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12">
            In the News
          </h2>

          {/* News Carousel */}
          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className={`flex gap-6 ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
                style={{ 
                  transform: `translateX(calc(-${(currentSlide) * 33.333}%))`,
                }}
              >
                {displayArticles.map((article, index) => (
                  <div 
                    key={index}
                    className="flex-shrink-0 w-[calc(33.333%-16px)]"
                  >
                    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col">
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="text-sm text-gray-600 mb-3">
                          {article.date} - {article.source}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex-grow">
                          {article.title}
                        </h3>
                        <a 
                          href={article.link}
                          className="text-blue-600 font-semibold hover:text-blue-800 transition-colors inline-block"
                        >
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {newsArticles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsTransitioning(true);
                    setCurrentSlide(index);
                  }}
                  className={`h-3 rounded-full transition-all ${
                    currentSlide % newsArticles.length === index ? 'bg-[#1e2875] w-8' : 'bg-gray-300 w-3'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Introduction to SolarSquare Section */}
      <div className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="border-t-2 border-gray-200">
            <button
              onClick={() => setIsIntroOpen(!isIntroOpen)}
              className="w-full flex items-center justify-between py-6 text-left hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e2875]">
                Introduction to SolarSquare
              </h2>
              <div className="flex-shrink-0 ml-4">
                {isIntroOpen ? (
                  <ChevronUp className="w-8 h-8 text-[#1e2875]" />
                ) : (
                  <ChevronDown className="w-8 h-8 text-[#1e2875]" />
                )}
              </div>
            </button>

            {/* Expandable Content */}
            <div
              className={`overflow-hidden transition-all duration-500 ${
                isIntroOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="pb-12 space-y-8">
                {/* Quote Box */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
                  <p className="text-lg text-gray-700 italic mb-4">
                    "Whether it is salt farmers in India embracing solar power or wind companies creating tens of thousands of jobs in America, people are providing a vision for the clean energy future."
                  </p>
                  <div className="text-center">
                    <div className="text-gray-400 mb-2">-</div>
                    <p className="font-semibold text-gray-900">Frances Beinecke</p>
                  </div>
                </div>

                {/* Main Content */}
                <div className="space-y-6 text-gray-700 leading-relaxed">
                  <p>
                    Sharing the passion for solar power that started in the 7th century BC, SolarSquare is now India's third-largest EPC installer with a 90 MW rooftop solar experience.
                  </p>

                  <p>
                    A bunch of like-minded solar enthusiasts from IIT Bombay started SolarSquare with the vision of making India the flagbearer of clean, sustainable energy.
                  </p>

                  <p>
                    SolarSquare is India's No. 1 Rooftop Home Solar Brand. We design and install solar panel systems for homes, housing societies and businesses. Contact us to explore our 0 EMI plans, cyclone-proof installation and expert maintenance.
                  </p>

                  {/* About Us Section */}
                  <div className="pt-6">
                    <h3 className="text-2xl font-bold text-[#1e2875] mb-4">About Us</h3>
                    <p className="mb-4">
                      We are the best-in-class service providers, taking solar to homes all across the country. We offer affordable EMI solutions for homeowners looking to go solar.
                    </p>
                    <p className="mb-4">
                      Trusted by 25,000+ homeowners, 200+ housing societies, and many Fortune 500 companies, we strive to help our customers save over 90% on their monthly electricity bills.
                    </p>
                    <p>
                      In our journey of 8 years, we have earned the rare honour of being India's only UL-certified solar company. We offer unhindered guidance starting from rooftop inspection to solar system installation and post-installation care.
                    </p>
                  </div>

                  {/* Why Choose SolarSquare */}
                  <div className="pt-6">
                    <h3 className="text-2xl font-bold text-[#1e2875] mb-4">Why choose SolarSquare?</h3>
                    <p className="mb-4">
                      Let's just say – we do not desert our customers after we install a rooftop solar system. Your concern is our concern!
                    </p>
                    <p className="mb-4">
                      Whether it's the maintenance of the solar system or effective guidance in ensuring that you get the best returns on your investment, we'll walk with you every step of the way.
                    </p>
                    <p className="mb-4 font-semibold">By choosing SolarSquare, you get -</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>The guidance of experienced solar consultants - completely free of cost.</li>
                      <li>Rooftop inspection before solar system installation.</li>
                      <li>Advice on the best types of solar systems that will help generate maximum power.</li>
                      <li>Guarantee of having a solar system strong enough to handle wind speeds as high as 170 kmph.</li>
                      <li>Annual maintenance contract for 5 years.</li>
                      <li>Easy financing options with multiple EMI schemes.</li>
                    </ul>
                    <p className="mt-4">
                      We help our customers do their bit for the environment. Installing even a 1 kW solar system with us means you're avoiding the release of 1 metric ton of carbon dioxide every year for the next 25 years. That's equivalent to planting 15 trees.
                    </p>
                  </div>

                  {/* Services Section */}
                  <div className="pt-6">
                    <h3 className="text-2xl font-bold text-[#1e2875] mb-6">Services SolarSquare offers</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-bold text-cyan-500 mb-3">#1. Rooftop Inspection & 3D Design</h4>
                        <p className="mb-4">
                          Being in the game since 2015, we understand how important a site inspection is. Our solar consultants visit the installation site to determine
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <ul className="list-disc list-inside space-y-2">
                            <li>The type of roof: an RCC or a metal sheet roof.</li>
                            <li>The size of the rooftop.</li>
                          </ul>
                          <ul className="list-disc list-inside space-y-2">
                            <li>The structural strength and condition of the roof.</li>
                            <li>Ideal tilt angle and direction for the solar panels.</li>
                          </ul>
                        </div>
                        <p className="mt-4">
                          Every single parameter is taken into account to locate the ideal spot on your rooftop: the ideal spot is someplace that receives unhindered sunlight between 9 AM to 4 PM.
                        </p>
                        <p className="mt-2">
                          We do understand that homeowners are concerned about how their property would look after the installation of a solar system on the rooftop. With the assistance from SolarSquare, you'll have a solar system you'll be proud of for the next 25 years.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-cyan-500 mb-3">#3. Easy financing options for all</h4>
                        <p className="mb-4">
                          We understand that the upfront installation cost can be hefty for many people.
                        </p>
                        <p className="mb-4">
                          So, we've curated financial options to make solar affordable for all.
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                          <li>A 10-minute, hassle-free loan approval.</li>
                          <li>Interest-free 6-month EMI.</li>
                          <li>5-year EMI, paid in 60 easy installments</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-cyan-500 mb-3">#4. Annual maintenance contract</h4>
                        <p className="mb-4">
                          We offer a free 5-year annual maintenance contract to all our customers.
                        </p>
                        <p className="mb-2">We take care of the</p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                          <li>Quarterly cleaning of the solar panels.</li>
                          <li>Preventive and corrective maintenance of the solar system.</li>
                          <li>The power generation efficiency of the solar system.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Awards Section */}
                  <div className="pt-6">
                    <h3 className="text-2xl font-bold text-[#1e2875] mb-4">Awards and Certifications</h3>
                    <p className="mb-4">
                      With the groundbreaking figure of hitting Rs. 30 lakhs worth of solar installations daily, SolarSquare has become one of the most trusted commercial solar installers in India.
                    </p>
                    <p className="mb-4">
                      We've also touched the milestone of being the third-biggest company in residential solar in India by installing a solar panel for home for more than 25,000 residences in India.
                    </p>
                    <p className="mb-4">We have added many other feathers to our cap -</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>
                        We are <strong>India's third-largest EPC contractor</strong> as per JMK research and analytics report, 2021.
                      </li>
                      <li>
                        Since we keep quality and safety before everything else, we've earned the honor of being <strong>India's only UL-certified solar company.</strong>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsIntroSection;