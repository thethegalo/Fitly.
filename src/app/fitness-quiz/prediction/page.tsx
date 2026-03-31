
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { format, addMonths, addWeeks } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function PredictionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const [formattedDate, setFormattedDate] = useState<string | null>(null);
  
  const importantEventId = searchParams.get("importantEvent") || "other";
  const eventDateId = searchParams.get("eventDate") || "not-sure";
  
  const eventImageMap: Record<string, string> = {
    "vacation": "https://join.gofitify.com/images/pitch/life-event/vacation.webp",
    "wedding": "https://join.gofitify.com/images/pitch/life-event/wedding.webp",
    "sports": "https://join.gofitify.com/images/pitch/life-event/sports_event.webp",
    "birthday": "https://join.gofitify.com/images/pitch/life-event/birthday.webp",
    "other": "https://join.gofitify.com/images/pitch/life-event/vacation.webp"
  };

  const imageUrl = eventImageMap[importantEventId] || eventImageMap["other"];
  
  useEffect(() => {
    setMounted(true);
    const calculatePredictionDate = () => {
      const now = new Date();
      switch (eventDateId) {
        case "less-1-month":
          return addWeeks(now, 3);
        case "less-3-months":
          return addMonths(now, 2);
        case "less-6-months":
          return addMonths(now, 4);
        case "more-6-months":
          return addMonths(now, 8);
        default:
          return addMonths(now, 6);
      }
    };

    const predictionDate = calculatePredictionDate();
    setFormattedDate(format(predictionDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }));
  }, [eventDateId]);

  const handleContinue = () => {
    router.push(`/fitness-quiz/commitment?${searchParams.toString()}`);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Montserrat'] overflow-x-hidden">
      <div className="w-full h-1 bg-gray-100">
        <div className="w-[96%] h-full bg-[#007bff] transition-all duration-500" />
      </div>
      <header className="px-4 h-16 flex items-center justify-between bg-white relative">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-[900] tracking-tighter absolute left-1/2 -translate-x-1/2">
          fitly.
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-24 text-center">
        <div className="max-w-md w-full">
          <h2 className="text-[28px] font-[900] leading-tight mb-12 text-black px-4 italic uppercase tracking-tighter">
            Tudo que você precisa em um único plano
          </h2>

          <div className="relative aspect-[16/11] w-full rounded-[2.5rem] overflow-hidden mb-12 shadow-sm bg-gray-50">
            <Image
              src={imageUrl}
              alt="Plano de Fitness"
              fill
              className="object-cover"
              unoptimized={true}
              priority
            />
          </div>

          <div className="text-left px-4 mb-12 space-y-4">
            <p className="text-[#999] text-[15px] font-medium leading-relaxed">
              Ótimas notícias! Com base em usuários do <span className="text-black font-black">fitly.</span> como você, conseguimos prever que você atingirá seu objetivo em:
            </p>
            <div className="flex items-center gap-3 bg-[#f0f7ff] p-4 rounded-2xl border border-blue-100">
              <Calendar className="w-6 h-6 text-[#007bff]" />
              <span className="text-[#007bff] font-black text-lg">
                {formattedDate || "Calculando..."}
              </span>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 pb-10 pt-4 flex justify-center border-t border-gray-50">
          <div className="w-full max-w-md">
            <Button 
              onClick={handleContinue}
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
