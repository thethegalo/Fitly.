
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function SummaryPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const gender = searchParams.get("gender") || "male";
  const goal = searchParams.get("goal") || "gain-muscle";

  const isMale = gender === "male";
  const genderText = isMale ? "homens" : "mulheres";
  
  const goalText = {
    "gain-muscle": isMale ? "ganhar músculo" : "ficar tonificada",
    "lose-weight": "perder peso",
    "get-fit": "entrar em forma"
  }[goal] || "atingir seus objetivos";

  const helperCount = isMale ? "2.136.539" : "2.510.592";

  const imageId = isMale ? "summary-male" : "summary-female";
  const imageData = PlaceHolderImages.find(img => img.id === imageId);

  const handleContinue = () => {
    router.push(`/fitness-quiz/body-type?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[25%] h-full bg-[#007bff] transition-all duration-500" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between sticky top-0 bg-white z-10">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-8 pb-24">
        <div className="max-w-md w-full text-center">
          <h2 className="text-[28px] font-[900] leading-[1.1] mb-12 text-black tracking-tight">
            Até o momento, ajudamos <span className="text-[#007bff]">{helperCount}</span> {genderText} a {goalText}
          </h2>

          <div className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl">
            <Image
              src={imageData?.imageUrl || "https://picsum.photos/seed/summary/600/400"}
              alt="Resultado Fitness"
              fill
              className="object-cover"
              data-ai-hint={imageData?.imageHint || "fitness athlete"}
              unoptimized
            />
          </div>

          <p className="text-[17px] font-bold text-black px-4">
            Você vai ser uma dessas pessoas?
          </p>
        </div>

        {/* Footer Button Container - Mobile focus fixed position */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center border-t border-gray-50/50">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
              className="w-full h-16 rounded-full text-lg font-extrabold bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-100 active:scale-[0.98] transition-all"
            >
              Continuar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
