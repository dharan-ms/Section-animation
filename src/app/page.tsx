import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
      <Hero />
      <Showcase />
      
      {/* Footer / Outro to allow scrolling past showcase */}
      <footer className="h-[50vh] flex flex-col items-center justify-center bg-[#050505] text-zinc-500 border-t border-white/5">
        <p className="tracking-[0.3em] font-light text-sm md:text-base uppercase">
          End of Experience
        </p>
      </footer>
    </main>
  );
}
