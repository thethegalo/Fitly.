"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const femaleImage = PlaceHolderImages.find(img => img.id === "female-athlete");
  const maleImage = PlaceHolderImages.find(img => img.id === "male-athlete");

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-12 px-6 font-['Montserrat'] overflow-x-hidden">
      {/* Logo */}
      <header className="mb-10 text-center">
        <h1 className="text-[44px] font-[900] tracking-tighter text-black leading-none">fitly.</h1>
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-[800px] flex flex-col items-center text-center">
        <h2 className="text-[34px] sm:text-[46px] font-[900] mb-6 leading-[1.1] tracking-tight text-black px-4 uppercase text-center">
          PLANO DE TREINO<br className="hidden sm:block" /> DE CALISTENIA
        </h2>
        
        <div className="flex flex-col items-center mb-10">
          <h3 className="text-[#007bff] font-[900] text-lg sm:text-xl mb-1 tracking-wide uppercase">
            Selecione seu gênero
          </h3>
          <p className="text-gray-400 text-[10px] sm:text-[11px] font-[800] uppercase tracking-[0.25em]">
            Quiz de 3 min
          </p>
        </div>

        {/* Gender Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 w-full">
          {/* Female Option */}
          <Link href="/fitness-quiz/age?gender=female" className="group active:scale-[0.98] transition-transform">
            <div className="bg-[#007bff] rounded-[2.5rem] overflow-hidden shadow-xl shadow-blue-100/50">
              <div className="aspect-[4/5] relative bg-gray-50">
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
              <div className="py-5 px-8 flex items-center justify-between text-white font-[900]">
                <span className="text-xl sm:text-2xl">Feminino</span>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center transition-all group-hover:translate-x-1 group-hover:bg-white/30">
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={3} />
                </div>
              </div>
            </div>
          </Link>

          {/* Male Option */}
          <Link href="/fitness-quiz/age?gender=male" className="group active:scale-[0.98] transition-transform">
            <div className="bg-[#007bff] rounded-[2.5rem] overflow-hidden shadow-xl shadow-blue-100/50">
              <div className="aspect-[4/5] relative bg-gray-50">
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
              <div className="py-5 px-8 flex items-center justify-between text-white font-[900]">
                <span className="text-xl sm:text-2xl">Masculino</span>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center transition-all group-hover:translate-x-1 group-hover:bg-white/30">
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={3} />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 text-center max-w-sm w-full">
        <p className="text-gray-400 text-[10px] font-bold leading-relaxed px-6 uppercase tracking-wider">
          Ao continuar, você concorda com nossa{" "}
          <Link href="#" className="underline text-gray-500 hover:text-black transition-colors">Política de Privacidade</Link>{" "}
          e{" "}
          <Link href="#" className="underline text-gray-500 hover:text-black transition-colors">Termos de Serviço</Link>
        </p>
      </footer>
    </div>
  );
}
