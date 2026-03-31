"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Target, Calendar, Timer, Dumbbell, Scale } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ResultsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  
  const gender = searchParams.get("gender") || "male";
  const goalId = searchParams.get("goal") || "gain-muscle";
  const durationId = searchParams.get("workoutDuration") || "medium";
  const levelId = searchParams.get("fitnessLevel") || "good";
  const commitment = searchParams.get("commitment") || "three-months";
  const weight = searchParams.get("weight") || "80";

  useEffect(() => {
    setMounted(true);
  }, []);

  const goalLabels: Record<string, string> = {
    "gain-muscle": gender === "female" ? "Fique tonificada" : "Ganhar músculo",
    "lose-weight": "Perder peso",
    "get-fit": "Entrar em forma",
  };

  const durationLabels: Record<string, string> = {
    "short": "10 - 15 min",
    "medium": "15 - 25 min",
    "long": "25 - 40 min",
  };

  const levelLabels: Record<string, string> = {
    "great": "Avançado",
    "good": "Intermediário",
    "not-so-good": "Iniciante",
  };

  const planDuration: Record<string, string> = {
    "one-year": "24–48 semanas",
    "three-months": "5–12 semanas",
    "one-month": "4–8 semanas",
  };

  const athleteImage = PlaceHolderImages.find(
    img => img.id === (gender === "female" ? "result-athlete-female" : "result-athlete-male")
  );

  const summaryItems = [
    { icon: Target, label: goalLabels[goalId], sub: "Objetivo" },
    { icon: Calendar, label: planDuration[commitment], sub: "Duração" },
    { icon: Timer, label: durationLabels[durationId], sub: "Exercício" },
    { icon: Dumbbell, label: levelLabels[levelId], sub: "Nível" },
    { icon: Scale, label: `${weight} kg`, sub: "Desejado" },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      <header className="px-4 h-16 flex items-center justify-between sticky top-0 bg-white z-50">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2 text-black">
          fitly.
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 px-6 pt-6 sm:pt-10 pb-28 sm:pb-32 max-w-2xl mx-auto w-full">
        <h2 className="text-2xl sm:text-[32px] font-[900] mb-8 sm:mb-12 text-black leading-tight text-left">
          O seu Plano está pronto
        </h2>

        <div className="flex flex-row items-start justify-between gap-4">
          <div className="flex-1 space-y-5 sm:space-y-8 pr-2 sm:pr-4">
            {summaryItems.map((item, i) => (
              <div key={i} className="flex items-center gap-3 sm:gap-4 group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#007bff] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100/50 transition-transform group-hover:scale-105">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5px]" />
                </div>
                <div>
                  <p className="text-sm sm:text-[17px] font-black text-black leading-tight tracking-tight">{item.label}</p>
                  <p className="text-[10px] sm:text-[12px] font-bold text-gray-300 uppercase tracking-wide">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative w-[140px] xs:w-[180px] sm:w-[260px] aspect-[1/1.5] shrink-0 rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden shadow-xl bg-gray-50 border border-gray-100/50">
            {athleteImage?.imageUrl && (
              <Image
                src={athleteImage.imageUrl}
                alt="Athlete"
                fill
                className="object-cover"
                priority
                unoptimized
              />
            )}
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 pb-8 sm:pb-10 pt-4 flex justify-center border-t border-gray-50 z-50">
          <div className="w-full max-w-md">
            <Button 
              onClick={() => router.push(`/fitness-quiz/checkout?${searchParams.toString()}`)}
              className="w-full h-14 sm:h-16 rounded-full text-lg sm:text-xl font-black bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-200 transition-all active:scale-[0.98] uppercase tracking-tight"
            >
              Continuar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}