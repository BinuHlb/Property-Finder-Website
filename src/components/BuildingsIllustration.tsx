import React from "react";

// This component displays the hero section buildings illustration
// Replace the SVG content with your custom illustration by editing this file
// You can also import from /assets folder: import illustration from '../assets/buildings.svg'

export function BuildingsIllustration() {
  return (
    <svg
      className="w-full h-auto"
      viewBox="0 0 1200 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sky/Background */}
      <rect width="1200" height="300" fill="#F8FAF5" />
      
      {/* Ground Line */}
      <line x1="0" y1="250" x2="1200" y2="250" stroke="#2D5F3F" strokeWidth="1.5" />
      
      {/* Building 1 - Left */}
      <g>
        <rect x="50" y="180" width="80" height="70" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <line x1="90" y1="180" x2="90" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        {/* Windows */}
        <rect x="60" y="190" width="20" height="15" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="100" y="190" width="20" height="15" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="60" y="215" width="20" height="15" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="100" y="215" width="20" height="15" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 2 - Tall Center-Left */}
      <g>
        <rect x="150" y="120" width="90" height="130" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <line x1="180" y1="120" x2="180" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        <line x1="210" y1="120" x2="210" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        {/* Windows Grid */}
        <rect x="160" y="135" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="187" y="135" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="217" y="135" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        
        <rect x="160" y="170" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="187" y="170" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="217" y="170" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        
        <rect x="160" y="205" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="187" y="205" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="217" y="205" width="15" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 3 - Modern House */}
      <g>
        <polygon points="280,160 330,140 380,160" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <rect x="280" y="160" width="100" height="90" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <rect x="300" y="210" width="25" height="40" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="345" y="180" width="25" height="25" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 4 - Commercial */}
      <g>
        <rect x="410" y="150" width="100" height="100" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <line x1="460" y1="150" x2="460" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        {/* Windows */}
        <rect x="420" y="165" width="30" height="25" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="470" y="165" width="30" height="25" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="420" y="200" width="30" height="25" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="470" y="200" width="30" height="25" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 5 - Small Shop */}
      <g>
        <rect x="530" y="200" width="70" height="50" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <rect x="545" y="215" width="20" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="570" y="220" width="20" height="30" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 6 - Apartment Complex */}
      <g>
        <rect x="620" y="130" width="110" height="120" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <line x1="657" y1="130" x2="657" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        <line x1="693" y1="130" x2="693" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        {/* Windows Pattern */}
        <rect x="630" y="145" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="665" y="145" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="700" y="145" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        
        <rect x="630" y="175" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="665" y="175" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="700" y="175" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        
        <rect x="630" y="205" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="665" y="205" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="700" y="205" width="20" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 7 - Townhouse */}
      <g>
        <polygon points="760,170 810,150 860,170" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <rect x="760" y="170" width="100" height="80" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <rect x="775" y="185" width="30" height="30" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="820" y="185" width="30" height="30" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="797" y="220" width="25" height="30" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 8 - Office */}
      <g>
        <rect x="880" y="160" width="85" height="90" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <line x1="922" y1="160" x2="922" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="890" y="175" width="25" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="930" y="175" width="25" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="890" y="210" width="25" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="930" y="210" width="25" height="20" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 9 - Modern High Rise */}
      <g>
        <rect x="985" y="100" width="95" height="150" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <line x1="1017" y1="100" x2="1017" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        <line x1="1048" y1="100" x2="1048" y2="250" stroke="#2D5F3F" strokeWidth="1" />
        {/* Windows */}
        <rect x="995" y="115" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1025" y="115" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1055" y="115" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        
        <rect x="995" y="150" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1025" y="150" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1055" y="150" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        
        <rect x="995" y="185" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1025" y="185" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1055" y="185" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        
        <rect x="995" y="220" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1025" y="220" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1055" y="220" width="17" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Building 10 - Small Residence */}
      <g>
        <polygon points="1100,190 1130,175 1160,190" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <rect x="1100" y="190" width="60" height="60" fill="none" stroke="#2D5F3F" strokeWidth="1.5" />
        <rect x="1110" y="205" width="18" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1135" y="205" width="18" height="18" fill="none" stroke="#2D5F3F" strokeWidth="1" />
        <rect x="1122" y="228" width="16" height="22" fill="none" stroke="#2D5F3F" strokeWidth="1" />
      </g>
      
      {/* Decorative Elements - Trees */}
      <circle cx="400" cy="245" r="8" fill="none" stroke="#4A7C59" strokeWidth="1.5" />
      <line x1="400" y1="245" x2="400" y2="250" stroke="#2D5F3F" strokeWidth="1.5" />
      
      <circle cx="750" cy="245" r="8" fill="none" stroke="#4A7C59" strokeWidth="1.5" />
      <line x1="750" y1="245" x2="750" y2="250" stroke="#2D5F3F" strokeWidth="1.5" />
    </svg>
  );
}
