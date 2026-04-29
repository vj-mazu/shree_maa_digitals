import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Safety fallback to ensure the site always loads
    const timeout = setTimeout(() => {
      if (show) {
        console.warn('Preloader timeout - force completing');
        handleComplete();
      }
    }, 6000);

    const handleComplete = () => {
      if (!containerRef.current) {
        setShow(false);
        onComplete();
        return;
      }

      gsap.to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power3.inOut',
        onComplete: () => {
          setShow(false);
          onComplete();
        },
      });
    };

    // Animation timeline
    const ctx = gsap.context(() => {
      const letters = brandRef.current?.querySelectorAll('.preloader-letter');
      
      const tl = gsap.timeline({
        onComplete: handleComplete
      });

      // 1. Ganpati Image Animation
      if (imageRef.current) {
        tl.fromTo(imageRef.current, 
          { scale: 0.8, opacity: 0, y: 10 },
          { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' }
        );
        tl.to(imageRef.current, { y: -10, duration: 0.8, ease: 'power1.inOut', repeat: 1, yoyo: true }, '-=0.4');
      }

      // 2. Brand Letters Animation
      if (letters && letters.length > 0) {
        tl.from(letters, {
          y: 60,
          opacity: 0,
          rotateX: -90,
          duration: 0.8,
          stagger: 0.04,
          ease: 'back.out(1.7)',
        }, '-=0.6');
      }

      // 3. Line and Subtitle
      if (lineRef.current) {
        tl.from(lineRef.current, { scaleX: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4');
      }
      
      if (subtitleRef.current) {
        tl.from(subtitleRef.current, { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3');
      }

      tl.to({}, { duration: 1.5 }); // Final pause to admire the animation
    }, containerRef);

    return () => {
      clearTimeout(timeout);
      ctx.revert();
    };
  }, [onComplete, show]);

  if (!show) return null;

  const brandName = 'SHREE MAA';

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f0f0f0]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,50,90,0.06)_0%,transparent_70%)]" />
      
      <div className="relative flex flex-col items-center gap-6">
        {/* Ganpati Image */}
        <div className="mb-4">
          <img 
            ref={imageRef}
            src="/images/ganpati.jpg" 
            alt="Ganpati" 
            className="w-24 h-24 md:w-32 md:h-32 object-contain rounded-full shadow-2xl border-4 border-white/50"
          />
        </div>

        <h1 ref={brandRef} className="text-5xl sm:text-6xl md:text-7xl font-normal tracking-wider text-[#1E325A]" style={{ perspective: '1000px' }}>
          {brandName.split('').map((char, i) => (
            <span key={i} className="preloader-letter inline-block" style={{ transformStyle: 'preserve-3d' }}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
        
        <div ref={lineRef} className="w-24 h-[1.5px] bg-[#1E325A]/20 origin-center" />
        
        <div ref={subtitleRef} className="flex flex-col items-center gap-1">
          <span className="text-lg sm:text-xl md:text-2xl tracking-[0.4em] text-[#1E325A]/60 font-normal uppercase">Digi Press</span>
          <span className="text-[10px] tracking-[0.2em] text-[#5E6470]/50 font-normal uppercase mt-2">Fill Your Memories With Colours</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
