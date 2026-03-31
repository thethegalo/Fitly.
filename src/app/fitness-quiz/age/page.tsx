"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function AgeSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender");
  
  const [age, setAge] = useState<string>("");

  const handleContinue = () => {
    const ageNum = parseInt(age);
    if (ageNum >= 10 && ageNum <= 100) {
      router.push(`/fitness-quiz/height?gender=${gender}&age=${ageNum}`);
    }
  };

  const isValid = age !== "" && parseInt(age) >= 10 && parseInt(age) <= 100;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[5%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      <header className="px-4 h-16 flex items-center justify-between sticky top-0 bg-white z-10">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2 text-black">
          fitly.
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col items-center px-6 pt-6 sm:pt-10">
        <div className="w-full max-w-md text-center">
          <h2 className="text-2xl sm:text-3xl font-[900] mb-8 sm:mb-12 text-black leading-tight">
            Que idade tem?
          </h2>

          <div className="flex flex-col items-center">
            <div className="w-full border-2 border-black rounded-3xl p-6 sm:p-8 mb-4 sm:mb-6 flex justify-center items-center bg-white shadow-sm focus-within:border-[#007bff] transition-colors">
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="0"
                className="text-5xl sm:text-6xl font-[900] text-center w-full outline-none bg-transparent placeholder:text-gray-100 text-black"
                autoFocus
                inputMode="numeric"
              />
            </div>
            <span className="text-xs sm:text-sm font-black text-black uppercase tracking-[0.2em]">
              anos
            </span>
            
            {age !== "" && !isValid && (
              <p className="text-destructive text-[11px] sm:text-xs mt-4 sm:mt-6 font-bold animate-pulse">Por favor, insira uma idade entre 10 e 100.</p>
            )}
          </div>
        </div>

        <div className="mt-auto w-full max-w-md pb-8 sm:pb-10 px-4">
          <Button 
            onClick={handleContinue}
            disabled={!isValid}
            className={`w-full h-14 sm:h-16 rounded-full text-lg font-[900] transition-all active:scale-[0.98] ${
              isValid 
              ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-100" 
              : "bg-[#b7d9ff] text-white cursor-not-allowed opacity-70"
            }`}
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}