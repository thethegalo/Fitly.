
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function IAAdaptationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleContinue = () => {
    router.push(`/fitness-quiz/calculating?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-full h-full bg-[#007bff]" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Fitify.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-8 pt-10 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-2xl sm:text-[28px] font-[900] leading-tight mb-12 text-black">
            Nossa IA <span className="text-[#007bff]">sempre se adaptará</span> ao seu progresso para chegar aos melhores resultados
          </h2>

          {/* Speedometer/Gauge Graphic */}
          <div className="relative w-full aspect-video flex justify-center items-center mb-12">
            <svg width="280" height="180" viewBox="0 0 240 150" className="w-full max-w-[320px]">
              {/* Background Arc */}
              <path 
                d="M30 140C30 90.2944 70.2944 50 120 50C169.706 50 210 90.2944 210 140" 
                stroke="#F1F5F9" 
                strokeWidth="12" 
                strokeLinecap="round" 
                fill="none"
              />
              {/* Colored Dashed Indicator (mimicking the image style) */}
              <path 
                d="M30 140C30 90.2944 70.2944 50 120 50C169.706 50 210 90.2944 210 140" 
                stroke="url(#gauge-gradient)" 
                strokeWidth="12" 
                strokeDasharray="2, 4"
                strokeLinecap="round" 
                fill="none"
              />
              {/* Needle Base */}
              <circle cx="120" cy="140" r="14" fill="white" stroke="#E2E8F0" strokeWidth="1" />
              {/* Needle */}
              <path 
                d="M120 140L150 75" 
                stroke="#64748B" 
                strokeWidth="6" 
                strokeLinecap="round" 
              />
              <defs>
                <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FACC15" />
                  <stop offset="50%" stopColor="#4ADE80" />
                  <stop offset="100%" stopColor="#22C55E" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-2">
            Seu plano de treino personalizado garantirá que você faça um progresso consistente.
          </p>
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12">
          <Button 
            onClick={handleContinue}
            className="w-full h-16 rounded-full text-lg font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100 transition-all"
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
