
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const femaleImage = PlaceHolderImages.find(img => img.id === "female-athlete");
  const maleImage = PlaceHolderImages.find(img => img.id === "male-athlete");

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center py-8 px-4 font-['Montserrat']">
      {/* Logo */}
      <header className="mb-10">
        <h1 className="text-4xl font-[900] tracking-tighter text-black">Flivy.</h1>
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-lg flex flex-col items-center text-center">
        <h2 className="text-[32px] sm:text-[40px] font-[900] mb-4 leading-[1.1] tracking-tight text-black">
          PLANO DE TREINO<br />DE CALISTENIA
        </h2>
        
        <h3 className="text-[#007bff] font-[900] text-lg mb-2 tracking-wide uppercase">
          Selecione seu gênero
        </h3>
        
        <p className="text-gray-400 text-[10px] font-[800] mb-10 uppercase tracking-[0.2em]">
          Quiz de 3 min
        </p>

        {/* Gender Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
          {/* Female Option */}
          <Link href="/fitness-quiz/age?gender=female" className="group">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 relative border border-gray-100">
              <div className="aspect-[3/4] relative">
                <Image
                  src={femaleImage?.imageUrl || "https://picsum.photos/seed/female/600/800"}
                  alt="Feminino"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint="fitness woman"
                  priority
                />
              </div>
              <div className="bg-[#007bff] p-5 flex items-center justify-between text-white font-[900]">
                <span className="text-xl">Feminino</span>
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>

          {/* Male Option */}
          <Link href="/fitness-quiz/age?gender=male" className="group">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 relative border border-gray-100">
              <div className="aspect-[3/4] relative">
                <Image
                  src={maleImage?.imageUrl || "https://picsum.photos/seed/male/600/800"}
                  alt="Masculino"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint="fitness man"
                  priority
                />
              </div>
              <div className="bg-[#007bff] p-5 flex items-center justify-between text-white font-[900]">
                <span className="text-xl">Masculino</span>
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center max-w-sm">
        <p className="text-gray-400 text-[10px] font-bold leading-relaxed px-4">
          Ao continuar, você concorda com nossa{" "}
          <Link href="#" className="underline text-gray-500">Política de Privacidade</Link>{" "}
          e{" "}
          <Link href="#" className="underline text-gray-500">Termos de Serviço</Link>
        </p>
      </footer>
    </div>
  );
}
