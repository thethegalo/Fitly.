
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const femaleImage = PlaceHolderImages.find(img => img.id === "female-athlete");
  const maleImage = PlaceHolderImages.find(img => img.id === "male-athlete");

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-8 px-4 font-['Montserrat'] overflow-x-hidden">
      <header className="mb-6 text-center">
        <h1 className="text-[40px] font-[900] tracking-tighter text-black leading-none">fitly.</h1>
      </header>

      <main className="w-full max-w-[800px] flex flex-col items-center text-center">
        <h2 className="text-[30px] sm:text-[46px] font-[900] mb-6 leading-[1.1] tracking-tight text-black px-2 uppercase text-center">
          PLANO DE TREINO<br className="hidden sm:block" /> DE CALISTENIA
        </h2>
        
        <div className="flex flex-col items-center mb-8">
          <h3 className="text-[#007bff] font-[900] text-lg sm:text-xl mb-1 tracking-wide uppercase">
            Selecione seu gênero
          </h3>
          <p className="text-gray-400 text-[10px] sm:text-[11px] font-[800] uppercase tracking-[0.25em]">
            Quiz de 3 min
          </p>
        </div>

        {/* Lado a lado garantido no mobile com grid-cols-2 e gap reduzido */}
        <div className="grid grid-cols-2 gap-3 sm:gap-8 w-full max-w-2xl px-2">
          <Link href="/fitness-quiz/age?gender=female" className="group active:scale-[0.98] transition-transform">
            <div className="bg-[#007bff] rounded-[1.2rem] sm:rounded-[2.5rem] overflow-hidden shadow-xl shadow-blue-100/50 h-full flex flex-col">
              <div className="aspect-[3/4] sm:aspect-[4/5] relative bg-gray-50">
                {femaleImage?.imageUrl && (
                  <Image
                    src={femaleImage.imageUrl}
                    alt="Feminino"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                    unoptimized
                  />
                )}
              </div>
              <div className="py-3 sm:py-5 px-3 sm:px-8 flex items-center justify-between text-white font-[900]">
                <span className="text-[10px] sm:text-2xl uppercase tracking-tighter">Feminino</span>
                <div className="w-5 h-5 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center transition-all group-hover:translate-x-1">
                  <ArrowRight className="w-3 h-3 sm:w-6 sm:h-6" strokeWidth={3} />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/fitness-quiz/age?gender=male" className="group active:scale-[0.98] transition-transform">
            <div className="bg-[#007bff] rounded-[1.2rem] sm:rounded-[2.5rem] overflow-hidden shadow-xl shadow-blue-100/50 h-full flex flex-col">
              <div className="aspect-[3/4] sm:aspect-[4/5] relative bg-gray-50">
                {maleImage?.imageUrl && (
                  <Image
                    src={maleImage.imageUrl}
                    alt="Masculino"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                    unoptimized
                  />
                )}
              </div>
              <div className="py-3 sm:py-5 px-3 sm:px-8 flex items-center justify-between text-white font-[900]">
                <span className="text-[10px] sm:text-2xl uppercase tracking-tighter">Masculino</span>
                <div className="w-5 h-5 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center transition-all group-hover:translate-x-1">
                  <ArrowRight className="w-3 h-3 sm:w-6 sm:h-6" strokeWidth={3} />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </main>

      <footer className="mt-auto py-8 text-center max-w-sm w-full">
        <p className="text-gray-400 text-[10px] font-bold leading-relaxed px-6 uppercase tracking-wider">
          © fitly. 2025
        </p>
      </footer>
    </div>
  );
}
