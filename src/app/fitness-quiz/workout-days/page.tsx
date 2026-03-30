"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WorkoutDaysPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Recomendação inicial: Seg, Qua, Sex (3 dias)
  const [selectedDays, setSelectedDays] = useState<string[]>(["seg", "qua", "sex"]);
  const [todayIdx, setTodayIdx] = useState<number>(-1);

  const days = [
    { id: "seg", label: "Seg." },
    { id: "ter", label: "Ter." },
    { id: "qua", label: "Qua." },
    { id: "qui", label: "Qui." },
    { id: "sex", label: "Sex." },
    { id: "sab", label: "Sáb." },
    { id: "dom", label: "Dom." },
  ];

  useEffect(() => {
    // Determinar o dia da semana atual (0 = Dom, 1 = Seg...)
    const now = new Date();
    let day = now.getDay();
    // Ajustar para Seg=0...Dom=6
    const adjustedIdx = day === 0 ? 6 : day - 1;
    setTodayIdx(adjustedIdx);
  }, []);

  const toggleDay = (id: string) => {
    setSelectedDays(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    const params = new URLSearchParams(searchParams);
    params.set("workoutDays", selectedDays.join(","));
    router.push(`/fitness-quiz/calculating?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Progress Bar fitly. */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[99%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header fitly. */}
      <header className="px-4 h-16 flex items-center justify-between bg-white border-b border-gray-100">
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

      {/* Main Content fitly. */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-24">
        <div className="w-full max-w-md text-left">
          <h2 className="text-[28px] font-[900] mb-4 text-black leading-tight">
            Escolha os dias de treino!
          </h2>
          
          <p className="text-[#999] text-base font-bold mb-10 leading-relaxed">
            Ótimo! Com base em seus dados, recomendamos <span className="text-[#007bff]">3 treinos por semana.</span>
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            {days.map((day, idx) => {
              const isSelected = selectedDays.includes(day.id);
              const isToday = idx === todayIdx;

              return (
                <button
                  key={day.id}
                  onClick={() => toggleDay(day.id)}
                  className={cn(
                    "relative w-[calc(33.33%-0.5rem)] sm:w-24 aspect-square rounded-2xl flex flex-col items-center justify-center transition-all border-2 active:scale-[0.95]",
                    isSelected 
                      ? "bg-white border-[#007bff] shadow-md" 
                      : "bg-white border-transparent shadow-sm"
                  )}
                >
                  <span className={cn(
                    "text-lg font-[900]",
                    isSelected ? "text-black" : "text-gray-400"
                  )}>
                    {day.label}
                  </span>
                  
                  {isToday && (
                    <div className={cn(
                      "absolute bottom-0 left-0 right-0 py-1 text-[10px] font-[900] uppercase text-center rounded-b-2xl",
                      isSelected ? "bg-[#007bff] text-white" : "bg-gray-100 text-gray-400"
                    )}>
                      Hoje
                    </div>
                  )}

                  {isSelected && (
                    <div className="absolute -top-2 -right-2 bg-[#007bff] rounded-full p-0.5 border-2 border-white shadow-md animate-in zoom-in-50 duration-200">
                      <CheckCircle2 className="w-4 h-4 text-white fill-[#007bff]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Button fitly. */}
        <div className="fixed bottom-0 left-0 right-0 bg-[#f8f9fa]/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center border-t border-gray-100/50">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
              disabled={selectedDays.length === 0}
              className={cn(
                "w-full h-16 rounded-full text-lg font-[900] transition-all active:scale-[0.98]",
                selectedDays.length > 0
                ? "bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-100" 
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
