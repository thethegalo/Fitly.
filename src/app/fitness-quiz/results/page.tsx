
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Target, Calendar, Timer, Dumbbell, Scale } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ResultsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const gender = searchParams.get("gender") || "male";
  const goalId = searchParams.get("goal") || "gain-muscle";
  const durationId = searchParams.get("workoutDuration") || "medium";
  const levelId = searchParams.get("fitnessLevel") || "good";
  const commitment = searchParams.get("commitment") || "three-months";
  const weight = searchParams.get("weight") || "80";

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

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white border-b border-gray-50">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Fitify.
        </h1>
        <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xs font-bold text-gray-400">
          a
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pt-10 pb-28 relative overflow-hidden">
        <h2 className="text-[28px] font-[900] mb-12 text-black leading-tight">
          O seu Plano está pronto
        </h2>

        {/* Results Summary and Image Container */}
        <div className="flex justify-between items-start relative min-h-[500px]">
          {/* Summary Items */}
          <div className="space-y-6 z-10 w-1/2">
            {/* Goal */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#007bff] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[17px] font-bold text-black leading-tight">
                  {goalLabels[goalId]}
                </p>
                <p className="text-sm font-medium text-gray-400">Objetivo</p>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#007bff] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[17px] font-bold text-black leading-tight">
                  {planDuration[commitment]}
                </p>
                <p className="text-sm font-medium text-gray-400">Duração</p>
              </div>
            </div>

            {/* Exercise Duration */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#007bff] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                <Timer className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[17px] font-bold text-black leading-tight">
                  {durationLabels[durationId]}
                </p>
                <p className="text-sm font-medium text-gray-400">Duração do Exercício</p>
              </div>
            </div>

            {/* Level */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#007bff] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                <Dumbbell className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[17px] font-bold text-black leading-tight">
                  {levelLabels[levelId]}
                </p>
                <p className="text-sm font-medium text-gray-400">Nível</p>
              </div>
            </div>

            {/* Desired Weight */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#007bff] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                <Scale className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[17px] font-bold text-black leading-tight">
                  {weight} kg
                </p>
                <p className="text-sm font-medium text-gray-400">Peso Desejado</p>
              </div>
            </div>
          </div>

          {/* Athlete Image */}
          <div className="absolute top-[-20px] right-[-20px] w-[260px] h-[550px]">
            <Image
              src={athleteImage?.imageUrl || "https://picsum.photos/seed/result/500/800"}
              alt="Athlete"
              fill
              className="object-contain object-bottom pointer-events-none"
              priority
              data-ai-hint={athleteImage?.imageHint || "fitness athlete"}
            />
          </div>
        </div>

        {/* Footer Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-[#f8f9fa]/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center">
          <div className="w-full max-w-md">
            <Button 
              onClick={() => router.push(`/fitness-quiz/checkout?${searchParams.toString()}`)}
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
