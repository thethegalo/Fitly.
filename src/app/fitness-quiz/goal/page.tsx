"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function GoalSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gender = searchParams.get("gender") || "male";
  
  const isFemale = gender === "female";

  const goals = [
    {
      id: "gain-muscle",
      label: isFemale ? "Fique tonificada" : "Ganhar músculo",
      maleImage: "goal-muscle-male",
      femaleImage: "goal-muscle-female"
    },
    {
      id: "lose-weight",
      label: "Perder peso",
      maleImage: "goal-lose-weight-male",
      femaleImage: "goal-lose-weight-female"
    },
    {
      id: "get-fit",
      label: "Entre em forma",
      maleImage: "goal-fit-male",
      femaleImage: "goal-fit-female"
    }
  ];

  const handleSelectGoal = (goalId: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("goal", goalId);
    router.push(`/fitness-quiz/summary?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[14%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between sticky top-0 bg-white z-10">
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10">
        <h2 className="text-[28px] font-[900] mb-12 text-center text-black leading-tight px-4">
          Qual é o seu objetivo?
        </h2>

        <div className="w-full max-w-md space-y-4">
          {goals.map((goal) => {
            const imageId = isFemale ? goal.femaleImage : goal.maleImage;
            const imageData = PlaceHolderImages.find(img => img.id === imageId);
            
            return (
              <button
                key={goal.id}
                onClick={() => handleSelectGoal(goal.id)}
                className="w-full bg-white rounded-[2rem] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-all flex items-center justify-between text-left group border border-gray-50 h-32 active:scale-[0.98]"
              >
                <span className="pl-8 text-[18px] font-black text-gray-800 leading-tight pr-4">
                  {goal.label}
                </span>
                <div className="relative w-40 h-full shrink-0">
                  {imageData?.imageUrl && (
                    <Image
                      src={imageData.imageUrl}
                      alt={goal.label}
                      fill
                      className="object-contain object-right py-3 pr-4 transition-transform group-hover:scale-105"
                      data-ai-hint={imageData.imageHint}
                      unoptimized={true}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
