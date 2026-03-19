"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  
  // Elements to animate
  const headingRef = useRef<HTMLHeadingElement>(null);
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const statsRef = useRef<HTMLDivElement[]>([]);
  const visualRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Initial Load Animation
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Animate visual element fading and scaling in
    tl.fromTo(
      visualRef.current,
      { scale: 1.15, opacity: 0, filter: "blur(10px)" },
      { scale: 1, opacity: 1, filter: "blur(0px)", duration: 2.5, ease: "power3.out" },
      0
    );

    // Animate headline characters (staggered reveal with 3D rotation)
    tl.fromTo(
      charsRef.current,
      { y: 100, opacity: 0, rotateX: -60 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.04 },
      0.5 // Start slightly after background
    );

    // Animate stats fading and sliding up
    tl.fromTo(
      statsRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 },
      "-=0.8" // Overlap with letters
    );

    // 2. Scroll-driven Parallax Animation
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top", 
        scrub: 1, // Smooth scrubbing
      }
    });

    scrollTl
      .to(visualRef.current, {
        y: "35vh", // Move down slower than scroll (parallax)
        scale: 1.05,
        ease: "none"
      }, 0)
      .to(headingRef.current, {
        y: "-40vh", // Text moves up faster than container
        opacity: 0,
        ease: "none"
      }, 0)
      .to(statsRef.current, {
        y: "-15vh",
        opacity: 0,
        ease: "none"
      }, 0)
      .to(overlayRef.current, {
        opacity: 0.8, // Darken background as user scrolls down
        ease: "none"
      }, 0);

  }, { scope: container });

  const headingText = "WELCOME ITZ FIZZ".split("");

  return (
    <div 
      ref={container} 
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-black perspective-1000"
    >
      {/* Background Visual Element */}
      <div 
        ref={visualRef}
        className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
          alt="Abstract 3D Liquid"
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        />
        {/* Scroll overlay for darkening effect */}
        <div ref={overlayRef} className="absolute inset-0 bg-[#050505] opacity-0" />
      </div>
      
      {/* Content */}
      <div className="z-10 flex flex-col items-center mt-20 md:mt-0">
        {/* Headline */}
        <h1 
          ref={headingRef}
          className="text-4xl sm:text-6xl md:text-8xl lg:text-[7rem] font-black tracking-[0.2em] sm:tracking-[0.3em] text-white mb-16 text-center leading-tight drop-shadow-2xl mix-blend-plus-lighter"
          style={{ perspective: "1000px" }}
        >
          {headingText.map((char, index) => (
            <span
              key={index}
              ref={(el) => {
                if (el) charsRef.current[index] = el;
              }}
              className="inline-block origin-bottom"
            >
              {char === " " ? "\u00A0\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Statistics */}
        <div className="flex gap-8 md:gap-20 pt-10 border-t border-white/20 w-fit max-w-5xl justify-center flex-wrap px-8">
          {[
            { value: "480+", label: "Projects Delivered" },
            { value: "99%", label: "Client Satisfaction" },
            { value: "24/7", label: "Premium Support" },
          ].map((stat, index) => (
            <div 
              key={index} 
              ref={(el) => {
                if (el) statsRef.current[index] = el;
              }}
              className="flex flex-col items-center group"
            >
              <span className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tighter drop-shadow-lg transition-transform duration-500 group-hover:scale-110">
                {stat.value}
              </span>
              <span className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-[0.25em] font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Gradient fade at bottom to blend with next section */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#050505] to-transparent z-10 pointer-events-none" />
    </div>
  );
}
