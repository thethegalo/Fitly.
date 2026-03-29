"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const femaleImage = PlaceHolderImages.find(img => img.id === "female-athlete");
  const maleImage = PlaceHolderImages.find(img => img.id === "male-athlete");

  return (
    <div className="min-h-screen bg-[#f4f4f4] flex flex-col items-center py-8 px-4 font-['Montserrat']">
      {/* Logo */}
      <header className="mb-12">
        <h1 className="text-4xl font-[900] tracking-tighter">Fitify.</h1>
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-2xl flex flex-col items-center text-center">
        <h2 className="text-3xl sm:text-4xl font-[900] mb-4 leading-tight tracking-tight">
          PLANO DE TREINO<br />DE CALISTENIA
        </h2>
        
        <h3 className="text-[#007bff] font-extrabold text-lg mb-2 tracking-wide">
          SELECIONE SEU GÊNERO
        </h3>
        
        <p className="text-gray-400 text-sm font-semibold mb-12 uppercase tracking-widest">
          QUIZ DE 3 MIN
        </p>

        {/* Gender Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl">
          {/* Female Option */}
          <Link href="/fitness-quiz/age?gender=female" className="group">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">
              <div className="aspect-[3/4] relative">
                <Image
                  src={femaleImage?.imageUrl || "https://picsum.photos/seed/female/600/800"}
                  alt="Feminino"
                  fill
                  className="object-cover"
                  data-ai-hint="fitness woman"
                />
              </div>
              <div className="bg-[#007bff] p-5 flex items-center justify-between text-white font-extrabold">
                <span className="text-xl">Feminino</span>
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>

          {/* Male Option */}
          <Link href="/fitness-quiz/age?gender=male" className="group">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">
              <div className="aspect-[3/4] relative">
                <Image
                  src={maleImage?.imageUrl || "https://picsum.photos/seed/male/600/800"}
                  alt="Masculino"
                  fill
                  className="object-cover"
                  data-ai-hint="fitness man"
                />
              </div>
              <div className="bg-[#007bff] p-5 flex items-center justify-between text-white font-extrabold">
                <span className="text-xl">Masculino</span>
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center max-w-lg">
        <p className="text-gray-400 text-xs font-medium leading-relaxed px-4">
          Ao continuar, você concorda com nossa{" "}
          <Link href="#" className="underline">Política de Privacidade</Link>{" "}
          e{" "}
          <Link href="#" className="underline">Termos de Serviço</Link>
        </p>
      </footer>
    </div>
  );
}
