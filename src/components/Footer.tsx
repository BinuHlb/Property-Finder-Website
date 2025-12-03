import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  darkMode?: boolean;
}

export function Footer({ darkMode = false }: FooterProps) {
  return (
    <footer className={`border-t transition-colors duration-500 ${
      darkMode 
        ? 'bg-slate-900 border-slate-700' 
        : 'bg-white border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <span className={`text-xl transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>praszo</span>
            </div>
            <p className={`text-sm mb-6 leading-relaxed transition-colors duration-300 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Find your perfect property with the most comprehensive real estate platform.
            </p>
            <div className="flex gap-3">
              <a href="#" className={`p-2.5 rounded-xl transition-colors ${
                darkMode 
                  ? 'bg-slate-800 text-gray-400 hover:bg-blue-600 hover:text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-900 hover:text-white'
              }`}>
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className={`p-2.5 rounded-xl transition-colors ${
                darkMode 
                  ? 'bg-slate-800 text-gray-400 hover:bg-blue-600 hover:text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-900 hover:text-white'
              }`}>
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className={`p-2.5 rounded-xl transition-colors ${
                darkMode 
                  ? 'bg-slate-800 text-gray-400 hover:bg-blue-600 hover:text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-900 hover:text-white'
              }`}>
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className={`p-2.5 rounded-xl transition-colors ${
                darkMode 
                  ? 'bg-slate-800 text-gray-400 hover:bg-blue-600 hover:text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-900 hover:text-white'
              }`}>
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`mb-4 transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Buy Property
                </a>
              </li>
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Rent Property
                </a>
              </li>
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Sell Property
                </a>
              </li>
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Find Agents
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className={`mb-4 transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>Resources</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Market Insights
                </a>
              </li>
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Calculator
                </a>
              </li>
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Valuation
                </a>
              </li>
              <li>
                <a href="#" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`mb-4 transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                <span className={`transition-colors duration-300 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>123 Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <a href="tel:+1234567890" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  +1 (234) 567-8900
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <a href="mailto:hello@praszo.com" className={`transition-colors ${
                  darkMode 
                    ? 'text-gray-400 hover:text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}>
                  hello@praszo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t transition-colors duration-300 ${
          darkMode ? 'border-slate-700' : 'border-gray-100'
        }`}>
          <div className={`flex flex-col sm:flex-row justify-between items-center gap-4 text-sm transition-colors duration-300 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <p>&copy; 2025 praszo. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className={`transition-colors ${
                darkMode ? 'hover:text-white' : 'hover:text-gray-900'
              }`}>
                Privacy Policy
              </a>
              <a href="#" className={`transition-colors ${
                darkMode ? 'hover:text-white' : 'hover:text-gray-900'
              }`}>
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
