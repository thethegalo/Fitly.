
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { format, addMonths } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function PredictionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const importantEventId = searchParams.get("importantEvent") || "other";
  
  const eventLabels: Record<string, string> = {
    "vacation": "Férias",
    "wedding": "Noivado / Casamento",
    "sports": "Evento esportivo",
    "birthday": "Aniversário",
    "other": "Outro evento importante"
  };

  const eventName = eventLabels[importantEventId] || "Seu evento importante";
  
  // Calcula uma data futura fictícia (ex: daqui a 6 meses)
  const predictionDate = addMonths(new Date(), 6);
  const formattedDate = format(predictionDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  const celebrationImage = PlaceHolderImages.find(img => img.id === "celebration-plan");

  const handleContinue = () => {
    // Próxima etapa (ex: tela de carregamento final ou oferta)
    router.push(`/fitness-quiz/calculating?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Montserrat']">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[75%] h-full bg-[#007bff]" />
      </div>

      {/* Header */}
      <header className="px-4 h-16 flex items-center justify-between bg-white">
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
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-24 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-2xl sm:text-[28px] font-[900] leading-tight mb-8 text-black px-4">
            Tudo que você precisa em um único plano
          </h2>

          {/* Celebration Image */}
          <div className="relative aspect-[16/11] w-full rounded-[2.5rem] overflow-hidden mb-8 shadow-sm">
            <Image
              src={celebrationImage?.imageUrl || "https://picsum.photos/seed/prediction/600/400"}
              alt="Celebração"
              fill
              className="object-cover"
              data-ai-hint={celebrationImage?.imageHint || "celebration"}
            />
          </div>

          {/* Prediction Text */}
          <p className="text-[#999] text-base font-medium mb-10 leading-relaxed px-2">
            Ótimas notícias! Com base em usuários do Fitify como você, conseguimos prever <span className="text-[#007bff]">que você atingirá seu objetivo em {formattedDate}.</span>
          </p>

          {/* Event Card */}
          <div className="relative mt-4">
            {/* Calendar Icon Badge */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
              <div className="bg-white rounded-lg p-2 shadow-md border border-gray-100">
                <Calendar className="w-5 h-5 text-black" />
              </div>
            </div>
            
            <div className="bg-white rounded-[2rem] p-8 pt-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
              <p className="text-[17px] font-bold text-black leading-tight">
                Prepare-se para brilhar e surpreender a todos durante <span className="text-[#007bff]">{eventName}!</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center border-t border-gray-50">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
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
