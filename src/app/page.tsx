
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const femaleImage = PlaceHolderImages.find(img => img.id === "female-athlete");
  const maleImage = PlaceHolderImages.find(img => img.id === "male-athlete");

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-12 px-6 font-['Montserrat']">
      {/* Logo */}
      <header className="mb-12">
        <h1 className="text-[42px] font-[900] tracking-tighter text-black">Flivy.</h1>
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-[800px] flex flex-col items-center text-center">
        <h2 className="text-[38px] sm:text-[46px] font-[900] mb-6 leading-[1.05] tracking-tight text-black">
          PLANO DE TREINO<br />DE CALISTENIA
        </h2>
        
        <h3 className="text-[#007bff] font-[900] text-xl mb-3 tracking-wide uppercase">
          Selecione seu gênero
        </h3>
        
        <p className="text-gray-400 text-[11px] font-[800] mb-12 uppercase tracking-[0.25em]">
          Quiz de 3 min
        </p>

        {/* Gender Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
          {/* Female Option */}
          <Link href="/fitness-quiz/age?gender=female" className="group">
            <div className="bg-[#007bff] rounded-[3rem] overflow-hidden shadow-[0_20px_40px_rgba(0,123,255,0.1)] transition-all duration-300 hover:scale-[1.02]">
              <div className="aspect-[4/5] relative bg-gray-100">
                {femaleImage?.imageUrl && (
                  <Image
                    src={femaleImage.imageUrl}
                    alt="Feminino"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                    unoptimized
                  />
                )}
              </div>
              <div className="p-6 px-8 flex items-center justify-between text-white font-[900]">
                <span className="text-2xl">Feminino</span>
                <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-6 h-6" strokeWidth={3} />
                </div>
              </div>
            </div>
          </Link>

          {/* Male Option */}
          <Link href="/fitness-quiz/age?gender=male" className="group">
            <div className="bg-[#007bff] rounded-[3rem] overflow-hidden shadow-[0_20px_40px_rgba(0,123,255,0.1)] transition-all duration-300 hover:scale-[1.02]">
              <div className="aspect-[4/5] relative bg-gray-100">
                {maleImage?.imageUrl && (
                  <Image
                    src={maleImage.imageUrl}
                    alt="Masculino"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                    unoptimized
                  />
                )}
              </div>
              <div className="p-6 px-8 flex items-center justify-between text-white font-[900]">
                <span className="text-2xl">Masculino</span>
                <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-6 h-6" strokeWidth={3} />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center max-w-sm">
        <p className="text-gray-400 text-[11px] font-bold leading-relaxed px-4">
          Ao continuar, você concorda com nossa{" "}
          <Link href="#" className="underline text-gray-500">Política de Privacidade</Link>{" "}
          e{" "}
          <Link href="#" className="underline text-gray-500">Termos de Serviço</Link>
        </p>
      </footer>
    </div>
  );
}
