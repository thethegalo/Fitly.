
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from "lucide-react";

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
          <h2 className="text-2xl sm:text-[28px] font-[900] leading-tight mb-12 text-black px-2">
            Comprometer-se por {durationLabel} <span className="text-[#007bff]">aumenta suas chances</span> de alcançar resultados visíveis
          </h2>

          {/* Muscle Graphic */}
          <div className="relative w-full flex justify-center items-center mb-12 py-4">
            <div className="relative">
              {/* Blue X Icons */}
              <div className="absolute -top-4 -left-12 text-[#007bff]">
                <X className="w-8 h-8 stroke-[4px]" />
              </div>
              <div className="absolute top-4 -right-12 text-[#007bff]">
                <X className="w-10 h-10 stroke-[4px]" />
              </div>
              <div className="absolute bottom-4 -left-10 text-[#007bff]/60">
                <X className="w-6 h-6 stroke-[4px]" />
              </div>
              <div className="absolute bottom-10 -right-10 text-[#007bff]/40">
                <X className="w-6 h-6 stroke-[4px]" />
              </div>

              {/* Flexed Arm Illustration */}
              <div className="w-32 h-32 text-[#007bff] drop-shadow-[0_10px_15px_rgba(0,123,255,0.2)]">
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 70c0-10 10-30 30-30 15 0 20 15 20 20 0 10-5 25-15 30H20V70z" />
                  <path d="M50 40c0-15 10-25 20-25 10 0 20 10 20 20" />
                  <path d="M90 35c-5 0-10 5-10 10 0 10 10 20 10 25" />
                  <circle cx="45" cy="55" r="3" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-2">
            Certifique-se de continuar assim e você criará hábitos saudáveis que durarão a vida toda.
          </p>
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12 px-6">
          <Button 
            onClick={handleContinue}
            className="w-full h-16 rounded-full text-lg font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100 active:scale-[0.98] transition-all"
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
