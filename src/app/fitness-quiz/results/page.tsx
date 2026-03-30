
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
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat']">
      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between sticky top-0 bg-white z-20">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pt-10 pb-32 relative overflow-x-hidden">
        <h2 className="text-[28px] font-[900] mb-12 text-black leading-tight text-left">
          O seu Plano está pronto
        </h2>

        <div className="flex justify-between items-start relative min-h-[450px]">
          {/* Summary Items */}
          <div className="space-y-8 z-10 w-full sm:w-1/2">
            {[
              { icon: Target, label: goalLabels[goalId], sub: "Objetivo" },
              { icon: Calendar, label: planDuration[commitment], sub: "Duração" },
              { icon: Timer, label: durationLabels[durationId], sub: "Exercício" },
              { icon: Dumbbell, label: levelLabels[levelId], sub: "Nível" },
              { icon: Scale, label: `${weight} kg`, sub: "Desejado" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#007bff] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100/50">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[17px] font-bold text-black leading-tight">{item.label}</p>
                  <p className="text-[12px] font-medium text-gray-400">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Athlete Image - Positioned as in the reference */}
          <div className="absolute top-0 -right-4 w-[200px] sm:w-[300px] h-[500px] opacity-100 pointer-events-none">
            <Image
              src={athleteImage?.imageUrl || "https://picsum.photos/seed/result/500/800"}
              alt="Athlete"
              fill
              className="object-contain object-right-bottom"
              priority
              data-ai-hint={athleteImage?.imageHint || "fitness athlete"}
              unoptimized
            />
          </div>
        </div>

        {/* Footer Button Container */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center border-t border-gray-50">
          <div className="w-full max-w-md">
            <Button 
              onClick={() => router.push(`/fitness-quiz/checkout?${searchParams.toString()}`)}
              className="w-full h-16 rounded-full text-xl font-[900] bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-200 transition-all active:scale-[0.98]"
            >
              Continuar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
