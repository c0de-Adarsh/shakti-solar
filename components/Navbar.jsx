import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const offerings = [
    { name: 'Home', description: 'Residential solar solutions' },
    { name: 'Commercial', description: 'Business solar systems' },
    { name: 'Housing Societies', description: 'Community solar projects' }
  ];

  const solarSolutions = [
    { name: 'Off-Grid Solar', description: 'Independent power systems' },
    { name: 'On-Grid Solar', description: 'Grid-connected solutions' }
  ];

  const cities = [
    'Lucknow', 'Kanpur', 'Agra', 'Etawah', 'Barabanki', 'Gorakhpur', 'Varanasi', 'Prayagraj'
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <Image src="/logo.svg" alt="SolarCo Logo" width={140} height={140} />
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {/* Our Offerings Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('offerings')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer text-gray-800 hover:text-blue-700 transition-colors">
                <span className="font-bold text-[15px]">Our Offerings</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'offerings' ? 'rotate-180' : ''}`} />
              </div>
              
              {/* Offerings Dropdown */}
              <div className={`absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${activeDropdown === 'offerings' ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}>
                <div className="p-2">
                  {offerings.map((item, index) => (
                    <div 
                      key={index}
                      className="p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 cursor-pointer transition-all duration-200 group/item"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover/item:bg-blue-600 transition-colors duration-200">
                          <span className="text-blue-600 group-hover/item:text-white text-lg transition-colors duration-200">◆</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800 group-hover/item:text-blue-700 transition-colors">{item.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Solar Solutions Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('solar')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer text-gray-800 hover:text-blue-700 transition-colors">
                <span className="font-bold text-[15px]">Solar Solutions</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'solar' ? 'rotate-180' : ''}`} />
              </div>
              
              {/* Solar Solutions Dropdown */}
              <div className={`absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${activeDropdown === 'solar' ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}>
                <div className="p-2">
                  {solarSolutions.map((item, index) => (
                    <div 
                      key={index}
                      className="p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 cursor-pointer transition-all duration-200 group/item"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center group-hover/item:bg-amber-500 transition-colors duration-200">
                          <span className="text-amber-600 group-hover/item:text-white text-lg transition-colors duration-200">⚡</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800 group-hover/item:text-blue-700 transition-colors">{item.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Our Presence Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('presence')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer text-gray-800 hover:text-blue-700 transition-colors">
                <span className="font-bold text-[15px]">Our Presence</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'presence' ? 'rotate-180' : ''}`} />
              </div>
              
              {/* Presence Dropdown */}
              <div className={`absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${activeDropdown === 'presence' ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-2">
                    {cities.map((city, index) => (
                      <div 
                        key={index}
                        className="p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 cursor-pointer transition-all duration-200 group/item text-center"
                      >
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-blue-600 group-hover/item:scale-110 transition-transform duration-200">📍</span>
                          <span className="font-medium text-gray-800 group-hover/item:text-blue-700 transition-colors">{city}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                    <span className="text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer transition-colors">
                      See 11+ more cities →
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <span className="font-bold text-[15px] cursor-pointer text-gray-800 hover:text-blue-700 transition-colors">Blog</span>
            
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('more')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer text-gray-800 hover:text-blue-700 transition-colors">
                <span className="font-bold text-[15px]">More</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'more' ? 'rotate-180' : ''}`} />
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              className="text-white px-6 py-1.5 rounded-full font-medium text-[15px] transition-all flex items-center gap-2 shadow-sm hover:shadow-lg hover:scale-105"
              style={{
                background: "linear-gradient(97.83deg, #101f9d 6.22%, #11111c 87.68%)"
              }}
            >
              Sign up for free electricity
              <span className="text-lg">→</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-3 border-t">
            <div className="flex items-center justify-between cursor-pointer hover:text-blue-700 py-2">
              <span className="font-bold text-gray-800">Our Offerings</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between cursor-pointer hover:text-blue-700 py-2">
              <span className="font-bold text-gray-800">Solar Solutions</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between cursor-pointer hover:text-blue-700 py-2">
              <span className="font-bold text-gray-800">Our Presence</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <span className="font-bold text-gray-800 cursor-pointer hover:text-blue-700 block py-2">Blog</span>
            <div className="flex items-center justify-between cursor-pointer hover:text-blue-700 py-2">
              <span className="font-bold text-gray-800">More</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <button className="w-full bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-full font-medium transition-colors mt-4">
              Sign up for free electricity →
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;