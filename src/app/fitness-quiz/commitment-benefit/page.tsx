
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function CommitmentBenefitPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const commitment = searchParams.get("commitment");

  const durationLabel = {
    "one-year": "1 ano",
    "three-months": "3 meses",
    "one-month": "1 mês",
  }[commitment || ""] || "seu objetivo";

  const handleContinue = () => {
    router.push(`/fitness-quiz/workout-duration?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[99%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-8 pt-8 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[28px] font-[900] leading-[1.15] mb-12 text-black px-2 tracking-tight">
            Comprometer-se por {durationLabel} <span className="text-[#007bff]">aumenta suas chances</span> de alcançar resultados visíveis
          </h2>

          {/* New Image Illustration */}
          <div className="relative w-full aspect-square max-w-[280px] mx-auto mb-12 flex justify-center items-center">
            <div className="relative w-full h-full">
               <Image 
                src="https://join.gofitify.com/images/pitch/pitch-commitment-blue.webp"
                alt="Compromisso"
                fill
                className="object-contain"
                unoptimized
                priority
              />
            </div>
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-4 mb-10">
            Certifique-se de continuar assim e você criará hábitos saudáveis que durarão a vida toda.
          </p>
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12 px-6">
          <Button 
            onClick={handleContinue}
            className="w-full h-16 rounded-full text-xl font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-100 active:scale-[0.98] transition-all"
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
