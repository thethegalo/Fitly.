
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ThumbsUp } from "lucide-react";

export default function LifestyleMessagePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleContinue = () => {
    // Direciona para a tela de cálculo/processamento final
    router.push(`/fitness-quiz/calculating?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Progress Bar - Aproximadamente 60% conforme a imagem */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[60%] h-full bg-[#007bff]" />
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
          <h2 className="text-[26px] font-[900] leading-tight mb-16 text-black">
            O Fitify irá ajudá-lo a levar uma vida <span className="text-[#007bff]">mais saudável e feliz</span>
          </h2>

          {/* Thumbs Up Graphic Container */}
          <div className="relative w-full flex justify-center items-center mb-16">
            <div className="relative">
              {/* Sparkles/Effects around the thumb */}
              <div className="absolute -top-10 -left-10 text-[#007bff] animate-pulse">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
              </div>
              <div className="absolute top-6 -right-14 text-[#007bff] animate-pulse delay-150">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
              </div>
              <div className="absolute -bottom-6 -left-12 text-[#007bff]/40">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7v10M7 12h10"/></svg>
              </div>
              <div className="absolute bottom-10 -right-10 text-[#007bff]/40">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7v10M7 12h10"/></svg>
              </div>

              {/* Main Icon with soft shadow and rounded corners to mimic the image */}
              <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,123,255,0.15)] border border-blue-50/50">
                <ThumbsUp className="w-28 h-28 text-[#007bff]" strokeWidth={1.2} />
              </div>
            </div>
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-2">
            Vamos nos concentrar nos pequenos passos e você chegará lá rapidamente! Já ajudamos milhões e queremos ajudar você também.
          </p>
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12 px-6">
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
