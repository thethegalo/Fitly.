"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WeightSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender");
  const age = searchParams.get("age");
  const height = searchParams.get("height");
  
  const [weight, setWeight] = useState<string>("");
  const [unit, setUnit] = useState<"kg" | "lbs">("kg");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleContinue = () => {
    const weightNum = parseFloat(weight);
    if (weightNum >= 30 && weightNum <= 400) {
      router.push(`/fitness-quiz/goal?gender=${gender}&age=${age}&height=${height}&weight=${weightNum}&unit=${unit}`);
    }
  };

  const isValid = weight !== "" && parseFloat(weight) >= 30 && parseFloat(weight) <= 400;

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[15%] h-full bg-[#007bff] transition-all duration-500" />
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
        <h2 className="text-xl sm:text-2xl font-[900] mb-8 text-center text-black">
          Quanto pesa?
        </h2>

        <div className="w-full max-w-md flex flex-col items-center">
          <div className="w-full max-w-[280px] border-[1.5px] border-black rounded-2xl p-4 mb-5 flex items-center justify-center relative bg-white shadow-sm focus-within:border-[#007bff] transition-colors">
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0"
                className="text-3xl sm:text-4xl font-black text-center outline-none bg-transparent w-24 placeholder:text-gray-100 text-black"
                autoFocus
                inputMode="decimal"
              />
              <div className="w-[1px] h-6 bg-gray-200 mx-2" />
              <span className="text-[10px] font-black text-gray-400 uppercase">{unit}</span>
            </div>
          </div>

          <div className="bg-gray-50 p-1 rounded-full flex items-center gap-1 border border-gray-100">
            <button
              onClick={() => setUnit("kg")}
              className={cn(
                "px-6 py-1.5 rounded-full text-[10px] font-black transition-all",
                unit === "kg" ? "bg-[#007bff] text-white shadow-md" : "text-gray-400"
              )}
            >
              kg
            </button>
            <button
              onClick={() => setUnit("lbs")}
              className={cn(
                "px-6 py-1.5 rounded-full text-[10px] font-black transition-all",
                unit === "lbs" ? "bg-[#007bff] text-white shadow-md" : "text-gray-400"
              )}
            >
              lbs
            </button>
          </div>

          {weight !== "" && !isValid && (
            <p className="text-destructive text-[10px] mt-6 font-black animate-pulse text-center px-4">Insira um peso válido entre 30kg e 400kg.</p>
          )}
        </div>

        <div className="mt-auto w-full max-w-md pb-8 px-4">
          <Button 
            onClick={handleContinue}
            disabled={!isValid}
            className={cn(
              "w-full h-14 rounded-full text-base font-[900] transition-all active:scale-[0.98]",
              isValid 
                ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100" 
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
