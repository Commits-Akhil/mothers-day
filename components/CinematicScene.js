'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';

export default function CinematicScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Check if device is likely mobile to reduce animation complexity (e.g. no extreme blur)
    const isMobile = window.innerWidth < 768;
    let hasFiredConfetti = false;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#scroll-area",
          pin: ".sticky-content",
          start: "top top",
          end: "+=250%",
          scrub: 1, // Smooth scrubbing
          onUpdate: (self) => {
            if (self.progress > 0.95 && !hasFiredConfetti) {
              hasFiredConfetti = true;
              handleConfetti();
            } else if (self.progress < 0.9) {
              hasFiredConfetti = false; // Reset if they scroll back up
            }
          }
        }
      });

      // SCENE 1
      tl.to("#scene-1", { opacity: 1, duration: 1 })
        .to(".txt-1", { 
            scale: isMobile ? 5 : 8, 
            opacity: 0, 
            // Avoid heavy filter on mobile to prevent lag
            filter: isMobile ? "none" : "blur(15px)", 
            duration: 3, 
            ease: "power2.in" 
        })
        .set("#scene-1", { opacity: 0 });

      // SCENE 2 - Gallery
      tl.to("#scene-2", { opacity: 1, duration: 1 }, "-=1")
        .fromTo(".txt-2", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 2 });

      // Setup positions that fit well on mobile screens too
      const scatterOffset = isMobile ? 120 : 250;
      const positions = [
          { x: -scatterOffset * 0.8, y: -scatterOffset * 0.5, r: -10 },
          { x: scatterOffset * 0.8, y: -scatterOffset * 0.5, r: 15 },
          { x: 0, y: scatterOffset * 0.4, r: 5 }
      ];

      const images = [".img-1", ".img-2", ".img-3"];
      images.forEach((img, i) => {
          tl.to(img, {
              scale: 1,
              x: positions[i].x,
              y: positions[i].y,
              rotation: positions[i].r,
              duration: 2,
              ease: "back.out(1.2)"
          }, "-=1.5");
      });

      // Shrink away
      tl.to(".txt-2", { y: -200, opacity: 0, duration: 2 }, "+=1")
        .to(images, { scale: 0, opacity: 0, rotation: 180, duration: 2, stagger: 0.1 }, "-=1.5")
        .set("#scene-2", { opacity: 0 });

      // SCENE 3 - Final Message
      tl.to("#scene-3", { opacity: 1, duration: 1 })
        .fromTo(".huge-text", 
            { scale: 0.5, rotationX: 45, opacity: 0 }, 
            { scale: 1, rotationX: 0, opacity: 1, duration: 2, ease: "power3.out" }
        )
        .fromTo(".message-text", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, "-=1")
        .fromTo(".subtitle", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, "-=0.5")
        .fromTo(".family-photo", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 1.5, ease: "back.out(1.2)" }, "-=0.5");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleConfetti = () => {
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
        confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff00cc', '#3333ff', '#ffffff']
        });
        confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff00cc', '#3333ff', '#ffffff']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    };
    frame();

    gsap.to(".huge-text", {
        scale: 1.05,
        textShadow: "0 0 80px rgba(255, 0, 204, 0.8)",
        yoyo: true,
        repeat: 1,
        duration: 0.2
    });
  };

  return (
    <div ref={containerRef}>
      {/* Container to allow scrolling */}
      <div id="scroll-area" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <div className="sticky-content" style={{ height: '100dvh', width: '100vw', top: 0, overflow: 'hidden', position: 'relative' }}>
          
          {/* Scene 1 */}
          <div className="scene" id="scene-1" style={sceneStyle}>
            <h1 className="txt-1 gpu-accel" style={textStyle}>For the one...</h1>
          </div>

          {/* Scene 2 */}
          <div className="scene" id="scene-2" style={sceneStyle}>
            <h1 className="txt-2 gpu-accel" style={{ ...textStyle, position: 'absolute', top: '15%' }}>
              Who gave us the world.
            </h1>
            <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
              <img src="/mom1.jpeg" className="img-1 gpu-accel" style={{...imgStyle, width: 'clamp(180px, 28vw, 300px)', height: 'clamp(120px, 18vw, 200px)', marginLeft: 'calc(-1 * clamp(180px, 28vw, 300px) / 2)', marginTop: 'calc(-1 * clamp(120px, 18vw, 200px) / 2)'}} alt="Mom image 1" />
              <img src="/mom2.jpeg" className="img-2 gpu-accel" style={imgStyle} alt="Mom image 2" />
              <img src="/mom3.jpeg" className="img-3 gpu-accel" style={{...imgStyle, width: 'clamp(180px, 28vw, 300px)', height: 'clamp(120px, 18vw, 200px)', marginLeft: 'calc(-1 * clamp(180px, 28vw, 300px) / 2)', marginTop: 'calc(-1 * clamp(120px, 18vw, 200px) / 2)'}} alt="Mom image 3" />
            </div>
          </div>

          {/* Scene 3 */}
          <div className="scene" id="scene-3" style={sceneStyle}>
            <div style={{ 
              position: 'absolute', 
              top: '50%', left: '50%', 
              transform: 'translate(-50%, -50%)', 
              width: '60vw', height: '60vw', 
              background: 'radial-gradient(circle, rgba(255,0,204,0.15) 0%, transparent 70%)', 
              zIndex: -1 
            }}></div>
            <div style={{ textAlign: 'center', zIndex: 10, padding: '0 15px', width: '100%', boxSizing: 'border-box', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <h1 className="huge-text gpu-accel" style={{...hugeTextStyle, marginTop: '0'}}>HAPPY<br/>MOTHER'S DAY</h1>
              <p className="message-text gpu-accel" style={{ fontSize: 'clamp(0.8rem, 2.5vw, 1.1rem)', color: '#eaeaea', maxWidth: '600px', margin: '10px auto', lineHeight: '1.4' }}>
                Thank you for your endless love, your patience, and for always being our greatest supporter. The warmth you bring to our lives is our greatest treasure. We appreciate everything you do, today and every day!
              </p>
              <p className="subtitle gpu-accel" style={{ fontSize: 'clamp(0.9rem, 3vw, 1.2rem)', color: '#ffbbe6', fontStyle: 'italic', margin: '0 0 10px 0', fontWeight: 'bold' }}>
                With love from Appu & Shannu ❤️
              </p>
              <div style={{ flex: '1 1 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxHeight: '35vh', minHeight: '0' }}>
                <img 
                  className="family-photo gpu-accel" 
                  src="/family.jpeg" 
                  style={{ 
                    display: 'block',
                    maxWidth: '100%', 
                    maxHeight: '100%',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain', 
                    borderRadius: '15px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transform: 'scale(0)'
                  }} 
                  alt="Family Photo" 
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

const sceneStyle = {
  position: 'absolute',
  top: 0, left: 0,
  width: '100%', height: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  opacity: 0,
};

const textStyle = {
  fontSize: 'clamp(2.5rem, 8vw, 6rem)',
  fontWeight: 800,
  textAlign: 'center',
  background: 'linear-gradient(135deg, #fff, #888)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textShadow: '0 0 20px rgba(255,255,255,0.1)'
};

const hugeTextStyle = {
  fontSize: 'clamp(2.5rem, 10vw, 8rem)',
  fontWeight: 900,
  lineHeight: 1.1,
  background: 'linear-gradient(to right, #ff00cc, #3333ff)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const imgStyle = {
  position: 'absolute',
  top: '50%', left: '50%',
  width: 'clamp(140px, 20vw, 220px)',
  height: 'clamp(180px, 28vw, 300px)',
  objectFit: 'cover',
  borderRadius: '15px',
  marginLeft: 'calc(-1 * clamp(140px, 20vw, 220px) / 2)',
  marginTop: 'calc(-1 * clamp(180px, 28vw, 300px) / 2)',
  transform: 'scale(0)',
  boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
  border: '1px solid rgba(255,255,255,0.2)'
};

const btnStyle = {
  marginTop: '40px',
  padding: '15px 30px',
  fontSize: '1.1rem',
  fontWeight: 'bold',
  borderRadius: '30px',
  border: 'none',
  background: '#fff',
  color: '#000',
  cursor: 'pointer',
  pointerEvents: 'auto',
  boxShadow: '0 0 20px rgba(255,255,255,0.3)',
};
