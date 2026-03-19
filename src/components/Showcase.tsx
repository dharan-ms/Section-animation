"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    title: "NEBULA",
    category: "Web GL Experience",
    image: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "SYMMETRY",
    category: "Brand Identity",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "ECLIPSE",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "HORIZON",
    category: "Mobile Application",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2000&auto=format&fit=crop",
  },
];

export default function Showcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    // Pin the section and scroll the container horizontally
    const totalScrollWidth = containerRef.current!.scrollWidth - window.innerWidth;

    // Text fade-in animation when the section enters
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 50%",
          scrub: 1,
        },
      }
    );

    // Horizontal scroll pinning
    gsap.to(containerRef.current, {
      x: -totalScrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top", // Pin when the section hits the top
        end: () => `+=${totalScrollWidth}`, // Scroll distance equals container width
        pin: true,
        scrub: 1,
      },
    });

    // Parallax effect on the images inside the cards
    const cards = gsap.utils.toArray(".showcase-card");
    cards.forEach((card: any) => {
      const img = card.querySelector("img");
      if (img) {
        gsap.to(img, {
          xPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${totalScrollWidth}`,
            scrub: true,
          },
        });
      }
    });

  }, { scope: sectionRef });

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen bg-[#050505] text-white overflow-hidden flex flex-col"
    >
      <div className="pt-24 px-8 md:px-16 w-full flex-shrink-0 z-10 absolute top-0 left-0 pointer-events-none">
        <h2 
          ref={textRef}
          className="text-4xl md:text-6xl font-light tracking-widest uppercase text-white mix-blend-difference"
        >
          Featured Works
        </h2>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={containerRef}
        className="flex h-full items-center pl-8 md:pl-16 pr-[50vw] pt-20"
        style={{ width: "max-content" }} // Allow it to overflow horizontally
      >
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="showcase-card relative w-[75vw] md:w-[45vw] lg:w-[35vw] h-[55vh] md:h-[65vh] shrink-0 mr-8 md:mr-16 group overflow-hidden cursor-pointer"
          >
            <div className="w-full h-full overflow-hidden relative rounded-sm">
              <img
                src={project.image}
                alt={project.title}
                className="w-[120%] h-full object-cover transform -translate-x-[10%] brightness-75 group-hover:brightness-100 transition-all duration-700 ease-out group-hover:scale-105"
              />
            </div>
            
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex justify-between items-end opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 to-transparent">
              <div>
                <p className="text-zinc-400 text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-2">
                  {project.category}
                </p>
                <h3 className="text-2xl md:text-4xl font-light tracking-wider">
                  {project.title}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-all duration-500 ease-out">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
