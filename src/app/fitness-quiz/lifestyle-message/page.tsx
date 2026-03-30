
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ThumbsUp, Sparkle, Plus } from "lucide-react";

export default function LifestyleMessagePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleContinue = () => {
    router.push(`/fitness-quiz/important-event?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[92%] h-full bg-[#007bff] transition-all duration-500" />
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
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-8 pt-10 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[26px] font-[900] leading-tight mb-16 text-black">
            O Flivy irá ajudá-lo a levar uma vida <span className="text-[#007bff]">mais saudável e feliz</span>
          </h2>

          {/* Thumbs Up Graphic Container */}
          <div className="relative w-full flex justify-center items-center mb-16">
            <div className="relative">
              {/* Sparkles/Effects around the thumb */}
              <div className="absolute -top-12 -left-12 text-[#007bff]/80 animate-pulse">
                <Sparkle className="w-10 h-10 fill-current" />
              </div>
              <div className="absolute top-0 -right-16 text-[#007bff]/80 animate-pulse delay-75">
                <Sparkle className="w-12 h-12 fill-current" />
              </div>
              <div className="absolute -bottom-4 -left-14 text-[#007bff]/60">
                <Plus className="w-8 h-8 stroke-[4px]" />
              </div>
              <div className="absolute bottom-10 -right-12 text-[#007bff]/60">
                <Plus className="w-8 h-8 stroke-[4px]" />
              </div>

              {/* Main Icon Area */}
              <div className="bg-white rounded-[2.5rem] p-12 shadow-[0_20px_50px_rgba(0,123,255,0.12)] border border-blue-50/50">
                <ThumbsUp className="w-32 h-32 text-[#007bff]" strokeWidth={1.2} />
              </div>
            </div>
          </div>

          <p className="text-[17px] font-medium text-black leading-relaxed px-4">
            Vamos nos concentrar nos pequenos passos e você chegará lá rapidamente! Já ajudamos milhões e queremos ajudar você também.
          </p>
        </div>

        {/* Footer Button Container */}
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
