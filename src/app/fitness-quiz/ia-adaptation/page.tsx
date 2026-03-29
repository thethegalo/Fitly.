
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function IAAdaptationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleContinue = () => {
    router.push(`/fitness-quiz/knee-pain?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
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
      <main className="flex-1 flex flex-col items-center px-8 pt-10 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[28px] font-[900] leading-tight mb-16 text-black px-2">
            Nossa IA <span className="text-[#007bff]">sempre se adaptará</span> ao seu progresso para chegar aos melhores resultados
          </h2>

          {/* Gauge Graphic - Refined to match screenshot */}
          <div className="relative w-full flex justify-center items-center mb-16">
            <div className="relative w-64 h-32">
              <svg viewBox="0 0 200 100" className="w-full h-full">
                {/* Background Arc */}
                <path 
                  d="M20 90 A 80 80 0 0 1 180 90" 
                  stroke="#F1F5F9" 
                  strokeWidth="12" 
                  fill="none" 
                  strokeLinecap="round"
                />
                {/* Gradient Dashed Arc */}
                <path 
                  d="M20 90 A 80 80 0 0 1 180 90" 
                  stroke="url(#gauge-grad)" 
                  strokeWidth="12" 
                  fill="none" 
                  strokeDasharray="2, 4" 
                  strokeLinecap="round"
                />
                {/* Needle Base */}
                <circle cx="100" cy="90" r="10" fill="white" stroke="#E2E8F0" strokeWidth="1" />
                <circle cx="100" cy="90" r="4" fill="#CBD5E1" />
                {/* Needle */}
                <line x1="100" y1="90" x2="140" y2="40" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
                
                <defs>
                  <linearGradient id="gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FACC15" />
                    <stop offset="50%" stopColor="#4ADE80" />
                    <stop offset="100%" stopColor="#22C55E" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-4 mb-12">
            Seu plano de treino personalizado garantirá que você faça um progresso consistente.
          </p>
        </div>

        {/* Footer Button */}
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
