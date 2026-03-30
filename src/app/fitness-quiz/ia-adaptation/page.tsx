
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function IAAdaptationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const iaImage = PlaceHolderImages.find(img => img.id === "ia-adaptation-image");

  const handleContinue = () => {
    router.push(`/fitness-quiz/knee-pain?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[55%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between sticky top-0 bg-white z-10">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-8 pt-6 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[28px] font-[900] leading-[1.2] mb-12 text-black px-2">
            Nossa IA <span className="text-[#007bff]">sempre se adaptará</span> ao seu progresso para chegar aos melhores resultados
          </h2>

          {/* IA Image */}
          <div className="relative w-full aspect-[4/3] mb-12 rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,123,255,0.1)] bg-gray-50">
            {iaImage?.imageUrl && (
              <Image 
                src={iaImage.imageUrl}
                alt="Adaptação IA"
                fill
                className="object-contain"
                data-ai-hint={iaImage.imageHint}
                unoptimized
                priority
              />
            )}
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-2 mb-12">
            Seu plano de treino personalizado garantirá que você faça um progresso consistente.
          </p>
        </div>

        {/* Footer Button Container - Sticky at bottom for mobile */}
        <div className="mt-auto w-full max-w-md pb-12 px-6">
          <Button 
            onClick={handleContinue}
            className="w-full h-16 rounded-full text-lg font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-100 active:scale-[0.98] transition-all"
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
