
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function KneePainPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [hasPain, setHasPain] = useState<boolean | null>(null);
  const [severity, setSeverity] = useState<string | null>(null);

  const handleContinue = () => {
    const params = new URLSearchParams(searchParams);
    params.set("kneePain", hasPain ? "yes" : "no");
    if (hasPain && severity) {
      params.set("kneeSeverity", severity);
    }

    if (hasPain) {
      router.push(`/fitness-quiz/knee-restriction?${params.toString()}`);
    } else {
      router.push(`/fitness-quiz/calculating?${params.toString()}`);
    }
  };

  const isComplete = hasPain === false || (hasPain === true && severity !== null);

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-full h-full bg-[#007bff]" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white border-b border-gray-100">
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
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-24">
        <div className="w-full max-w-md">
          <h2 className="text-2xl sm:text-[28px] font-[900] mb-8 text-black leading-tight">
            Você sofre de dor no joelho?
          </h2>

          <div className="space-y-3 mb-10">
            {/* Option: Não */}
            <button
              onClick={() => {
                setHasPain(false);
                setSeverity(null);
              }}
              className={cn(
                "w-full bg-white rounded-2xl h-16 px-6 flex items-center justify-between text-left transition-all border-2",
                hasPain === false ? "border-[#007bff] shadow-sm" : "border-transparent"
              )}
            >
              <span className="text-lg font-bold text-gray-800">Não</span>
              {hasPain === false && <CheckCircle2 className="w-6 h-6 text-[#007bff] fill-[#007bff] text-white" />}
            </button>

            {/* Option: Sim */}
            <button
              onClick={() => setHasPain(true)}
              className={cn(
                "w-full bg-white rounded-2xl h-16 px-6 flex items-center justify-between text-left transition-all border-2",
                hasPain === true ? "border-[#007bff] shadow-sm" : "border-transparent"
              )}
            >
              <span className="text-lg font-bold text-gray-800">Sim</span>
              {hasPain === true && <CheckCircle2 className="w-6 h-6 text-[#007bff] fill-[#007bff] text-white" />}
            </button>
          </div>

          {/* Conditional Severity Section */}
          {hasPain === true && (
            <div className="animate-in fade-in slide-in-from-top-4 duration-500">
              <h3 className="text-xl font-bold mb-6 text-black">
                Quão sério é o problema?
              </h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => setSeverity("mild")}
                  className={cn(
                    "w-full bg-white rounded-2xl p-5 text-left transition-all border-2",
                    severity === "mild" ? "border-[#007bff] shadow-sm" : "border-transparent"
                  )}
                >
                  <p className="text-base font-bold text-black mb-1">Dor leve</p>
                  <p className="text-sm font-medium text-gray-400">Só dói ao fazer saltos dinâmicos</p>
                </button>

                <button
                  onClick={() => setSeverity("serious")}
                  className={cn(
                    "w-full bg-white rounded-2xl p-5 text-left transition-all border-2",
                    severity === "serious" ? "border-[#007bff] shadow-sm" : "border-transparent"
                  )}
                >
                  <p className="text-base font-bold text-black mb-1">Muito sério</p>
                  <p className="text-sm font-medium text-gray-400">Até exercícios como agachamentos são dolorosos</p>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center border-t border-gray-50">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
              disabled={!isComplete}
              className={cn(
                "w-full h-16 rounded-full text-lg font-extrabold transition-all",
                isComplete
                ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100" 
                : "bg-[#b7d9ff] text-white cursor-not-allowed opacity-80"
              )}
            >
              Continuar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
