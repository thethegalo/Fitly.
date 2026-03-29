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
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[15%] h-full bg-[#007bff]" />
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
      <main className="flex-1 flex flex-col items-center px-6 pt-12">
        <h2 className="text-3xl font-[900] mb-12 text-center text-black">
          Que idade tem?
        </h2>

        <div className="w-full max-w-xs flex flex-col items-center">
          <div className="w-full border-2 border-black rounded-2xl p-6 mb-4 flex justify-center items-center">
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="0"
              className="text-5xl font-bold text-center w-full outline-none bg-transparent placeholder:text-gray-200"
              autoFocus
              inputMode="numeric"
            />
          </div>
          <span className="text-sm font-bold text-black uppercase tracking-[0.2em]">
            anos
          </span>
          
          {age !== "" && !isValid && (
            <p className="text-destructive text-xs mt-4 font-semibold">Por favor, insira uma idade entre 10 e 100.</p>
          )}
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12">
          <Button 
            onClick={handleContinue}
            disabled={!isValid}
            className={`w-full h-16 rounded-full text-lg font-extrabold transition-all ${
              isValid 
              ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-200" 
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
