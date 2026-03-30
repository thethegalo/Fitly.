"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HeightSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender");
  const age = searchParams.get("age");
  
  const [height, setHeight] = useState<string>("");
  const [unit, setUnit] = useState<"cm" | "ft">("cm");

  const handleContinue = () => {
    const heightNum = parseFloat(height);
    if (unit === "cm" && heightNum >= 100 && heightNum <= 250) {
      router.push(`/fitness-quiz/weight?gender=${gender}&age=${age}&height=${heightNum}`);
    }
  };

  const isValid = height !== "" && parseFloat(height) >= 100 && parseFloat(height) <= 250;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[7%] h-full bg-[#007bff] transition-all duration-500" />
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
          fitly.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-12">
        <h2 className="text-3xl font-[900] mb-12 text-center text-black">
          Quanto mede?
        </h2>

        <div className="w-full max-w-md flex flex-col items-center">
          {/* Height Input Container */}
          <div className="w-full border-2 border-black rounded-3xl p-6 mb-6 flex items-center justify-center relative bg-white shadow-sm focus-within:border-[#007bff] transition-colors">
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="0"
                className="text-4xl font-black text-center outline-none bg-transparent w-32 placeholder:text-gray-100 text-black"
                autoFocus
                inputMode="decimal"
              />
              <div className="w-[2px] h-8 bg-gray-200 mx-2" />
              <span className="text-sm font-black text-gray-400 uppercase">cm</span>
            </div>
          </div>

          {/* Unit Toggle */}
          <div className="bg-gray-50 p-1.5 rounded-full flex items-center gap-1 border border-gray-100">
            <button
              onClick={() => setUnit("cm")}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-black transition-all",
                unit === "cm" ? "bg-[#007bff] text-white shadow-md" : "text-gray-400"
              )}
            >
              cm
            </button>
            <button
              onClick={() => setUnit("ft")}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-black transition-all",
                unit === "ft" ? "bg-[#007bff] text-white shadow-md" : "text-gray-400"
              )}
            >
              pé & polegada
            </button>
          </div>

          {height !== "" && !isValid && (
            <p className="text-destructive text-xs mt-6 font-black animate-pulse">Insira uma altura válida entre 100cm e 250cm.</p>
          )}
        </div>

        {/* Footer Button */}
        <div className="mt-auto w-full max-w-md pb-12 px-4">
          <Button 
            onClick={handleContinue}
            disabled={!isValid}
            className={cn(
              "w-full h-16 rounded-full text-lg font-[900] transition-all active:scale-[0.98]",
              isValid 
                ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-100" 
                : "bg-[#b7d9ff] text-white cursor-not-allowed opacity-80"
            )}
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
