
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EventDatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const dates = [
    { id: "less-1-month", label: "Em menos de um mês" },
    { id: "less-3-months", label: "Em menos de 3 meses" },
    { id: "less-6-months", label: "Em menos de 6 meses" },
    { id: "more-6-months", label: "Em mais de 6 meses" },
    { id: "not-sure", label: "Não tenho certeza" },
  ];

  const handleContinue = () => {
    if (selectedDate) {
      const params = new URLSearchParams(searchParams);
      params.set("eventDate", selectedDate);
      router.push(`/fitness-quiz/location?${params.toString()}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[75%] h-full bg-[#007bff]" />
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
        <div className="w-full max-w-md text-left">
          <h2 className="text-[28px] font-[900] mb-4 text-black leading-tight">
            Quando é o seu evento?
          </h2>
          
          <p className="text-[#999] text-base font-medium mb-10 leading-relaxed">
            Vamos manter este evento importante em mente para o seu plano de fitness pessoal.
          </p>

          <div className="space-y-3">
            {dates.map((date) => {
              const isSelected = selectedDate === date.id;
              return (
                <button
                  key={date.id}
                  onClick={() => setSelectedDate(date.id)}
                  className={cn(
                    "w-full bg-white rounded-2xl h-16 px-6 flex items-center text-left transition-all border-2",
                    isSelected ? "border-[#007bff] shadow-sm" : "border-transparent"
                  )}
                >
                  <span className="text-base font-bold text-gray-800">
                    {date.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Button - Opcional se quisermos forçar o clique na lista ou ter botão de continuar */}
        <div className="fixed bottom-0 left-0 right-0 bg-[#f8f9fa]/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
              disabled={!selectedDate}
              className={cn(
                "w-full h-16 rounded-full text-lg font-extrabold transition-all",
                selectedDate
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
