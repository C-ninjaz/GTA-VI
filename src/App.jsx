import { useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

// Responsive values for different screen sizes
const getResponsiveValues = () => {
  const w = window.innerWidth;
  
  if (w <= 480) {
    return {
      charScale: 0.9,
      charBottom: "-5%",
    };
  } else if (w <= 768) {
    return {
      charScale: 1,
      charBottom: "-10%",
    };
  } else if (w <= 1024) {
    return {
      charScale: 1.2,
      charBottom: "-25%",
    };
  } else if (w <= 1440) {
    return {
      charScale: 1.3,
      charBottom: "-35%",
    };
  } else if (w <= 1920) {
    return {
      charScale: 1.4,
      charBottom: "-45%",
    };
  } else {
    return {
      charScale: 1.5,
      charBottom: "-50%",
    };
  }
};

function App() {
  const [showContent, setShowContent] = useState(false);

  // Intro mask animation
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg")?.remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  // Main content animations
  useGSAP(() => {
    if (!showContent) return;

    const vals = getResponsiveValues();

    // Main container reveal
    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: -1,
      ease: "Expo.easeInOut",
    });

    // Sky
    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: -0.8,
      ease: "Expo.easeInOut",
    });

    // Background
    gsap.to(".bg", {
      scale: 1.15,
      rotate: 0,
      duration: 2,
      delay: -0.8,
      ease: "Expo.easeInOut",
    });

    // Text - animate to center
    gsap.to(".text", {
      top: "50%",
      left: "50%",
      xPercent: -50,
      yPercent: -50,
      scale: 1,
      rotate: 0,
      opacity: 1,
      duration: 2,
      delay: -0.8,
      ease: "Expo.easeInOut",
    });

    // Character - animate with bottom control
    gsap.to(".character", {
      scale: vals.charScale,
      bottom: vals.charBottom,
      left: "50%",
      xPercent: -10,
      rotate: 0,
      opacity: 1,
      duration: 2,
      delay: -0.8,
      ease: "Expo.easeInOut",
    });

    // Parallax mouse movement
    const landing = document.querySelector(".landing");
    
    const handleMouseMove = (e) => {
      const rect = landing.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      
      gsap.to(".text", {
        x: x * 40,
        duration: 0.8,
        ease: "power2.out",
      });
      gsap.to(".sky", {
        x: x * 25,
        duration: 0.8,
        ease: "power2.out",
      });
      gsap.to(".bg", {
        x: x * 60,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    landing?.addEventListener("mousemove", handleMouseMove);

    // Handle window resize
    const handleResize = () => {
      const v = getResponsiveValues();
      gsap.to(".character", {
        scale: v.charScale,
        bottom: v.charBottom,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      landing?.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [showContent]);

  return (
    <>
      {/* Intro SVG Mask */}
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {/* Main Content */}
      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          {/* Hero Section */}
          <div className="landing">
            {/* Navbar */}
            <div className="navbar">
              <div className="logo">
                <div className="lines">
                  <div className="line"></div>
                  <div className="line"></div>
                  <div className="line"></div>
                </div>
                <h3>Rockstar</h3>
              </div>
            </div>

            {/* Layered Images */}
            <div className="imagesdiv">
              {/* Layer 1: Sky */}
              <img
                className="sky scale-[1.5] rotate-[-20deg]"
                src="./sky.png"
                alt="Sky"
              />
              
              {/* Layer 2: Background */}
              <img
                className="bg scale-[1.8] rotate-[-3deg]"
                src="./bg.png"
                alt="Background"
              />
              
              {/* Layer 3: Text - CENTERED */}
              <div 
                className="text opacity-0 scale-[1.4] rotate-[-10deg]"
                style={{ top: "60%", left: "50%" }}
              >
                <h1>grand</h1>
                <h1>theft</h1>
                <h1>auto</h1>
              </div>
              
              {/* Layer 4: Character - CENTERED with BOTTOM control */}
              <img
                className="character opacity-0 rotate-[-20deg]"
                style={{ 
                  bottom: "-150%",
                  left: "50%",
                  transform: "translateX(-50%) scale(2)"
                }}
                src="./girlbg.png"
                alt="Character"
              />
            </div>

            {/* Bottom Bar */}
            <div className="btmbar">
              <div className="scroll-indicator">
                <i className="ri-arrow-down-line"></i>
                <h3>Scroll Down</h3>
              </div>
              <img
                className="platform-logos"
                src="./ps5.png"
                alt="Platforms"
              />
            </div>
          </div>

          {/* Second Section */}
          <div className="second-section">
            <div className="cntnr">
              <div className="limg">
                <img src="./imag.png" alt="Feature" />
              </div>
              <div className="rg">
                <h1>Still Running,</h1>
                <h1>Not Hunting</h1>
                <p>
                  Grand Theft Auto VI is an upcoming open-world action-adventure game from Rockstar Games, set in the fictional, Florida-inspired state of Leonida and its Vice City. It follows the criminal duo of Jason Duval and Lucia Caminos, and is scheduled for release on 19 November 2026 for PlayStation 5 and Xbox Series X/S, following its formal reveal in December 2023.
                </p>
                <button>Download Now</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;