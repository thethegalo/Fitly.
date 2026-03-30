
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { format, addMonths } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function PredictionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const importantEventId = searchParams.get("importantEvent") || "other";
  
  const eventImages: Record<string, string> = {
    "vacation": "https://join.gofitify.com/images/pitch/life-event/vacation.webp",
    "wedding": "https://join.gofitify.com/images/pitch/life-event/wedding.webp",
    "sports": "https://join.gofitify.com/images/pitch/life-event/sports_event.webp",
    "birthday": "https://join.gofitify.com/images/pitch/life-event/birthday.webp",
    "other": "https://picsum.photos/seed/prediction/600/400"
  };

  const imageUrl = eventImages[importantEventId] || eventImages.other;
  
  // Calcula uma data futura fictícia (ex: 18 meses para bater com 2026 dependendo da data atual)
  // No screenshot o usuário usou 29 de setembro de 2026. Vamos simular algo próximo.
  const predictionDate = addMonths(new Date(), 18); 
  const formattedDate = format(predictionDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  const handleContinue = () => {
    router.push(`/fitness-quiz/commitment?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white relative">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          Flivy.
        </h1>
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-24 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[28px] font-[900] leading-tight mb-12 text-black px-4">
            Tudo que você precisa em um único plano
          </h2>

          {/* Dynamic Image based on selection */}
          <div className="relative aspect-[16/11] w-full rounded-[2.5rem] overflow-hidden mb-12 shadow-sm bg-gray-50">
            <Image
              src={imageUrl}
              alt="Plano de Fitness"
              fill
              className="object-cover"
              unoptimized
              priority
            />
          </div>

          {/* Prediction Text matching Screenshot */}
          <p className="text-[#999] text-[15px] font-medium mb-12 leading-relaxed px-4">
            Ótimas notícias! Com base em usuários do Flivy como você, conseguimos prever <span className="text-[#007bff] font-bold">que você atingirá seu objetivo em {formattedDate}.</span>
          </p>

          {/* Calendar Icon Badge */}
          <div className="flex justify-center mb-6">
            <div className="bg-white rounded-lg p-2.5 shadow-md border border-gray-100">
              <Calendar className="w-5 h-5 text-black" />
            </div>
          </div>
        </div>

        {/* Footer Button - Matching screenshot style */}
        <div className="mt-auto w-full max-w-md pb-10 px-4">
          <Button 
            onClick={handleContinue}
            className="w-full h-16 rounded-full text-xl font-[900] bg-[#007bff] hover:bg-[#0056b3] text-white shadow-xl shadow-blue-200 transition-all active:scale-[0.98]"
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
}
