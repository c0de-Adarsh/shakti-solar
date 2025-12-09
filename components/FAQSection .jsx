import React, { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import Image from 'next/image';

const FAQSection = () => {
  const [activeTab, setActiveTab] = useState('maintenance');
  const [openQuestion, setOpenQuestion] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  // Trusted brands data
const brands = [
    { name: 'Brand 1', logo: '/1.svg' },
    { name: 'Brand 2', logo: '/2.png' },
    { name: 'Brand 3', logo: '/3.svg' },
    { name: 'Brand 4', logo: '/4.svg' },
    { name: 'Brand 5', logo: '/5.svg' },
  ];
  // FAQ data
  const faqData = {
    general: [
      {
        question: 'What is the life of a rooftop solar system?',
        answer: 'A well-maintained rooftop solar system typically lasts 25-30 years. Solar panels usually come with a 25-year performance warranty, ensuring they produce at least 80% of their rated capacity after this period.'
      },
      {
        question: 'How much space do I need for solar panels?',
        answer: 'Typically, you need about 100 square feet of roof space per kilowatt of solar capacity. A standard 3kW system would require approximately 300 square feet of unshaded roof area.'
      },
      {
        question: 'Will solar panels work during cloudy days?',
        answer: 'Yes, solar panels will still generate electricity on cloudy days, though at reduced efficiency (typically 10-25% of their normal output). They work best in direct sunlight but can still produce power in diffused light conditions.'
      },
      {
        question: 'What are the environmental benefits of solar energy?',
        answer: 'Solar energy is clean and renewable, reducing carbon footprint significantly. A typical residential solar system can offset 3-4 tons of carbon emissions annually, equivalent to planting over 100 trees each year.'
      },
      {
        question: 'Can I expand my solar system in the future?',
        answer: 'Yes, solar systems can be expanded if you have additional roof space and your electrical setup supports it. However, it is more cost-effective to install a slightly larger system initially to account for future energy needs.'
      },
      {
        question: 'Do solar panels require a battery backup?',
        answer: 'Battery backup is optional. Grid-connected systems work without batteries, but adding a battery allows you to store excess energy for use during power outages or at night, providing energy independence.'
      }
    ],
    maintenance: [
      {
        question: 'Do Solar Rooftop projects have a high maintenance cost?',
        answer: 'No, solar rooftop systems have minimal maintenance costs. Regular cleaning 2-3 times a year and periodic inspections are usually sufficient. Most maintenance involves cleaning dust and debris from panels to maintain optimal efficiency.'
      },
      {
        question: 'Can Solar projects damage my roof?',
        answer: 'When installed properly by professionals, solar panels do not damage your roof. In fact, they can protect the covered portion of your roof from weather elements. We use specialized mounting systems that are designed to preserve roof integrity.'
      },
      {
        question: 'How often should solar panels be cleaned?',
        answer: 'We recommend cleaning solar panels 2-4 times per year, depending on your location. Areas with more dust, pollution, or bird activity may require more frequent cleaning. Our team provides regular maintenance services to ensure optimal performance.'
      }
    ],
    economics: [
      {
        question: 'How much does a solar Plant cost?',
        answer: 'The cost of a solar plant depends on its size, configuration and degree of supporting structures required. We provide you multiple options to choose from, designed specifically to meet your requirements.'
      },
      {
        question: 'What is the break-even period for Solar rooftop projects?',
        answer: 'The typical payback period for solar rooftop systems in India is 3-5 years, depending on your electricity consumption, local tariff rates, and available subsidies. After this period, you enjoy virtually free electricity for the remaining 20+ years of system life.'
      },
      {
        question: 'Are there any subsidies provided by the government for solar projects?',
        answer: 'Yes, the Indian government offers subsidies up to 40% for residential solar systems under 3kW and 20% for systems between 3-10kW. Additional state-level incentives may also be available depending on your location.'
      },
      {
        question: 'How do I avail subsidy provided by the Madhya Pradesh government?',
        answer: 'We assist you throughout the subsidy application process. After installation, we help you submit the required documents to the state nodal agency. The subsidy is typically credited directly to your account after verification and inspection.'
      },
      {
        question: 'What is the difference between CapEx and OpEx models?',
        answer: 'In CapEx model, you own the system by making upfront investment. In OpEx model, we install and maintain the system at no upfront cost, and you simply pay for the electricity generated at rates lower than grid tariff.'
      },
      {
        question: 'Are financing options available for Solar Rooftop projects?',
        answer: 'Yes, we have tie-ups with leading banks and NBFCs offering solar loans at competitive interest rates with flexible repayment options. Many customers find that their monthly loan EMI is less than their current electricity bill savings.'
      }
    ]
  };

  // Auto-scroll for brands
  useEffect(() => {
    const interval = setInterval(() => {
      setScrollPosition((prev) => {
        const maxScroll = brands.length * 180;
        return prev >= maxScroll / 2 ? 0 : prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const toggleQuestion = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  return (
    <div className="w-full bg-white">
      {/* Trusted By Section */}
      <div className="w-full bg-gray-100 py-16 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Trusted By
          </h2>
          
     {/* Scrolling brands container */}
          <div className="relative overflow-hidden">
            <div 
              className="flex gap-36 items-center"
              style={{
                transform: `translateX(-${scrollPosition}px)`,
              }}
            >
              {/* First set of brands */}
              {brands.map((brand, index) => (
                <div 
                  key={`first-${index}`}
                  className="flex-shrink-0 w-40 h-16 flex items-center justify-center"
                >
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={160}
                    height={64}
                    className="object-contain"
                  />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {brands.map((brand, index) => (
                <div 
                  key={`second-${index}`}
                  className="flex-shrink-0 w-40 h-16 flex items-center justify-center"
                >
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={160}
                    height={64}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 mb-12">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-10 lg:gap-12">
            {/* Left side - Tabs and Questions */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="flex flex-col sm:flex-row border-b-2 border-gray-200 mb-8">
                <button
                  onClick={() => {
                    setActiveTab('general');
                    setOpenQuestion(null);
                  }}
                  className={`px-14 py-2.5 font-semibold text-base transition-all ${
                    activeTab === 'general'
                      ? 'bg-[#0905A1] text-white'
                      : 'bg-transparent text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  General
                </button>
                <button
                  onClick={() => {
                    setActiveTab('maintenance');
                    setOpenQuestion(null);
                  }}
                  className={`px-16 py-2.5 font-semibold text-base transition-all ${
                    activeTab === 'maintenance'
                      ? 'bg-[#0905A1] text-white'
                      : 'bg-transparent text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Solar Maintenance
                </button>
                <button
                  onClick={() => {
                    setActiveTab('economics');
                    setOpenQuestion(null);
                  }}
                  className={`px-16 py-2.5 font-semibold text-base transition-all ${
                    activeTab === 'economics'
                      ? 'bg-[#0905A1] text-white'
                      : 'bg-transparent text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Solar Economics
                </button>
              </div>

              {/* Questions */}
              <div className="space-y-4">
                {faqData[activeTab].map((faq, index) => (
                  <div key={index} className="border-b border-gray-200">
                    <button
                      onClick={() => toggleQuestion(index)}
                      className={`w-full flex items-start justify-between py-5 text-left transition-colors px-4 ${
                        openQuestion === index ? 'bg-[#F1F1F1]' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <div className="flex-shrink-0 mt-1">
                          {openQuestion === index ? (
                            <Minus className="w-5 h-5 text-black" />
                          ) : (
                            <Plus className="w-5 h-5 text-gray-600" />
                          )}
                        </div>
                        <span className={`font-semibold text-base ${
                          openQuestion === index ? 'text-black' : 'text-gray-900'
                        }`}>
                          {faq.question}
                        </span>
                      </div>
                    </button>
                    
                    {/* Answer */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openQuestion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-4 pb-5 pl-12 bg-[#F1F1F1]">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Image */}
 <div className="hidden lg:flex items-start justify-center">
  <div className="relative w-full">
    <div className="relative w-full h-auto">
      <Image
        src="/new1.webp"
        alt="Solar Expert"
        className="w-full h-auto object-cover"
        width={1200}
        height={1200}
      />
    </div>
  </div>
</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;