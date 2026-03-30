
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LocationSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  const locations = [
    { id: "home", label: "Em casa" },
    { id: "gym", label: "Na academia" },
    { id: "studio", label: "Aulas em estúdio" },
    { id: "outdoor", label: "Ao ar livre" },
  ];

  const toggleLocation = (id: string) => {
    setSelectedLocations(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    const params = new URLSearchParams(searchParams);
    params.set("locations", selectedLocations.join(","));
    router.push(`/fitness-quiz/motivation?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[85%] h-full bg-[#007bff] transition-all duration-500" />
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
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-24">
        <div className="w-full max-w-md">
          <h2 className="text-[28px] font-[900] mb-4 text-left text-black leading-tight">
            Onde você vai se exercitar?
          </h2>
          
          <p className="text-[#999] text-sm font-medium mb-10 text-left">
            Selecione todas as opções que se aplicam
          </p>

          <div className="space-y-3">
            {locations.map((item) => {
              const isSelected = selectedLocations.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleLocation(item.id)}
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
              disabled={selectedLocations.length === 0}
              className={cn(
                "w-full h-16 rounded-full text-lg font-extrabold transition-all",
                selectedLocations.length > 0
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
