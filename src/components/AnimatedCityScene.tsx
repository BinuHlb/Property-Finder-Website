import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Realistic cityscape with property-focused mood images
// Uses photographic backgrounds with animated overlay elements for property discovery

interface AnimatedCitySceneProps {
  nightMode?: boolean;
}

export function AnimatedCityScene({ nightMode = false }: AnimatedCitySceneProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Property location pins - for smooth motion
  const pin1Ref = useRef<SVGGElement>(null);
  const pin2Ref = useRef<SVGGElement>(null);
  const pin3Ref = useRef<SVGGElement>(null);
  const pin4Ref = useRef<SVGGElement>(null);
  
  // Pin glow rings for continuous motion
  const pinGlow1Ref = useRef<SVGCircleElement>(null);
  const pinGlow2Ref = useRef<SVGCircleElement>(null);
  const pinGlow3Ref = useRef<SVGCircleElement>(null);
  const pinGlow4Ref = useRef<SVGCircleElement>(null);
  
  // Floating location markers - continuous motion
  const locationMarker1Ref = useRef<SVGGElement>(null);
  const locationMarker2Ref = useRef<SVGGElement>(null);
  const locationMarker3Ref = useRef<SVGGElement>(null);
  
  // Moving property discovery beam/scan
  const scanBeamRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    // Smooth continuous pin animations - realistic gentle motion (no blinking)
    const pins = [pin1Ref.current, pin2Ref.current, pin3Ref.current, pin4Ref.current];
    const pinGlows = [pinGlow1Ref.current, pinGlow2Ref.current, pinGlow3Ref.current, pinGlow4Ref.current];
    
    pins.forEach((pin, index) => {
      if (pin) {
        // Smooth continuous vertical float - like a gentle breeze
        gsap.to(pin, {
          y: -6,
          duration: 3.5 + index * 0.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: index * 0.7,
        });
        
        // Subtle horizontal sway for natural movement
        gsap.to(pin, {
          x: 2,
          duration: 4.5 + index * 0.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: index * 1.2,
        });
      }
    });
    
    // Continuous smooth glow expansion - no blinking
    pinGlows.forEach((glow, index) => {
      if (glow) {
        gsap.set(glow, { attr: { r: 12 }, opacity: 0.3 });
        gsap.to(glow, {
          attr: { r: 22 },
          opacity: 0,
          duration: 3.5,
          ease: "power1.out",
          repeat: -1,
          delay: index * 0.9,
        });
      }
    });

    // Smooth continuous location marker floating - realistic motion paths
    
    // Location Marker 1 - Smooth continuous arc motion
    if (locationMarker1Ref.current) {
      gsap.set(locationMarker1Ref.current, { 
        x: 150, 
        y: 180, 
        opacity: 0.85,
        transformOrigin: "center bottom"
      });
      const marker1Tl = gsap.timeline({ repeat: -1, delay: 0 });
      marker1Tl
        .to(locationMarker1Ref.current, { x: 300, y: 150, duration: 5, ease: "sine.inOut" })
        .to(locationMarker1Ref.current, { x: 450, y: 170, duration: 5, ease: "sine.inOut" })
        .to(locationMarker1Ref.current, { x: 300, y: 150, duration: 5, ease: "sine.inOut" })
        .to(locationMarker1Ref.current, { x: 150, y: 180, duration: 5, ease: "sine.inOut" });
      
      // Gentle floating motion
      gsap.to(locationMarker1Ref.current, {
        y: "+=8",
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }
    
    // Location Marker 2 - Smooth continuous arc motion
    if (locationMarker2Ref.current) {
      gsap.set(locationMarker2Ref.current, { 
        x: 600, 
        y: 200, 
        opacity: 0.85,
        transformOrigin: "center bottom"
      });
      const marker2Tl = gsap.timeline({ repeat: -1, delay: 2 });
      marker2Tl
        .to(locationMarker2Ref.current, { x: 750, y: 170, duration: 5, ease: "sine.inOut" })
        .to(locationMarker2Ref.current, { x: 900, y: 190, duration: 5, ease: "sine.inOut" })
        .to(locationMarker2Ref.current, { x: 750, y: 170, duration: 5, ease: "sine.inOut" })
        .to(locationMarker2Ref.current, { x: 600, y: 200, duration: 5, ease: "sine.inOut" });
      
      // Gentle floating motion
      gsap.to(locationMarker2Ref.current, {
        y: "+=8",
        duration: 3.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }
    
    // Location Marker 3 - Smooth continuous arc motion
    if (locationMarker3Ref.current) {
      gsap.set(locationMarker3Ref.current, { 
        x: 950, 
        y: 190, 
        opacity: 0.85,
        transformOrigin: "center bottom"
      });
      const marker3Tl = gsap.timeline({ repeat: -1, delay: 4 });
      marker3Tl
        .to(locationMarker3Ref.current, { x: 1050, y: 160, duration: 5, ease: "sine.inOut" })
        .to(locationMarker3Ref.current, { x: 1150, y: 180, duration: 5, ease: "sine.inOut" })
        .to(locationMarker3Ref.current, { x: 1050, y: 160, duration: 5, ease: "sine.inOut" })
        .to(locationMarker3Ref.current, { x: 950, y: 190, duration: 5, ease: "sine.inOut" });
      
      // Gentle floating motion
      gsap.to(locationMarker3Ref.current, {
        y: "+=8",
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }

    // Smooth scanning beam - property discovery effect
    if (scanBeamRef.current) {
      gsap.set(scanBeamRef.current, { x: -150 });
      gsap.to(scanBeamRef.current, {
        x: 1200,
        duration: 15,
        ease: "none",
        repeat: -1,
        repeatDelay: 3,
      });
    }
  }, []);


  // Property management themed images - seamless blend with hero background
  const imageUrl = nightMode
    ? "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1920&h=600&fit=crop"
    : "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=600&fit=crop"; // Modern property/real estate buildings

  return (
    <div 
      className="relative w-full overflow-hidden"
      style={{ 
        height: 'calc((100vh - 4rem) / 2)',
        minHeight: '350px',
        width: '100%',
        backgroundColor: nightMode ? '#1E293B' : '#F5F7FA',
      }}
    >
      {/* Realistic Property Management Cityscape Background Image */}
      {!imageError && (
        <>
          <img
            key={nightMode ? 'night' : 'day'}
            src={imageUrl}
            alt="Property cityscape background"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              objectPosition: 'center bottom',
              filter: nightMode 
                ? 'brightness(0.8) contrast(1.2) saturate(0.9)' 
                : 'brightness(1.1) contrast(1.15) saturate(0.9)',
            }}
            onLoad={() => {
              console.log('✓ Property cityscape image loaded successfully');
              setImageLoaded(true);
            }}
            onError={(e) => {
              console.error('✗ Failed to load cityscape image:', e);
              setImageError(true);
            }}
          />
        </>
      )}
      {/* Seamless gradient overlay - creates perfect blend with hero section background */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: nightMode
            // Seamless blend with dark hero background - fades from transparent to match hero colors
            ? 'linear-gradient(to bottom, transparent 0%, rgba(15, 23, 42, 0.3) 20%, rgba(15, 23, 42, 0.7) 50%, rgba(30, 41, 59, 0.9) 80%, #1E293B 100%)'
            // Seamless blend with light hero background - fades from transparent to match hero colors
            : 'linear-gradient(to bottom, transparent 0%, rgba(232, 237, 242, 0.3) 20%, rgba(232, 237, 242, 0.7) 50%, rgba(245, 247, 250, 0.9) 80%, #F5F7FA 100%)',
          zIndex: 1,
        }}
      />

      {/* Animated Overlay Elements - Pins and Markers */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        viewBox="0 0 1200 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax meet"
        style={{ minHeight: '280px' }}
      >
        {/* Scanning beam gradient */}
        <defs>
          <linearGradient id="scanBeamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: nightMode ? "#3B82F6" : "#3B82F6", stopOpacity: 0 }} />
            <stop offset="50%" style={{ stopColor: nightMode ? "#3B82F6" : "#60A5FA", stopOpacity: 0.12 }} />
            <stop offset="100%" style={{ stopColor: nightMode ? "#3B82F6" : "#3B82F6", stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        
        {/* Smooth Scanning Beam - Subtle Property Discovery Effect */}
        <rect
          ref={scanBeamRef}
          y="0"
          width="200"
          height="280"
          fill="url(#scanBeamGradient)"
          opacity="0.4"
          style={{
            mixBlendMode: nightMode ? "screen" : "multiply",
          }}
        />
        
        {/* ========== PROPERTY-FOCUSED ANIMATIONS ========== */}
      
      {/* Location Pins - Property Markers with Smooth Motion */}
      <g ref={pin1Ref}>
        <circle ref={pinGlow1Ref} cx="200" cy="240" r="12" fill="#EF4444" opacity="0.3" />
        <circle cx="200" cy="240" r="8" fill="#EF4444" opacity="0.95" />
        <path d="M 200 248 L 196 260 L 204 260 Z" fill="#EF4444" opacity="0.95" />
      </g>
      
      <g ref={pin2Ref}>
        <circle ref={pinGlow2Ref} cx="450" cy="230" r="12" fill="#3B82F6" opacity="0.3" />
        <circle cx="450" cy="230" r="8" fill="#3B82F6" opacity="0.95" />
        <path d="M 450 238 L 446 250 L 454 250 Z" fill="#3B82F6" opacity="0.95" />
      </g>
      
      <g ref={pin3Ref}>
        <circle ref={pinGlow3Ref} cx="750" cy="250" r="12" fill="#10B981" opacity="0.3" />
        <circle cx="750" cy="250" r="8" fill="#10B981" opacity="0.95" />
        <path d="M 750 258 L 746 270 L 754 270 Z" fill="#10B981" opacity="0.95" />
      </g>
      
      <g ref={pin4Ref}>
        <circle ref={pinGlow4Ref} cx="1000" cy="235" r="12" fill="#F59E0B" opacity="0.3" />
        <circle cx="1000" cy="235" r="8" fill="#F59E0B" opacity="0.95" />
        <path d="M 1000 243 L 996 255 L 1004 255 Z" fill="#F59E0B" opacity="0.95" />
      </g>

      {/* Floating Location Markers - Smooth Continuous Motion */}
      <g ref={locationMarker1Ref}>
        {/* Map Pin Icon - Blue */}
        <circle cx="0" cy="0" r="8" fill="#3B82F6" opacity="0.9" />
        <circle cx="0" cy="0" r="12" fill="#3B82F6" opacity="0.2" />
        <path d="M 0 8 L -3 20 L 3 20 Z" fill="#3B82F6" opacity="0.9" />
        <circle cx="0" cy="0" r="3" fill="white" opacity="0.9" />
      </g>
      
      <g ref={locationMarker2Ref}>
        {/* Map Pin Icon - Orange */}
        <circle cx="0" cy="0" r="8" fill="#F59E0B" opacity="0.9" />
        <circle cx="0" cy="0" r="12" fill="#F59E0B" opacity="0.2" />
        <path d="M 0 8 L -3 20 L 3 20 Z" fill="#F59E0B" opacity="0.9" />
        <circle cx="0" cy="0" r="3" fill="white" opacity="0.9" />
      </g>
      
      <g ref={locationMarker3Ref}>
        {/* Map Pin Icon - Green */}
        <circle cx="0" cy="0" r="8" fill="#10B981" opacity="0.9" />
        <circle cx="0" cy="0" r="12" fill="#10B981" opacity="0.2" />
        <path d="M 0 8 L -3 20 L 3 20 Z" fill="#10B981" opacity="0.9" />
        <circle cx="0" cy="0" r="3" fill="white" opacity="0.9" />
      </g>

      </svg>
    </div>
  );
}
