
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function FocusSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const [selectedFocus, setSelectedFocus] = useState<string[]>([]);

  const maleFocusOptions = [
    { id: "abs", label: "Abdômen visível" },
    { id: "chest", label: "Peitoral definido" },
    { id: "arms", label: "Braços grandes" },
    { id: "shoulders", label: "Ombros robustos" },
    { id: "back", label: "Costas largas" },
    { id: "legs", label: "Pernas fortes" },
  ];

  const femaleFocusOptions = [
    { id: "flat-belly", label: "Barriga chapada" },
    { id: "slim-legs", label: "Pernas magras" },
    { id: "firm-glutes", label: "Glúteos firmes" },
    { id: "round-glutes", label: "Glúteos arredondados" },
    { id: "toned-arms", label: "Braços tonificados" },
    { id: "strong-back", label: "Costas fortes" },
  ];

  const options = gender === "female" ? femaleFocusOptions : maleFocusOptions;
  const focusImageId = gender === "female" ? "focus-female-memoji" : "focus-male-memoji";
  const focusImage = PlaceHolderImages.find(img => img.id === focusImageId);

  const toggleFocus = (id: string) => {
    setSelectedFocus(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selectedFocus.length > 0) {
      const params = new URLSearchParams(searchParams);
      params.set("focus", selectedFocus.join(","));
      router.push(`/fitness-quiz/experience?${params.toString()}`);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[40%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-6 pb-32">
        <div className="w-full max-w-md text-center">
          <h2 className="text-[28px] font-[900] mb-2 text-black leading-tight text-left">
            Em que você quer focar?
          </h2>
          <p className="text-[#999] text-sm font-medium mb-8 text-left">
            Selecione todas as opções que se aplicam
          </p>

          {/* Focus Image Illustration */}
          {focusImage && (
            <div className="relative w-full aspect-[4/3] mb-8 bg-gray-50 rounded-[2rem] overflow-hidden shadow-sm">
              <Image 
                src={focusImage.imageUrl}
                alt="Focus areas"
                fill
                className="object-contain"
                data-ai-hint={focusImage.imageHint}
                unoptimized
                priority
              />
            </div>
          )}

          <div className="space-y-3">
            {options.map((option) => {
              const isSelected = selectedFocus.includes(option.id);
              return (
                <button
                  key={option.id}
                  onClick={() => toggleFocus(option.id)}
                  className={cn(
                    "w-full bg-[#f8f9fa] rounded-2xl h-16 px-6 flex items-center justify-between text-left transition-all border-2 active:scale-[0.98]",
                    isSelected ? "border-[#007bff] bg-white shadow-sm" : "border-transparent"
                  )}
                >
                  <span className="text-base font-bold text-gray-800">
                    {option.label}
                  </span>
                  <div className={cn(
                    "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all",
                    isSelected ? "bg-[#007bff] border-[#007bff]" : "border-gray-200 bg-white"
                  )}>
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fixed Footer Button Container */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center border-t border-gray-50">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
              disabled={selectedFocus.length === 0}
              className={cn(
                "w-full h-16 rounded-full text-lg font-extrabold transition-all",
                selectedFocus.length > 0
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
