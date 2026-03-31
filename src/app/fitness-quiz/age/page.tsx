"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function AgeSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender");
  
  const [age, setAge] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleContinue = () => {
    const ageNum = parseInt(age);
    if (ageNum >= 10 && ageNum <= 100) {
      router.push(`/fitness-quiz/height?gender=${gender}&age=${ageNum}`);
    }
  };

  const isValid = age !== "" && parseInt(age) >= 10 && parseInt(age) <= 100;

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[5%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      <header className="px-4 h-14 flex items-center justify-between sticky top-0 bg-white z-10">
        <button 
          onClick={() => router.back()}
          className="w-9 h-9 bg-gray-50 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-gray-600" />
        </button>
        <h1 className="text-xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2 text-black">
          fitly.
        </h1>
        <div className="w-9" />
      </header>

      <main className="flex-1 flex flex-col items-center px-6 pt-4 sm:pt-8">
        <div className="w-full max-w-md text-center">
          <h2 className="text-xl sm:text-2xl font-[900] mb-6 sm:mb-10 text-black leading-tight">
            Que idade tem?
          </h2>

          <div className="flex flex-col items-center">
            <div className="w-full max-w-[280px] border-[1.5px] border-black rounded-2xl p-4 sm:p-5 mb-3 sm:mb-4 flex justify-center items-center bg-white shadow-sm focus-within:border-[#007bff] transition-colors">
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="0"
                className="text-4xl sm:text-5xl font-[900] text-center w-full outline-none bg-transparent placeholder:text-gray-100 text-black"
                autoFocus
                inputMode="numeric"
              />
            </div>
            <span className="text-[10px] sm:text-xs font-black text-black uppercase tracking-[0.2em]">
              anos
            </span>
            
            {age !== "" && !isValid && (
              <p className="text-destructive text-[10px] mt-4 font-bold animate-pulse">Insira uma idade entre 10 e 100.</p>
            )}
          </div>
        </div>

        <div className="mt-auto w-full max-w-md pb-8 px-4">
          <Button 
            onClick={handleContinue}
            disabled={!isValid}
            className={`w-full h-14 rounded-full text-base font-[900] transition-all active:scale-[0.98] ${
              isValid 
              ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100" 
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
