import React from 'react';
import { Phone, Mail, Facebook, Youtube, Instagram, Linkedin } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-br from-blue-900 via-[#111435] to-[#111435] text-white">
{/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[380px_auto] gap-8 lg:gap-16 xl:gap-20">
          {/* Left Column - Logo and Contact */}
          <div className="space-y-5">
            {/* Logo */}
            <div className="w-28 h-28">
              <Image src="/footer.svg" alt="SolarSquare Logo" width={112} height={112} /> 
            </div>
            
            <p className="text-sm leading-relaxed text-gray-200">
              Rooftop solar made simple. We don't just<br />
              sell solar — we give you peace of mind.
            </p>
            
            <div className="space-y-2.5">
              <a href="tel:9830003000" className="flex items-center gap-2.5 hover:text-cyan-400 transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">98 3000 3000</span>
              </a>
              <a href="mailto:welisten@solarsquare.in" className="flex items-center gap-2.5 hover:text-cyan-400 transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">welisten@solarsquare.in</span>
              </a>
            </div>
            
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors group">
                <Facebook className="w-5 h-5 text-[#1e2875] group-hover:text-white" fill="currentColor"/>
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors group">
                <Youtube className="w-5 h-5 text-[#1e2875] group-hover:text-white" fill="currentColor"/>
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors group">
                <Instagram className="w-5 h-5 text-[#1e2875] group-hover:text-white"/>
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors group">
                <Linkedin className="w-5 h-5 text-[#1e2875] group-hover:text-white" fill="currentColor"/>
              </a>
            </div>
          </div>

          {/* Right Column - Solutions, Links & Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[160px_280px_1fr] gap-8 lg:gap-10 xl:gap-12">
            {/* Our Solutions */}
            <div>
              <h3 className="text-lg font-bold mb-4 lg:mb-5">Our Solutions</h3>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">Homes</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">Commercial</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">Housing Society</a></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4 lg:mb-5">Quick Links</h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2.5">
                <ul className="space-y-2.5 text-sm">
                  <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">About Us</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">SolarPro Partner</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">Sitemap</a></li>
                </ul>
                <ul className="space-y-2.5 text-sm">
                  <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">Careers</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">On-Grid Solar</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors text-gray-200">Off-Grid Solar</a></li>
                </ul>
              </div>
            </div>

            {/* Address */}
            <div className="max-w-sm">
              <h3 className="text-lg font-bold mb-4 lg:mb-5">Address</h3>
              <p className="text-sm leading-relaxed text-gray-200">
                1101-B, 11th Floor, Suvidha Square, Junction of S.V.Road, &, Caeser Road, Besides, Amboli, Andheri, Mumbai, Maharashtra 400058
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* We are present here Section */}
      <div className="bg-[#151f3d] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl font-bold mb-8">We are present here</h3>
          
          <div className="space-y-4 text-base leading-relaxed">
            {/* Line 1 */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-bold">• Delhi NCR</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Delhi</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Gurugram</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in NCR</a>
              <span className="font-bold ml-4">• Gujarat</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Ahmedabad</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Anand</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Gandhinagar</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Surat</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Vadodara</a>
            </div>

            {/* Line 2 */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-bold">• Karnataka</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Bengaluru</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Mysuru</a>
              <span className="font-bold ml-4">• Madhya Pradesh</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Bhopal</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Gwalior</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Indore</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Jabalpur</a>
              <span className="font-bold ml-4">• Maharashtra</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Amravati</a>
            </div>

            {/* Line 3 */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Chhatrapati Sambhajinagar</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Jalgaon</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Mumbai</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Nagpur</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Nashik</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Pune</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Thane</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Kolhapur</a>
              <span className="font-bold ml-4">• Rajasthan</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Ajmer</a>
            </div>

            {/* Line 4 */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Jaipur</a>
              <span className="font-bold ml-4">• Telangana</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Hyderabad</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Rangareddy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Sangareddy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Trimulgherry</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Warangal</a>
              <span className="font-bold ml-4">• Uttar Pradesh</span>
            </div>

            {/* Line 5 */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Gautam Buddha Nagar</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Kanpur Nagar</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Lucknow</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Varanasi</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Ghaziabad</a>
              <span className="font-bold ml-4">• Tamil Nadu</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Solar in Chennai</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#0d1433] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-lg">
              <span>Proudly made in India</span>
              <span className="text-2xl">❤️</span>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-2 text-sm">
              <a href="#" className="hover:text-cyan-400 transition-colors">Whistleblower Policy</a>
              <span className="text-gray-400">/</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <span className="text-gray-400">/</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <span className="text-gray-400">/</span>
              <a href="#" className="hover:text-cyan-400 transition-colors">TnC GoodZero</a>
              <span className="text-gray-400">/</span>
              <span className="text-gray-400">Copyright ©2025</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;