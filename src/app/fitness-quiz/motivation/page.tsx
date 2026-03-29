
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MotivationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [selectedMotivations, setSelectedMotivations] = useState<string[]>([]);

  const motivations = [
    { id: "confident", label: "Me sentir confiante" },
    { id: "active", label: "Ser uma pessoa ativa" },
    { id: "sleep", label: "Melhorar o sono" },
    { id: "happy", label: "Me sentir mais feliz" },
    { id: "energy", label: "Aumentar a energia" },
    { id: "immunity", label: "Aumentar a imunidade" },
  ];

  const toggleMotivation = (id: string) => {
    setSelectedMotivations(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    const params = new URLSearchParams(searchParams);
    params.set("motivations", selectedMotivations.join(","));
    // Agora redireciona para a mensagem de estilo de vida antes do cálculo final
    router.push(`/fitness-quiz/lifestyle-message?${params.toString()}`);
  };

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
          <h2 className="text-[28px] font-[900] mb-4 text-left text-black leading-tight">
            Qual é sua maior motivação?
          </h2>
          
          <p className="text-[#999] text-sm font-medium mb-10 text-left">
            Selecione todas as opções que se aplicam
          </p>

          <div className="space-y-3">
            {motivations.map((item) => {
              const isSelected = selectedMotivations.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleMotivation(item.id)}
                  className={cn(
                    "w-full bg-white rounded-2xl h-16 px-6 flex items-center justify-between text-left transition-all border-2",
                    isSelected ? "border-[#007bff] shadow-sm" : "border-transparent"
                  )}
                >
                  <span className="text-base font-bold text-gray-800">
                    {item.label}
                  </span>
                  <div className={cn(
                    "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all",
                    isSelected ? "bg-[#007bff] border-[#007bff]" : "border-gray-200"
                  )}>
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-[#f8f9fa]/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
              className="w-full h-16 rounded-full text-lg font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-lg shadow-blue-100 transition-all"
            >
              Continuar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
